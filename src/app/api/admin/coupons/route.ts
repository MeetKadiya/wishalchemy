import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { adminCouponSchema } from "@/lib/validation";
import { isDatabaseConfigured } from "@/config/env";

export async function POST(req: Request) {
  const user = await requireSessionUser();
  if (!user || user.role !== "ADMIN") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
  }

  const parsed = adminCouponSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid coupon." }, { status: 400 });
  }

  const coupon = await db.coupon.upsert({
    where: { code: parsed.data.code },
    create: {
      code: parsed.data.code,
      discountType: parsed.data.discountType,
      discountValue: parsed.data.discountValue,
      currency: parsed.data.currency ?? null,
      maxRedemptions: parsed.data.maxRedemptions ?? null,
      active: parsed.data.active,
    },
    update: {
      discountType: parsed.data.discountType,
      discountValue: parsed.data.discountValue,
      currency: parsed.data.currency ?? null,
      maxRedemptions: parsed.data.maxRedemptions ?? null,
      active: parsed.data.active,
    },
  });

  await db.auditLog.create({
    data: {
      actorId: user.id,
      action: "COUPON_UPSERT",
      entity: "Coupon",
      entityId: coupon.id,
      metadata: { code: coupon.code },
    },
  });

  return NextResponse.json({ coupon });
}
