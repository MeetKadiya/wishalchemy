import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { isDatabaseConfigured } from "@/config/env";
import { getTemplateBySlug } from "@/templates/catalog";
import type { WishPersonalizationInput } from "@/lib/validation";
import { TemplateWebsiteRenderer } from "@/templates/registry";

export const metadata: Metadata = {
  title: "A Special 3D Wish For You",
  description: "Open your private interactive 3D wishing experience on WishAlchemy.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Someone created a 3D wish for you",
    description: "Tap to open your private interactive experience on WishAlchemy.",
  },
};

async function loadPublishedWish(publicId: string) {
  const now = Date.now();
  const published = await db.publishedWish.findUnique({
    where: { publicId },
    include: { wish: { include: { template: true } } },
  });
  if (!published || published.unpublishedAt) {
    return { status: "missing" as const };
  }
  if (published.expiresAt.getTime() < now) {
    return { status: "expired" as const };
  }
  if (published.scheduledRevealAt && published.scheduledRevealAt.getTime() > now) {
    return { status: "scheduled" as const, scheduledRevealAt: published.scheduledRevealAt };
  }
  await db.publishedWish.update({
    where: { id: published.id },
    data: { viewCount: { increment: 1 } },
  });
  return { status: "ready" as const, published };
}

async function RecipientWishContent({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  const { publicId } = await params;
  if (!isDatabaseConfigured()) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#252035]">Wish unavailable offline</h1>
        <p className="mt-2 text-sm text-[#252035]/70">
          Connect DATABASE_URL to serve published recipient wishes.
        </p>
        <Link href="/templates" className="mt-6 inline-block rounded-full bg-[#392653] px-6 py-2.5 text-sm font-semibold text-white">
          Explore Templates
        </Link>
      </div>
    );
  }

  const result = await loadPublishedWish(publicId);
  if (result.status === "missing") {
    notFound();
  }
  if (result.status === "expired") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#252035]">This wish has expired</h1>
        <p className="mt-2 text-sm text-[#252035]/70">
          The hosting period for this personalized experience has ended.
        </p>
      </div>
    );
  }
  if (result.status === "scheduled") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-[#252035]">A surprise is waiting</h1>
        <p className="mt-2 text-sm text-[#252035]/70">
          This wish is scheduled to unlock on {result.scheduledRevealAt.toUTCString()}.
        </p>
      </div>
    );
  }

  const { published } = result;

  const template = getTemplateBySlug(published.wish.template.slug);
  if (!template) notFound();

  const snapshot = published.snapshot as Partial<WishPersonalizationInput>;

  return (
    <TemplateWebsiteRenderer
      slug={template.slug}
      personalization={snapshot}
      mode="published"
    />
  );
}

export default function RecipientWishPage({
  params,
}: {
  params: Promise<{ publicId: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#181026] p-12 text-center text-white">Opening your wish...</div>}>
      <RecipientWishContent params={params} />
    </Suspense>
  );
}
