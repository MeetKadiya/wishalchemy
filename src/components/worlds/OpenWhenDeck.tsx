"use client";

import { useState } from "react";
import { MailOpen, Sparkles } from "lucide-react";

export interface OpenWhenItem {
  label: string;
  message: string;
}

const DEFAULT_OPEN_WHEN: OpenWhenItem[] = [
  { label: "Open when you need a smile", message: "Remember how ridiculously loved and appreciated you are — today and on every quiet Tuesday." },
  { label: "Open when you miss me", message: "Send me one random emoji right now and know I am already thinking of you." },
  { label: "Open when you doubt yourself", message: "Look how far you've come. I am cheering louder than anyone in the room for you." },
];

export function OpenWhenDeck({
  items = DEFAULT_OPEN_WHEN,
  heading = "Open When...",
  cardClassName = "rounded-2xl border border-white/20 bg-white/10 text-inherit hover:bg-white/15",
}: {
  items?: OpenWhenItem[];
  heading?: string;
  cardClassName?: string;
}) {
  const [opened, setOpened] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-4">
      <h3 className="flex items-center gap-2 text-lg font-bold">
        <MailOpen className="h-5 w-5" />
        {heading}
      </h3>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, idx) => {
          const isOpen = Boolean(opened[idx]);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setOpened((prev) => ({ ...prev, [idx]: !prev[idx] }))}
              className={`p-5 text-left transition ${cardClassName}`}
            >
              <p className="text-xs font-bold uppercase tracking-wider opacity-75">
                {item.label}
              </p>
              {isOpen ? (
                <p className="mt-3 text-sm leading-relaxed">{item.message}</p>
              ) : (
                <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold opacity-70">
                  <Sparkles className="h-3.5 w-3.5" /> Tap to unseal
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
