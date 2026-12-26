"use client";

import { useState } from "react";
import { Download, Flame, Sparkles, Swords } from "lucide-react";
import { downloadSouvenirPng } from "@/lib/souvenir";

const QUESTS = [
  { id: 0, title: "Daily Quest: Smile at Something Small", xp: 32 },
  { id: 1, title: "Hidden Achievement: Show Up When It Matters", xp: 34 },
  { id: 2, title: "Legendary Trait: Stay Kind Under Pressure", xp: 32 },
];

export function ShadowAscensionWorld({
  recipientName = "Arjun",
  senderName = "Karan",
}: {
  recipientName?: string;
  senderName?: string;
}) {
  const [completed, setCompleted] = useState<number[]>([]);
  const level = Math.min(99, 1 + completed.reduce((sum, idx) => sum + QUESTS[idx].xp, 0));
  const ascended = level >= 99;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#2a145c,#0b071c_65%)] px-6 py-12 text-[#F3EEFF]">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* System Notification Banner */}
        <div className="rounded-2xl border border-[#38BDF8]/60 bg-[#101830]/90 p-5 shadow-[0_0_40px_rgba(56,189,248,0.2)]">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#38BDF8]">
            [System Notification]
          </p>
          <p className="mt-1 font-display text-2xl font-bold">
            Player <span className="text-[#C9B8FF]">{recipientName}</span> has awakened!
          </p>
        </div>

        {/* Player Level & Stat Window */}
        <div className="grid gap-6 md:grid-cols-12">
          <div className="rounded-3xl border border-[#8151D0]/50 bg-[#160e2e]/90 p-6 md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C9B8FF]">Rank Status</p>
            <p className="mt-2 font-mono text-5xl font-black text-[#38BDF8]">
              Lv.{level}
            </p>
            <p className="mt-1 text-xs uppercase tracking-widest text-[#D4AF67]">
              {ascended ? "Rank S+ · Legend Awakened" : "Ascending Hero"}
            </p>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${Math.min(100, level)}%` }}
                className="h-full bg-gradient-to-r from-[#8151D0] to-[#38BDF8] transition-all duration-500"
              />
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#160e2e]/90 p-6 md:col-span-7">
            <h2 className="flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider text-[#C9B8FF]">
              <Swords className="h-4 w-4 text-[#38BDF8]" /> Memory Quests
            </h2>
            <div className="mt-4 space-y-3">
              {QUESTS.map((q) => {
                const done = completed.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() =>
                      setCompleted((prev) => (prev.includes(q.id) ? prev : [...prev, q.id]))
                    }
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                      done
                        ? "border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#E0F2FE]"
                        : "border-white/15 bg-white/5 hover:border-[#8151D0]"
                    }`}
                  >
                    <span>{q.title}</span>
                    <span className="font-mono text-[#D4AF67]">{done ? "CLEARED" : `+${q.xp} LV`}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Shadow Companion / Final Reward */}
        <div
          className={`rounded-3xl border p-10 text-center transition ${
            ascended
              ? "border-[#D4AF67] bg-[radial-gradient(circle_at_center,#3b1d70,#120a26)] shadow-[0_0_60px_rgba(212,175,103,0.3)]"
              : "border-white/15 bg-white/5"
          }`}
        >
          {ascended ? (
            <Sparkles className="mx-auto h-12 w-12 text-[#D4AF67]" />
          ) : (
            <Flame className="mx-auto h-12 w-12 text-[#8151D0]" />
          )}
          <h2 className="mt-4 font-display text-3xl font-bold">
            {ascended ? "Legendary Reward Unlocked!" : "Complete quests to ascend"}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-[#C9B8FF]">
            {ascended
              ? `No matter the dungeon ahead, you've already proven you're unstoppable. Happy Birthday, ${recipientName}! — ${senderName}`
              : "Tap each memory quest above to watch your level climb from Lv.1 to Lv.99."}
          </p>
          <button
            type="button"
            onClick={() =>
              downloadSouvenirPng({
                title: `Player ${recipientName}`,
                subtitle: `Rank ${ascended ? "S+ · Lv.99" : `Lv.${level}`}`,
                recipientName,
                senderName,
                badgeText: "Shadow Ascension · Player Card",
                message: "Awakened through kindness, courage, and every unforgettable memory.",
                bgStart: "#0B071C",
                bgEnd: "#3B1D70",
                accent: "#38BDF8",
                filename: `shadow-ascension-${recipientName.toLowerCase()}.png`,
              })
            }
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/60 bg-[#101830] px-5 py-2 font-mono text-xs font-bold uppercase text-[#38BDF8] hover:bg-[#38BDF8]/15"
          >
            <Download className="h-3.5 w-3.5" /> Download Player Card
          </button>
        </div>
      </div>
    </div>
  );
}
