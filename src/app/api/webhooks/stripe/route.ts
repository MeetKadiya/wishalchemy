import { NextResponse } from "next/server";
import { finalizeVerifiedPayment, verifyStripeWebhookSignature } from "@/server/payments";

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = req.headers.get("stripe-signature") ?? "";
  const rawBody = await req.text();

  if (!secret || !verifyStripeWebhookSignature(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody) as {
      id?: string;
      type?: string;
      data?: { object?: { id?: string; payment_intent?: string } };
    };
    if (event.type === "checkout.session.completed" && event.id && event.data?.object?.id) {
      await finalizeVerifiedPayment({
        provider: "STRIPE",
        providerOrderId: event.data.object.id,
        providerPaymentId: event.data.object.payment_intent ?? event.data.object.id,
        providerEventId: event.id,
        eventType: event.type,
        payload: event as Record<string, unknown>,
      });
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook processing error." }, { status: 500 });
  }
}
