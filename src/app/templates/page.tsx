import { Suspense } from "react";
import type { Metadata } from "next";
import { MarketplaceBrowser } from "@/components/MarketplaceBrowser";

export const metadata: Metadata = {
  title: "Explore 3D Wishing Templates",
  description:
    "Browse 20 unique interactive 3D wishing website templates for birthdays, love, apologies, Christmas, Diwali, anniversaries, and more.",
};

async function MarketplaceContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tier?: string }>;
}) {
  const params = await searchParams;
  return (
    <MarketplaceBrowser
      initialCategory={params.category ?? "all"}
      initialTier={params.tier ?? "all"}
    />
  );
}

export default function TemplatesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tier?: string }>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#392653]/60">
          Template Marketplace
        </p>
        <h1 className="mt-1 font-serif text-4xl font-bold text-[#252035]">
          Interactive 3D Wishing Worlds
        </h1>
        <p className="mt-2 text-sm text-[#252035]/70">
          Every template is a distinct 3D scene with adaptive mobile performance. Preview any world live for free before personalizing.
        </p>
      </div>
      <Suspense fallback={<div className="py-12 text-center text-sm text-[#252035]/60">Loading marketplace...</div>}>
        <MarketplaceContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
