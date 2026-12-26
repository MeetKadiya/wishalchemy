import { NextResponse } from "next/server";
import { verifyHmacSha256 } from "@/lib/security";
import { finalizeVerifiedPayment } from "@/server/payments";

export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const rawBody = await req.text();

  if (!secret || !verifyHmacSha256(rawBody, signature, secret)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  try {
    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: { payment?: { entity?: { id?: string; order_id?: string } } };
    };
    const paymentEntity = event.payload?.payment?.entity;
    if (event.event === "payment.captured" && paymentEntity?.id && paymentEntity?.order_id) {
      await finalizeVerifiedPayment({
        provider: "RAZORPAY",
        providerOrderId: paymentEntity.order_id,
        providerPaymentId: paymentEntity.id,
        providerEventId: `rzp_wh_${paymentEntity.id}`,
        eventType: event.event,
        payload: event as Record<string, unknown>,
      });
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook processing error." }, { status: 500 });
  }
}
