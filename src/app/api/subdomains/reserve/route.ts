import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/server/db";
import { requireSessionUser } from "@/server/auth";
import { isDatabaseConfigured } from "@/config/env";
import { buildPublicWebsiteUrl, validateSubdomain } from "@/lib/subdomain";

const reserveSchema = z.object({
  subdomain: z.string().min(1).max(63),
  wishId: z.string().optional(),
});

const RESERVATION_TTL_MS = 30 * 60 * 1000; // 30 minutes during checkout

export async function POST(req: Request) {
  const user = await requireSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Please sign in to reserve a subdomain." }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database is not configured." }, { status: 503 });
  }

  try {
    const parsed = reserveSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid subdomain request." }, { status: 400 });
    }

    const validation = validateSubdomain(parsed.data.subdomain);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.reason }, { status: 400 });
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + RESERVATION_TTL_MS);

    const reservation = await db.$transaction(async (tx) => {
      const takenPublished = await tx.publishedWish.findFirst({
        where: {
          OR: [{ publicId: validation.normalized }, { subdomain: validation.normalized }],
        },
      });
      if (takenPublished) {
        throw new Error("TAKEN");
      }

      const existing = await tx.subdomainReservation.findUnique({
        where: { subdomain: validation.normalized },
      });

      if (existing && existing.expiresAt > now && existing.userId !== user.id) {
        throw new Error("RESERVED_BY_OTHER");
      }

      if (existing && existing.status === "ACTIVE" && existing.userId !== user.id) {
        throw new Error("TAKEN");
      }

      return tx.subdomainReservation.upsert({
        where: { subdomain: validation.normalized },
        create: {
          subdomain: validation.normalized,
          userId: user.id,
          wishId: parsed.data.wishId,
          status: "RESERVED",
          expiresAt,
        },
        update: {
          userId: user.id,
          wishId: parsed.data.wishId ?? existing?.wishId,
          status: existing?.status === "ACTIVE" ? "ACTIVE" : "RESERVED",
          expiresAt: existing?.status === "ACTIVE" ? existing.expiresAt : expiresAt,
        },
      });
    });

    return NextResponse.json({
      subdomain: reservation.subdomain,
      status: reservation.status,
      expiresAt: reservation.expiresAt,
      previewUrl: buildPublicWebsiteUrl(reservation.subdomain),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message === "TAKEN" || message === "RESERVED_BY_OTHER") {
      return NextResponse.json(
        { error: "This subdomain is already taken or temporarily reserved." },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "Unable to reserve subdomain." }, { status: 500 });
  }
}
