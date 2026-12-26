"use client";

import { useState } from "react";
import { CloudRain, HeartHandshake, Sun } from "lucide-react";
import type { WishPersonalizationInput } from "@/lib/validation";

const DRAFTS = [
  { label: "Draft #1 (Crumpled)", text: "I wanted to write the perfect excuse, then I realized you deserve honesty, not excuses." },
  { label: "Draft #2 (Rewritten)", text: "You had every right to feel hurt. I am genuinely sorry for letting you down." },
  { label: "Draft #3 (From the heart)", text: "I don't expect instant forgiveness. I just want you to know I care deeply and will do better." },
];

export function PleaseForgiveMeWebsite({
  personalization = {},
  mode = "demo",
}: {
  personalization?: Partial<WishPersonalizationInput>;
  mode?: "demo" | "preview" | "published";
}) {
  const [rainCleared, setRainCleared] = useState(mode === "preview");
  const [comforted, setComforted] = useState(false);
  const [openDraft, setOpenDraft] = useState<number | null>(0);

  const recipient = personalization.recipientName?.trim() || "Riya";
  const sender = personalization.senderName?.trim() || "Aryan";
  const message =
    personalization.message?.trim() ||
    "I messed up, and I hate that my actions caused you pain. Take all the space and time you need — there is zero pressure here, only an honest apology and a promise to show up better.";

  return (
    <div
      className={`min-h-screen transition-colors duration-1000 ${
        rainCleared
          ? "bg-[linear-gradient(180deg,#fdf2df_0%,#f7e1c4_55%,#edd3bc_100%)] text-[#322429]"
          : "bg-[linear-gradient(180deg,#16202e_0%,#243449_55%,#34475e_100%)] text-[#eef2f7]"
      }`}
    >
      {/* Rainy window / clearing sky header */}
      <section className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 py-16 text-center">
        <div
          className={`mb-8 flex h-44 w-44 items-center justify-center rounded-full border-4 transition-all duration-1000 ${
            rainCleared
              ? "border-[#e6a65a]/60 bg-[#fff8ec] shadow-[0_0_80px_rgba(245,190,110,0.45)]"
              : "border-white/20 bg-white/5"
          }`}
        >
          {/* Cute expressive Teddy SVG */}
          <svg viewBox="0 0 120 120" className="h-32 w-32" aria-label="Expressive teddy bear">
            <circle cx="34" cy="34" r="14" fill="#b98b63" />
            <circle cx="86" cy="34" r="14" fill="#b98b63" />
            <circle cx="60" cy="56" r="30" fill="#c79b73" />
            <ellipse cx="60" cy="65" rx="14" ry="10" fill="#e7cfb5" />
            <circle cx="48" cy="51" r="4" fill="#252035" />
            <circle cx="72" cy="51" r="4" fill="#252035" />
            <circle cx="60" cy="61" r="4" fill="#3a2824" />
            {comforted || rainCleared ? (
              <path d="M53 69c3 4 11 4 14 0" stroke="#3a2824" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            ) : (
              <path d="M53 71c3-3 11-3 14 0" stroke="#3a2824" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            )}
            <rect x="44" y="84" width="32" height="22" rx="6" fill="#fff7ee" stroke="#c79b73" strokeWidth="2" />
            <circle cx="60" cy="95" r="4" fill="#e87a98" />
          </svg>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.26em] opacity-70">
          {rainCleared ? "Warmth after the rain" : "A rainy evening note"}
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-6xl">
          I am truly sorry, {recipient}.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed opacity-80">
          No excuses. No rushing you. Just a quiet room where I can say how sorry I really am.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setComforted((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold transition ${
              rainCleared
                ? "border-[#322429]/25 bg-white text-[#322429]"
                : "border-white/25 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <HeartHandshake className="h-4 w-4" />
            {comforted ? "Thank you for listening" : "Offer teddy a hug"}
          </button>
          <button
            type="button"
            onClick={() => setRainCleared((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition ${
              rainCleared
                ? "bg-[#322429] text-[#fdf2df]"
                : "bg-[#f2be75] text-[#1c293a] hover:bg-[#f7d094]"
            }`}
          >
            {rainCleared ? <CloudRain className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            {rainCleared ? "Bring back the rain" : "Let the sunlight in"}
          </button>
        </div>
      </section>

      {/* Unfoldable apology drafts */}
      <section className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="text-center font-serif text-3xl font-semibold">
          Notes I wrote before finding the right words
        </h2>
        <div className="mt-8 space-y-4">
          {DRAFTS.map((draft, idx) => {
            const open = openDraft === idx;
            return (
              <button
                key={draft.label}
                type="button"
                onClick={() => setOpenDraft(open ? null : idx)}
                className={`w-full rounded-2xl border p-5 text-left transition ${
                  rainCleared
                    ? "border-[#322429]/15 bg-white/80 text-[#322429]"
                    : "border-white/15 bg-white/5 text-[#eef2f7] hover:bg-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest opacity-75">
                    {draft.label}
                  </span>
                  <span className="text-xs opacity-60">{open ? "Fold" : "Unfold"}</span>
                </div>
                {open && (
                  <p className="mt-3 font-serif text-xl leading-relaxed opacity-95">
                    {draft.text}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Honest final letter — completely respectful */}
      <section className="mx-auto max-w-2xl px-6 pb-24 pt-8 text-center">
        <div
          className={`rounded-3xl border p-10 ${
            rainCleared
              ? "border-[#322429]/15 bg-white/85"
              : "border-white/15 bg-white/8"
          }`}
        >
          <p className="font-serif text-xl leading-[1.9]">{message}</p>
          <p className="mt-6 text-sm font-medium opacity-75">
            Whatever you decide, your feelings and boundaries are always respected.
          </p>
          <p className="mt-4 font-serif text-2xl italic">Sincerely, {sender}</p>
        </div>
      </section>
    </div>
  );
}
