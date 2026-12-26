"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import type { WishPersonalizationInput } from "@/lib/validation";

const STARS = [
  { id: 0, x: 20, y: 58, label: "The Day We Met", note: "A quiet spark that changed my sky forever." },
  { id: 1, x: 40, y: 34, label: "First Late-Night Talk", note: "Hours disappeared like minutes." },
  { id: 2, x: 60, y: 52, label: "Our Favorite Laugh", note: "The exact sound I wish I could bottle." },
  { id: 3, x: 80, y: 28, label: "Still Choosing You", note: "Every ordinary day shines brighter beside you." },
];

export function UniverseOfOurLoveWebsite({
  personalization = {},
  mode = "demo",
}: {
  personalization?: Partial<WishPersonalizationInput>;
  mode?: "demo" | "preview" | "published";
}) {
  const [awakened, setAwakened] = useState(mode === "preview");
  const [connectedCount, setConnectedCount] = useState(mode === "preview" ? STARS.length : 1);

  const recipient = personalization.recipientName?.trim() || "Meera";
  const sender = personalization.senderName?.trim() || "Arjun";
  const message =
    personalization.message?.trim() ||
    "Out of eight billion people and countless stars, my favorite place in the entire universe will always be right beside you.";

  const activeStar = STARS[Math.min(connectedCount - 1, STARS.length - 1)];

  if (!awakened) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_center,#22124d,#09061a_72%)] px-6 text-center text-[#FFF3DE]">
        <button
          type="button"
          onClick={() => setAwakened(true)}
          className="group relative flex h-28 w-28 items-center justify-center rounded-full"
          aria-label="Touch the glowing star"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#E8B4A0]/25" />
          <span className="h-7 w-7 rounded-full bg-[#FFF3DE] shadow-[0_0_50px_18px_rgba(232,180,160,0.65)] transition group-hover:scale-125" />
        </button>
        <p className="mt-10 font-serif text-3xl font-light tracking-wide sm:text-4xl">
          Every universe begins with a single star.
        </p>
        <button
          type="button"
          onClick={() => setAwakened(true)}
          className="mt-6 rounded-full border border-[#E8B4A0]/50 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.26em] text-[#E8B4A0] transition hover:bg-[#E8B4A0]/15"
        >
          Touch the star
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#25164f,#0d0824_48%,#070414_100%)] text-[#FFF3DE]">
      {/* Two stars hero */}
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 py-20 text-center">
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-center">
            <span className="h-5 w-5 rounded-full bg-[#E8B4A0] shadow-[0_0_32px_10px_rgba(232,180,160,0.5)]" />
            <span className="mt-3 text-xs uppercase tracking-[0.24em] text-[#E8B4A0]">{sender}</span>
          </div>
          <span className="h-px w-20 bg-gradient-to-r from-[#E8B4A0] via-[#FFF3DE] to-[#C8A8FF]" />
          <div className="flex flex-col items-center">
            <span className="h-5 w-5 rounded-full bg-[#C8A8FF] shadow-[0_0_32px_10px_rgba(200,168,255,0.55)]" />
            <span className="mt-3 text-xs uppercase tracking-[0.24em] text-[#C8A8FF]">{recipient}</span>
          </div>
        </div>
        <h1 className="mt-12 font-serif text-5xl font-light tracking-tight sm:text-7xl">
          Universe of Our Love
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#FFF3DE]/70">
          Two wandering lights that drifted into the same constellation.
        </p>
      </section>

      {/* Interactive Constellation Builder */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#E8B4A0]">
            Interactive Constellation
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light sm:text-5xl">
            Connect the stars of our story
          </h2>
        </div>

        <div className="relative mt-10 h-80 overflow-hidden rounded-3xl border border-[#E8B4A0]/25 bg-[#0a061c]/80">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
            {STARS.slice(0, Math.max(0, connectedCount - 1)).map((star, idx) => {
              const next = STARS[idx + 1];
              return (
                <line
                  key={star.id}
                  x1={star.x}
                  y1={star.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="#E8B4A0"
                  strokeWidth="0.6"
                  strokeOpacity="0.8"
                />
              );
            })}
          </svg>
          {STARS.map((star, idx) => {
            const lit = idx < connectedCount;
            return (
              <button
                key={star.id}
                type="button"
                onClick={() => setConnectedCount(Math.max(connectedCount, idx + 1))}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                aria-label={star.label}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition ${
                  lit
                    ? "h-5 w-5 bg-[#FFF3DE] shadow-[0_0_24px_8px_rgba(232,180,160,0.65)]"
                    : "h-4 w-4 border border-[#E8B4A0]/70 bg-transparent hover:bg-[#E8B4A0]/40"
                }`}
              />
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#E8B4A0]">{activeStar.label}</p>
            <p className="mt-1 font-serif text-xl text-[#FFF3DE]/90">{activeStar.note}</p>
          </div>
          {connectedCount < STARS.length && (
            <button
              type="button"
              onClick={() => setConnectedCount((c) => Math.min(STARS.length, c + 1))}
              className="shrink-0 rounded-full border border-[#E8B4A0]/50 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[#E8B4A0] hover:bg-[#E8B4A0]/15"
            >
              Connect next star
            </button>
          )}
        </div>
      </section>

      {/* Celestial Love Letter */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <Sparkles className="mx-auto h-6 w-6 text-[#E8B4A0]" />
        <p className="mt-6 font-serif text-2xl font-light leading-[1.75] text-[#FFF3DE]/92 sm:text-3xl">
          &ldquo;{message}&rdquo;
        </p>
        <p className="mt-8 text-xs uppercase tracking-[0.3em] text-[#C8A8FF]">
          In every lifetime — {sender}
        </p>
      </section>
    </div>
  );
}
