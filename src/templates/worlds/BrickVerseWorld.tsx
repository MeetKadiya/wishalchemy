"use client";

import { useState } from "react";
import { Blocks, Download, Sparkles } from "lucide-react";
import { downloadSouvenirPng } from "@/lib/souvenir";

const BUILD_STAGES = [
  { label: "Foundation", color: "#E53935", note: "Every great memory begins with a strong base." },
  { label: "Memory Walls", color: "#1E88E5", note: "Stacked with laughter, inside jokes, and good days." },
  { label: "Gift Box", color: "#FDD835", note: "Snapped together carefully just for you." },
  { label: "Birthday Cake", color: "#EC407A", note: "Topped with glossy sprinkles and one big wish!" },
];

export function BrickVerseWorld({
  recipientName = "Kabir",
  senderName = "Neha",
}: {
  recipientName?: string;
  senderName?: string;
}) {
  const [step, setStep] = useState(1);
  const complete = step >= BUILD_STAGES.length;

  return (
    <div className="min-h-screen bg-[#F4F6FA] px-6 py-12 text-[#1E293B]">
      <div className="mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E53935] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow">
          <Blocks className="h-4 w-4" /> BrickVerse · Toy Builder
        </span>
        <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">
          Build {recipientName}&apos;s Brick World
        </h1>
        <p className="mt-2 text-sm font-medium text-[#475569]">
          Snap each glossy brick layer into place to reveal your surprise.
        </p>

        {/* Glossy Toy Brick Stack */}
        <div className="mx-auto mt-10 flex min-h-[300px] max-w-md flex-col-reverse items-center justify-start gap-2 rounded-3xl border-4 border-[#CBD5E1] bg-white p-8 shadow-xl">
          {BUILD_STAGES.slice(0, step).map((stage, i) => (
            <div
              key={stage.label}
              style={{ backgroundColor: stage.color, width: `${92 - i * 10}%` }}
              className="relative rounded-xl border-2 border-black/15 px-4 py-5 text-center shadow-[0_6px_0_rgba(0,0,0,0.18)] transition-all"
            >
              {/* Brick studs */}
              <div className="absolute -top-2.5 inset-x-4 flex justify-around">
                {[0, 1, 2, 3].map((stud) => (
                  <span
                    key={stud}
                    style={{ backgroundColor: stage.color }}
                    className="h-3 w-7 rounded-t-md border border-black/15 shadow-sm"
                  />
                ))}
              </div>
              <p className="font-display text-lg font-bold text-white drop-shadow">
                {stage.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-md text-sm font-semibold text-[#334155]">
          {BUILD_STAGES[Math.min(step - 1, BUILD_STAGES.length - 1)].note}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {!complete ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(BUILD_STAGES.length, s + 1))}
              className="rounded-full bg-[#1E88E5] px-8 py-3.5 text-sm font-bold text-white shadow-[0_5px_0_#0D47A1] transition hover:brightness-110 active:translate-y-1"
            >
              Snap Next Brick ({step}/{BUILD_STAGES.length})
            </button>
          ) : (
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#FDD835] px-6 py-2.5 text-sm font-black text-[#1E293B]">
                <Sparkles className="h-4 w-4" /> Complete! Happy Birthday, {recipientName}! — {senderName}
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-bold underline"
                >
                  Rebuild from scratch
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            downloadSouvenirPng({
              title: "Master Builder Certificate",
              subtitle: "BrickVerse Construction Studio",
              recipientName,
              senderName,
              badgeText: "Official Toy Builder",
              message: "Built a colorful world of memories brick by brick!",
              bgStart: "#1E88E5",
              bgEnd: "#0D47A1",
              accent: "#FDD835",
              filename: `brickverse-${recipientName.toLowerCase()}.png`,
            })
          }
          className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-[#1E293B] bg-white px-5 py-2 text-xs font-bold text-[#1E293B] shadow hover:bg-[#FDD835]"
        >
          <Download className="h-3.5 w-3.5" /> Download Master Builder Certificate
        </button>
      </div>
    </div>
  );
}
