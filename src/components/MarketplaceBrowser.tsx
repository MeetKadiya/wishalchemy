"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { OCCASION_CATEGORIES, type RegionCode } from "@/config/site";
import { searchTemplates } from "@/templates/catalog";
import { TemplateCard } from "@/components/TemplateCard";

interface MarketplaceBrowserProps {
  initialCategory?: string;
  initialTier?: string;
  region?: RegionCode;
}

const PAGE_SIZE = 9;

export function MarketplaceBrowser({
  initialCategory = "all",
  initialTier = "all",
  region = "IN",
}: MarketplaceBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [tier, setTier] = useState(initialTier);
  const [sort, setSort] = useState<"newest" | "price-asc" | "price-desc" | "popular">("popular");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => searchTemplates({ query, category, tier, sort }),
    [query, category, tier, sort]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-8">
      <div className="grid gap-3 rounded-3xl border border-[#392653]/12 bg-white p-4 shadow-sm md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#392653]/45" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search birthday, love, apology, diwali..."
            className="w-full rounded-full border border-[#392653]/15 bg-[#FFF9F5] py-2.5 pl-10 pr-4 text-sm focus:border-[#392653] focus:outline-none"
          />
        </div>
        <select
          aria-label="Filter by occasion"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="rounded-full border border-[#392653]/15 bg-[#FFF9F5] px-4 py-2.5 text-sm md:col-span-3"
        >
          <option value="all">All Occasions</option>
          {OCCASION_CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter by tier"
          value={tier}
          onChange={(e) => {
            setTier(e.target.value);
            setPage(1);
          }}
          className="rounded-full border border-[#392653]/15 bg-[#FFF9F5] px-4 py-2.5 text-sm md:col-span-2"
        >
          <option value="all">All Tiers</option>
          <option value="STANDARD">Standard</option>
          <option value="PREMIUM">Premium</option>
          <option value="CINEMATIC">Cinematic</option>
        </select>
        <select
          aria-label="Sort templates"
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="rounded-full border border-[#392653]/15 bg-[#FFF9F5] px-4 py-2.5 text-sm md:col-span-2"
        >
          <option value="popular">Popular</option>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <p className="text-sm text-[#252035]/65">
        Showing <span className="font-semibold text-[#252035]">{filtered.length}</span> interactive 3D templates
      </p>

      {visible.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#392653]/20 bg-white p-12 text-center">
          <p className="font-serif text-xl text-[#252035]">No matching templates found</p>
          <p className="mt-1 text-sm text-[#252035]/65">Try clearing your search or choosing another occasion.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((tpl) => (
            <TemplateCard key={tpl.id} template={tpl} region={region} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`h-9 w-9 rounded-full text-sm font-semibold transition ${
                n === safePage
                  ? "bg-[#392653] text-white"
                  : "border border-[#392653]/15 bg-white text-[#392653] hover:bg-[#392653]/5"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
