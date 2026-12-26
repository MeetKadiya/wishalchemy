import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { isDatabaseConfigured } from "@/config/env";
import {
  buildPublicWebsiteUrl,
  suggestSubdomainAlternatives,
  validateSubdomain,
} from "@/lib/subdomain";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const raw = searchParams.get("name") ?? "";
  const validation = validateSubdomain(raw);

  if (!validation.valid) {
    return NextResponse.json({
      subdomain: validation.normalized,
      available: false,
      status: "invalid",
      reason: validation.reason,
      suggestions: suggestSubdomainAlternatives(raw),
      previewUrl: null,
    });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({
      subdomain: validation.normalized,
      available: true,
      status: "available",
      mode: "preview",
      previewUrl: buildPublicWebsiteUrl(validation.normalized),
      suggestions: [],
    });
  }

  const now = new Date();
  const [published, activeReservation] = await Promise.all([
    db.publishedWish.findFirst({
      where: {
        OR: [{ publicId: validation.normalized }, { subdomain: validation.normalized }],
      },
      select: { id: true, expiresAt: true },
    }),
    db.subdomainReservation.findFirst({
      where: {
        subdomain: validation.normalized,
        status: { in: ["RESERVED", "ACTIVE"] },
        expiresAt: { gt: now },
      },
      select: { id: true, expiresAt: true },
    }),
  ]);

  const taken = Boolean(published || activeReservation);
  return NextResponse.json({
    subdomain: validation.normalized,
    available: !taken,
    status: taken ? "unavailable" : "available",
    reason: taken ? "This address is already claimed or reserved." : undefined,
    previewUrl: taken ? null : buildPublicWebsiteUrl(validation.normalized),
    suggestions: taken ? suggestSubdomainAlternatives(validation.normalized) : [],
    reservationExpiresAt: activeReservation?.expiresAt ?? null,
  });
}
