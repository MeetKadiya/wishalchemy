import crypto from "node:crypto";
import type { CurrencyCode, PaymentProvider } from "@prisma/client";
import { isRazorpayConfigured, isStripeConfigured } from "@/config/env";
import { SITE_CONFIG } from "@/config/site";
import { db } from "@/server/db";
import { generateOrderNumber, verifyHmacSha256 } from "@/lib/security";

export interface ProviderOrderResult {
  provider: PaymentProvider;
  providerOrderId: string;
  checkoutUrl?: string;
  publicKey?: string;
  mode: "live" | "unconfigured";
}

export async function createProviderOrder(params: {
  orderId: string;
  orderNumber: string;
  amountMinor: number;
  currency: CurrencyCode;
  provider: PaymentProvider;
  customerEmail: string;
}): Promise<ProviderOrderResult> {
  if (params.provider === "RAZORPAY") {
    if (!isRazorpayConfigured()) {
      return {
        provider: "RAZORPAY",
        providerOrderId: `rzp_unconfigured_${params.orderId}`,
        mode: "unconfigured",
      };
    }

    const authHeader = Buffer.from(
      `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
    ).toString("base64");

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${authHeader}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: params.amountMinor,
        currency: params.currency,
        receipt: params.orderNumber,
        notes: { orderId: params.orderId, customerEmail: params.customerEmail },
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to create Razorpay order.");
    }

    const data = (await response.json()) as { id: string };
    return {
      provider: "RAZORPAY",
      providerOrderId: data.id,
      publicKey: process.env.RAZORPAY_KEY_ID,
      mode: "live",
    };
  }

  // Stripe
  if (!isStripeConfigured()) {
    return {
      provider: "STRIPE",
      providerOrderId: `stripe_unconfigured_${params.orderId}`,
      mode: "unconfigured",
    };
  }

  const body = new URLSearchParams({
    "line_items[0][price_data][currency]": params.currency.toLowerCase(),
    "line_items[0][price_data][product_data][name]": "WishAlchemy Personalized 3D Wish",
    "line_items[0][price_data][unit_amount]": String(params.amountMinor),
    "line_items[0][quantity]": "1",
    mode: "payment",
    customer_email: params.customerEmail,
    "metadata[orderId]": params.orderId,
    success_url: `${SITE_CONFIG.url}/dashboard?payment=success&order=${encodeURIComponent(params.orderNumber)}`,
    cancel_url: `${SITE_CONFIG.url}/dashboard?payment=cancelled&order=${encodeURIComponent(params.orderNumber)}`,
  });

  const response = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  if (!response.ok) {
    throw new Error("Failed to create Stripe checkout session.");
  }

  const session = (await response.json()) as { id: string; url?: string };
  return {
    provider: "STRIPE",
    providerOrderId: session.id,
    checkoutUrl: session.url,
    publicKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
    mode: "live",
  };
}

export function verifyRazorpaySignature(
  providerOrderId: string,
  providerPaymentId: string,
  signature: string
): boolean {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret || secret.includes("placeholder")) return false;
  return verifyHmacSha256(`${providerOrderId}|${providerPaymentId}`, signature, secret);
}

export function verifyStripeWebhookSignature(
  rawBody: string,
  signatureHeader: string,
  webhookSecret: string
): boolean {
  if (!rawBody || !signatureHeader || !webhookSecret) return false;
  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const [k, v] = segment.split("=");
      return [k?.trim() ?? "", v?.trim() ?? ""];
    })
  );
  const timestamp = parts.t;
  const v1 = parts.v1;
  if (!timestamp || !v1) return false;
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(`${timestamp}.${rawBody}`)
    .digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(v1, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function finalizeVerifiedPayment(params: {
  provider: PaymentProvider;
  providerOrderId: string;
  providerPaymentId: string;
  providerEventId: string;
  eventType: string;
  payload: Record<string, unknown>;
}) {
  return db.$transaction(async (tx) => {
    const existingEvent = await tx.paymentEvent.findUnique({
      where: { providerEventId: params.providerEventId },
    });
    if (existingEvent) {
      return { duplicate: true };
    }

    const payment = await tx.payment.findUnique({
      where: { providerOrderId: params.providerOrderId },
      include: { order: { include: { items: true } } },
    });
    if (!payment) {
      throw new Error("Payment record not found.");
    }

    await tx.paymentEvent.create({
      data: {
        paymentId: payment.id,
        provider: params.provider,
        providerEventId: params.providerEventId,
        eventType: params.eventType,
        payload: params.payload as object,
      },
    });

    if (payment.status === "CAPTURED") {
      return { duplicate: true, orderId: payment.orderId };
    }

    const settings = await tx.platformSettings.findUnique({
      where: { id: "default" },
    });
    const hostingDays = settings?.hostingDurationDays ?? SITE_CONFIG.hostingPolicy.defaultDurationDays;
    const maxEdits = settings?.editLimitPerWish ?? SITE_CONFIG.hostingPolicy.defaultEditLimit;
    const expiresAt = new Date(Date.now() + hostingDays * 24 * 60 * 60 * 1000);

    await tx.payment.update({
      where: { id: payment.id },
      data: {
        providerPaymentId: params.providerPaymentId,
        status: "CAPTURED",
        signatureVerified: true,
      },
    });

    await tx.order.update({
      where: { id: payment.orderId },
      data: { status: "PAID" },
    });

    for (const item of payment.order.items) {
      await tx.wish.update({
        where: { id: item.wishId },
        data: { status: "PAID" },
      });

      await tx.purchaseEntitlement.upsert({
        where: { wishId: item.wishId },
        create: {
          userId: payment.order.userId,
          wishId: item.wishId,
          orderId: payment.orderId,
          maxEdits,
          hostingDays,
          expiresAt,
        },
        update: {},
      });
    }

    await tx.receipt.upsert({
      where: { orderId: payment.orderId },
      create: {
        orderId: payment.orderId,
        receiptNumber: generateOrderNumber("RCP"),
        currency: payment.currency,
        amountMinor: payment.amountMinor,
        payload: {
          orderNumber: payment.order.orderNumber,
          provider: params.provider,
          providerPaymentId: params.providerPaymentId,
          items: payment.order.items.map((i) => ({
            templateName: i.templateName,
            tier: i.tier,
            unitMinor: i.unitMinor,
          })),
        },
      },
      update: {},
    });

    await tx.notification.create({
      data: {
        userId: payment.order.userId,
        type: "PAYMENT_CONFIRMED",
        title: "Payment verified",
        body: `Order ${payment.order.orderNumber} is paid. Your personalized wish is ready to publish!`,
      },
    });

    await tx.auditLog.create({
      data: {
        actorId: payment.order.userId,
        action: "PAYMENT_VERIFIED",
        entity: "Order",
        entityId: payment.orderId,
        metadata: { provider: params.provider, providerPaymentId: params.providerPaymentId },
      },
    });

    return { duplicate: false, orderId: payment.orderId };
  });
}
