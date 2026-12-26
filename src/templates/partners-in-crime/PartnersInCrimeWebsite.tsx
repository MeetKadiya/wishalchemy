"use client";

import { useState } from "react";
import { Award, Zap } from "lucide-react";
import type { WishPersonalizationInput } from "@/lib/validation";

const JOKES = [
  { sfx: "HAHA!", title: "The 2 AM Plan", punch: "Remember when we swore we'd sleep early and ended up laughing until sunrise?" },
  { sfx: "POW!", title: "Telepathy Mode", punch: "One side-eye across the room and we both know the exact same joke." },
  { sfx: "BAM!", title: "Unstoppable Duo", punch: "Bad days don't stand a chance when we team up with snacks." },
];

const BADGES = [
  "Certified Chaos Coordinator",
  "Lifetime Emergency Contact",
  "Official Snack Strategist",
  "World Champion Inside-Joker",
];

export function PartnersInCrimeWebsite({
  personalization = {},
  mode = "demo",
}: {
  personalization?: Partial<WishPersonalizationInput>;
  mode?: "demo" | "preview" | "published";
}) {
  const [opened, setOpened] = useState(mode === "preview");
  const [unlockedJokes, setUnlockedJokes] = useState<Record<number, boolean>>({});
  const [claimedBadges, setClaimedBadges] = useState<Record<number, boolean>>({});

  const friend = personalization.recipientName?.trim() || "Tanvi";
  const sender = personalization.senderName?.trim() || "Rhea";
  const message =
    personalization.message?.trim() ||
    "Thanks for turning ordinary days into legendary comic issues, keeping every secret safe, and always backing my wildest ideas!";

  if (!opened) {
    return (
      <div className="dot-pattern flex min-h-screen items-center justify-center bg-[#FFDF3B] p-6 text-[#111111]">
        <div className="max-w-lg rotate-[-1.5deg] border-[5px] border-[#111111] bg-white p-8 text-center shadow-[12px_12px_0_#111111]">
          <div className="flex items-center justify-between border-b-[4px] border-[#111111] pb-3 text-xs font-black uppercase tracking-widest">
            <span>Issue #01</span>
            <span className="bg-[#FF4D6D] px-2 py-0.5 text-white">Besties Edition</span>
          </div>
          <h1 className="mt-6 font-display text-5xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">
            Partners <span className="text-[#FF4D6D]">in</span> Crime!
          </h1>
          <p className="mt-3 bg-[#00C2FF] px-3 py-1 font-display text-lg font-bold text-[#111111]">
            Starring {friend} &amp; {sender}
          </p>
          <button
            type="button"
            onClick={() => setOpened(true)}
            className="mt-7 inline-flex items-center gap-2 border-[4px] border-[#111111] bg-[#FF4D6D] px-8 py-3.5 font-display text-base font-black uppercase text-white shadow-[5px_5px_0_#111111] transition hover:-translate-y-0.5 active:translate-y-1"
          >
            <Zap className="h-5 w-5" />
            Flip Open Comic!
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dot-pattern min-h-screen bg-[#FFDF3B] px-4 py-12 text-[#111111] sm:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Comic Strip Header */}
        <header className="border-[5px] border-[#111111] bg-[#00C2FF] p-8 shadow-[10px_10px_0_#111111]">
          <span className="inline-block border-[3px] border-[#111111] bg-white px-3 py-0.5 text-xs font-black uppercase">
            Origin Story
          </span>
          <h1 className="mt-4 font-display text-4xl font-black uppercase sm:text-6xl">
            {friend}: Certified Legend!
          </h1>
          <p className="mt-3 max-w-2xl text-base font-bold">{message}</p>
        </header>

        {/* Interactive Comic Panels */}
        <section>
          <h2 className="mb-4 inline-block rotate-[-1deg] border-[4px] border-[#111111] bg-[#FF4D6D] px-4 py-1 font-display text-2xl font-black uppercase text-white shadow-[5px_5px_0_#111111]">
            Inside Jokes — Tap to Reveal!
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {JOKES.map((joke, idx) => {
              const revealed = Boolean(unlockedJokes[idx]);
              return (
                <button
                  key={joke.title}
                  type="button"
                  onClick={() => setUnlockedJokes((p) => ({ ...p, [idx]: !p[idx] }))}
                  className={`flex min-h-[210px] flex-col justify-between border-[4px] border-[#111111] p-5 text-left shadow-[7px_7px_0_#111111] transition hover:-translate-y-1 ${
                    idx === 1 ? "bg-[#B8F3D4]" : idx === 2 ? "bg-[#FFB8D1]" : "bg-white"
                  }`}
                >
                  <span className="inline-block w-fit rotate-[-4deg] border-[3px] border-[#111111] bg-[#FFDF3B] px-2.5 py-0.5 font-display text-sm font-black">
                    {joke.sfx}
                  </span>
                  <div className="my-3">
                    <h3 className="font-display text-xl font-black uppercase">{joke.title}</h3>
                    <p className="mt-2 text-sm font-bold">
                      {revealed ? joke.punch : "🔒 Tap this panel to unlock the speech bubble!"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Unlockable Friendship Achievements */}
        <section className="border-[5px] border-[#111111] bg-white p-6 shadow-[10px_10px_0_#111111]">
          <h2 className="font-display text-2xl font-black uppercase">
            Claim Your Friendship Badges
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BADGES.map((badge, idx) => {
              const claimed = Boolean(claimedBadges[idx]);
              return (
                <button
                  key={badge}
                  type="button"
                  onClick={() => setClaimedBadges((p) => ({ ...p, [idx]: true }))}
                  className={`flex flex-col items-center gap-2 border-[3px] border-[#111111] p-4 text-center text-xs font-black uppercase transition ${
                    claimed ? "bg-[#B8F3D4]" : "bg-[#FFFAF0] hover:bg-[#FFDF3B]"
                  }`}
                >
                  <Award className="h-7 w-7" />
                  <span>{badge}</span>
                  <span className="text-[10px] opacity-70">{claimed ? "UNLOCKED!" : "Tap to claim"}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Official Friendship Certificate */}
        <section className="border-[5px] border-[#111111] bg-[#FFF9F5] p-8 text-center shadow-[10px_10px_0_#111111]">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#FF4D6D]">
            Official Comic Certificate
          </p>
          <h2 className="mt-3 font-display text-4xl font-black uppercase">
            Best Friend Forever
          </h2>
          <p className="mt-2 text-sm font-bold">
            Awarded proudly to <span className="bg-[#FFDF3B] px-2">{friend}</span> by{" "}
            <span className="bg-[#00C2FF] px-2">{sender}</span>
          </p>
          <p className="mt-5 font-hand text-2xl font-bold text-[#111111]/80">
            Valid for infinity. Zero refunds!
          </p>
        </section>
      </div>
    </div>
  );
}
