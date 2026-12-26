import { NextResponse } from "next/server";
import { z } from "zod";
import { requireSessionUser } from "@/server/auth";
import { finalizeVerifiedPayment, verifyRazorpaySignature } from "@/server/payments";

const verifySchema = z.object({
  providerOrderId: z.string().min(1),
  providerPaymentId: z.string().min(1),
  signature: z.string().min(1),
});

export async function POST(req: Request) {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid verification payload." }, { status: 400 });
    }

    const ok = verifyRazorpaySignature(
      parsed.data.providerOrderId,
      parsed.data.providerPaymentId,
      parsed.data.signature
    );
    if (!ok) {
      return NextResponse.json({ error: "Invalid payment signature." }, { status: 400 });
    }

    const result = await finalizeVerifiedPayment({
      provider: "RAZORPAY",
      providerOrderId: parsed.data.providerOrderId,
      providerPaymentId: parsed.data.providerPaymentId,
      providerEventId: `rzp_verify_${parsed.data.providerPaymentId}`,
      eventType: "payment.verified",
      payload: parsed.data,
    });

    return NextResponse.json({ verified: true, ...result });
  } catch {
    return NextResponse.json({ error: "Unable to verify payment." }, { status: 500 });
  }
}
