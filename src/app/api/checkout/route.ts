import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { checkoutSchema } from "@/lib/validation";
import { computeOrderQuote, resolveRegionFromCountry } from "@/lib/pricing";
import { generateOrderNumber } from "@/lib/security";
import { createProviderOrder } from "@/server/payments";
import { isDatabaseConfigured } from "@/config/env";

export async function POST(req: Request) {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid checkout request." }, { status: 400 });
    }

    const wish = await db.wish.findUnique({
      where: { id: parsed.data.wishId },
      include: { template: { include: { regionalPrices: true } }, entitlement: true },
    });
    if (!wish || wish.userId !== user.id) {
      return NextResponse.json({ error: "Wish not found or unauthorized." }, { status: 403 });
    }
    if (wish.entitlement) {
      return NextResponse.json({ error: "This wish is already paid and entitled to publish." }, { status: 409 });
    }

    const regionInfo = resolveRegionFromCountry(parsed.data.billingCountry);
    if (!regionInfo.supported) {
      return NextResponse.json(
        { error: "Payments from the selected billing country are not currently supported." },
        { status: 400 }
      );
    }

    const settings = await db.platformSettings.findUnique({ where: { id: "default" } });
    const regionalOverride = wish.template.regionalPrices.find(
      (rp) => rp.region === regionInfo.region && rp.active
    )?.amountMinor;

    let coupon = null;
    let couponRecordId: string | undefined;
    if (parsed.data.couponCode) {
      const dbCoupon = await db.coupon.findUnique({
        where: { code: parsed.data.couponCode.toUpperCase() },
        include: { _count: { select: { redemptions: true } } },
      });
      if (dbCoupon) {
        couponRecordId = dbCoupon.id;
        coupon = {
          code: dbCoupon.code,
          discountType: dbCoupon.discountType,
          discountValue: dbCoupon.discountValue,
          currency: dbCoupon.currency,
          active: dbCoupon.active,
          expiresAt: dbCoupon.expiresAt,
          maxRedemptions: dbCoupon.maxRedemptions,
          redemptionsCount: dbCoupon._count.redemptions,
          minOrderMinor: dbCoupon.minOrderMinor,
        };
      }
    }

    const quote = computeOrderQuote({
      tier: wish.template.tier,
      countryCode: regionInfo.countryCode,
      overrideMinor: regionalOverride,
      taxRatePercent:
        regionInfo.region === "IN"
          ? (settings?.taxRateInPercent ?? 0)
          : (settings?.taxRateIntlPercent ?? 0),
      coupon,
    });

    const provider =
      parsed.data.provider ?? (regionInfo.region === "IN" ? "RAZORPAY" : "STRIPE");
    const orderNumber = generateOrderNumber("WSH");

    const order = await db.order.create({
      data: {
        orderNumber,
        userId: user.id,
        region: quote.region,
        countryCode: quote.countryCode,
        currency: quote.currency,
        subtotalMinor: quote.baseAmountMinor,
        discountMinor: quote.discountAmountMinor,
        taxMinor: quote.taxAmountMinor,
        totalMinor: quote.totalAmountMinor,
        status: "PENDING",
        couponId: quote.couponCode ? couponRecordId : undefined,
        items: {
          create: {
            wishId: wish.id,
            templateSlug: wish.template.slug,
            templateName: wish.template.name,
            tier: wish.template.tier,
            unitMinor: quote.baseAmountMinor,
            currency: quote.currency,
          },
        },
      },
    });

    const providerResult = await createProviderOrder({
      orderId: order.id,
      orderNumber: order.orderNumber,
      amountMinor: order.totalMinor,
      currency: order.currency,
      provider,
      customerEmail: user.email,
    });

    await db.payment.create({
      data: {
        orderId: order.id,
        provider,
        providerOrderId: providerResult.providerOrderId,
        currency: order.currency,
        amountMinor: order.totalMinor,
        status: "CREATED",
      },
    });

    await db.wish.update({
      where: { id: wish.id },
      data: { status: "PAYMENT_PENDING" },
    });

    return NextResponse.json({
      orderId: order.id,
      orderNumber: order.orderNumber,
      quote,
      provider: providerResult,
    });
  } catch {
    return NextResponse.json({ error: "Unable to initiate checkout right now." }, { status: 500 });
  }
}
