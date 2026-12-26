"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Heart, Images, Layers } from "lucide-react";
import type { TemplateDefinition } from "@/templates/types";
import { type RegionCode, UNIVERSAL_PRICING } from "@/config/site";
import { formatMoney } from "@/lib/pricing";

interface TemplateCardProps {
  template: TemplateDefinition;
  region?: RegionCode;
}

const STYLE_LABELS: Record<string, { label: string; bg: string }> = {
  birthday: { label: "Playful", bg: "bg-[#FFE58A]" },
  love: { label: "Romantic", bg: "bg-[#FFB8D1]" },
  proposal: { label: "Watercolor", bg: "bg-[#B8F3D4]" },
  apology: { label: "Emotional", bg: "bg-[#C9B8FF]" },
  christmas: { label: "Magical", bg: "bg-[#B8F3D4]" },
  "new-year": { label: "Bold", bg: "bg-[#FFE58A]" },
  diwali: { label: "Festive", bg: "bg-[#FFD0AD]" },
  "valentines-day": { label: "Elegant", bg: "bg-[#FFB8D1]" },
  anniversary: { label: "Cinematic", bg: "bg-[#C9B8FF]" },
  friendship: { label: "Comic", bg: "bg-[#ADDFFF]" },
  "thank-you": { label: "Minimal", bg: "bg-[#B8F3D4]" },
  congratulations: { label: "Adventure", bg: "bg-[#FFE58A]" },
  "i-miss-you": { label: "Dreamy", bg: "bg-[#ADDFFF]" },
};

export function TemplateCard({ template, region = "IN" }: TemplateCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const price = UNIVERSAL_PRICING[region];
  const styleBadge = STYLE_LABELS[template.categorySlug] ?? { label: "Interactive", bg: "bg-[#FFE58A]" };

  async function toggleWishlist() {
    setWishlisted((prev) => !prev);
    try {
      await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ templateSlug: template.slug }),
      });
    } catch {
      // Guest wishlist state stays local
    }
  }

  return (
    <article className="comic-surface group flex flex-col overflow-hidden rounded-[26px] bg-white transition hover:-translate-y-1">
      {/* Playful Browser Window Header */}
      <div className="flex items-center justify-between border-b-2 border-[#26232B] bg-[#FFF5F8] px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-[#26232B] bg-[#FF887A]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#26232B] bg-[#FFE58A]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#26232B] bg-[#B8F3D4]" />
        </div>
        <span className="max-w-[140px] truncate rounded-full border border-[#26232B]/25 bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#26232B]/70">
          {template.slug.slice(0, 18)}.wishalchemy
        </span>
        <button
          type="button"
          onClick={toggleWishlist}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#26232B] bg-white transition hover:scale-110"
        >
          <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-[#FF887A] text-[#26232B]" : "text-[#26232B]"}`} />
        </button>
      </div>

      {/* Miniature Website Preview Mockup */}
      <Link
        href={`/demo/${template.slug}`}
        className="relative flex h-44 flex-col justify-between overflow-hidden border-b-2 border-[#26232B] p-4"
        style={{
          background: `linear-gradient(135deg, ${template.palette.primary}dd, ${template.palette.skyTop} 65%, ${template.palette.background})`,
        }}
      >
        <div className="flex items-center justify-between">
          <span
            className={`rounded-full border-2 border-[#26232B] px-2.5 py-0.5 text-[10px] font-bold text-[#26232B] shadow-[2px_2px_0_#26232B] ${styleBadge.bg}`}
          >
            {styleBadge.label}
          </span>
        </div>
        <div className="rounded-2xl border-2 border-[#26232B]/80 bg-[#FFFAF0]/92 p-3 text-[#26232B] shadow-[3px_3px_0_rgba(38,35,43,0.75)] transition-transform group-hover:scale-[1.03]">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#8151D0]">
            {template.categoryName} Website
          </p>
          <p className="font-serif text-lg font-bold leading-tight">
            {template.defaultContent.headline}
          </p>
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-bold leading-snug text-[#26232B]">
            {template.name}
          </h3>
          <span className="shrink-0 rounded-full border-2 border-[#26232B] bg-[#FFE58A] px-2.5 py-0.5 text-xs font-bold text-[#26232B]">
            {formatMoney(price.amountMinor, price.currency)}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#26232B]/75">
          {template.shortSummary}
        </p>

        <div className="mt-3 flex items-center gap-3 text-[11px] font-semibold text-[#26232B]/65">
          <span className="inline-flex items-center gap-1">
            <Images className="h-3.5 w-3.5" /> {template.maxPhotos} photos
          </span>
          <span className="inline-flex items-center gap-1">
            <Layers className="h-3.5 w-3.5" /> {template.sceneCount} sections
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/demo/${template.slug}`}
            className="comic-btn inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#26232B]"
          >
            <ExternalLink className="h-3 w-3" /> Live Demo
          </Link>
          <Link
            href={`/editor/${template.slug}`}
            className="comic-btn inline-flex flex-1 items-center justify-center rounded-full bg-[#FFE58A] px-3 py-2 text-xs font-bold text-[#26232B]"
          >
            Personalize
          </Link>
        </div>
      </div>
    </article>
  );
}
