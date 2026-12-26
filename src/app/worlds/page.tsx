"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { THEMED_WORLDS } from "@/templates/worlds";
import { UNIVERSAL_PRICING } from "@/config/site";
import { formatMoney } from "@/lib/pricing";

const CATEGORIES = ["All", "Gaming", "Toy Building", "Superhero", "Anime", "Cartoon"];
const OCCASIONS = ["All", "Birthday", "Love", "Apology", "Friendship", "Congratulations", "Anniversary"];

export default function WorldsExplorerPage() {
  const [category, setCategory] = useState("All");
  const [occasion, setOccasion] = useState("All");

  const filtered = THEMED_WORLDS.filter((w) => {
    const okCat = category === "All" || w.category === category;
    const okOcc = occasion === "All" || w.supportedOccasions.includes(occasion);
    return okCat && okOcc;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-hand text-2xl font-bold text-[#8151D0]">Themed Worlds Expansion</p>
        <h1 className="font-display text-4xl font-bold text-[#26232B] sm:text-5xl">
          Which world would you choose?
        </h1>
        <p className="mt-2 text-sm font-medium text-[#26232B]/75">
          Turn their favourite universe into a personalized surprise — every world costs{" "}
          <strong>{formatMoney(UNIVERSAL_PRICING.IN.amountMinor, "INR").replace(".00", "")} (India) / {formatMoney(UNIVERSAL_PRICING.INTL.amountMinor, "USD")} (Intl)</strong>.
        </p>
      </div>

      {/* Filters (no price filter needed since universal price!) */}
      <div className="comic-surface-sm mt-8 flex flex-wrap items-center gap-3 rounded-3xl bg-white p-4">
        <select
          aria-label="Filter by world theme"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-full border-2 border-[#26232B] bg-[#FFFAF0] px-4 py-2 text-xs font-bold"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c === "All" ? "All Themes" : c}</option>
          ))}
        </select>
        <select
          aria-label="Filter by occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          className="rounded-full border-2 border-[#26232B] bg-[#FFFAF0] px-4 py-2 text-xs font-bold"
        >
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>{o === "All" ? "All Occasions" : o}</option>
          ))}
        </select>
        <span className="ml-auto text-xs font-bold text-[#26232B]/65">
          {filtered.length} playable worlds
        </span>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((world) => (
          <article key={world.slug} className="comic-surface flex flex-col overflow-hidden rounded-[28px] bg-white">
            <div
              className="flex h-36 items-end justify-between border-b-2 border-[#26232B] p-4"
              style={{
                background: `linear-gradient(135deg, ${world.accentColors[0]}, ${world.accentColors[1]}, ${world.accentColors[2]})`,
              }}
            >
              <span
                style={{ backgroundColor: world.badgeBg }}
                className="rounded-full border-2 border-[#26232B] px-3 py-0.5 text-[11px] font-bold text-[#26232B] shadow-[2px_2px_0_#26232B]"
              >
                {world.category}
              </span>
              <span className="rounded-full border-2 border-[#26232B] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#26232B]">
                ₹49 / $4.99
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h2 className="font-display text-2xl font-bold text-[#26232B]">{world.name}</h2>
              <p className="mt-1 text-xs font-semibold text-[#8151D0]">{world.tagline}</p>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#26232B]/75">
                {world.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {world.supportedOccasions.map((occ) => (
                  <span key={occ} className="rounded-full border border-[#26232B]/25 bg-[#FFFAF0] px-2 py-0.5 text-[10px] font-bold">
                    {occ}
                  </span>
                ))}
              </div>
              <Link
                href={`/worlds/${world.slug}`}
                className="comic-btn mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFE58A] py-2.5 text-xs font-bold text-[#26232B]"
              >
                Enter {world.name}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
