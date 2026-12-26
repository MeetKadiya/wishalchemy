import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { publishWishSchema } from "@/lib/validation";
import { generatePublicWishId } from "@/lib/security";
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
    const parsed = publishWishSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid publish request." }, { status: 400 });
    }

    const wish = await db.wish.findUnique({
      where: { id: parsed.data.wishId },
      include: { draft: true, entitlement: true, publishedWish: true },
    });

    if (!wish || wish.userId !== user.id) {
      return NextResponse.json({ error: "Wish not found or unauthorized." }, { status: 403 });
    }
    if (!wish.entitlement) {
      return NextResponse.json(
        { error: "Verified payment entitlement is required before publishing." },
        { status: 402 }
      );
    }
    if (!wish.draft) {
      return NextResponse.json({ error: "Wish draft content is missing." }, { status: 400 });
    }

    const passwordHash = parsed.data.password
      ? await bcrypt.hash(parsed.data.password, 10)
      : null;
    const scheduledRevealAt = parsed.data.scheduledRevealAt
      ? new Date(parsed.data.scheduledRevealAt)
      : null;
    const publicId = wish.publishedWish?.publicId ?? generatePublicWishId(10);

    const published = await db.$transaction(async (tx) => {
      const record = await tx.publishedWish.upsert({
        where: { wishId: wish.id },
        create: {
          wishId: wish.id,
          publicId,
          snapshot: wish.draft!.personalization as object,
          passwordHash,
          scheduledRevealAt,
          expiresAt: wish.entitlement!.expiresAt,
          allowSocialPreview: Boolean(parsed.data.allowSocialPreview),
        },
        update: {
          snapshot: wish.draft!.personalization as object,
          passwordHash,
          scheduledRevealAt,
          unpublishedAt: null,
          allowSocialPreview: Boolean(parsed.data.allowSocialPreview),
        },
      });

      await tx.wish.update({
        where: { id: wish.id },
        data: {
          status:
            scheduledRevealAt && scheduledRevealAt.getTime() > Date.now()
              ? "SCHEDULED"
              : "PUBLISHED",
          editCount: { increment: 1 },
        },
      });

      return record;
    });

    return NextResponse.json({
      publicId: published.publicId,
      sharePath: `/w/${published.publicId}`,
      expiresAt: published.expiresAt,
    });
  } catch {
    return NextResponse.json({ error: "Unable to publish wish." }, { status: 500 });
  }
}
