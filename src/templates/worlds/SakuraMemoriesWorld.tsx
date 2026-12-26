"use client";

import { useState } from "react";
import { Download, Flower2, Ticket } from "lucide-react";
import { downloadSouvenirPng } from "@/lib/souvenir";

const CAFE_NOTES = [
  "The way cherry blossoms drift past the window reminds me of your calm laugh.",
  "Every quiet cup of tea feels like a movie scene whenever you're across the table.",
  "If I could pause one sunset forever, it would be the one we watched together.",
];

export function SakuraMemoriesWorld({
  recipientName = "Meera",
  senderName = "Arjun",
}: {
  recipientName?: string;
  senderName?: string;
}) {
  const [boarded, setBoarded] = useState(false);
  const [breeze, setBreeze] = useState(false);

  if (!boarded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[linear-gradient(180deg,#FFE4EC_0%,#FFF5F8_55%,#F3D1E5_100%)] p-6 text-[#4A2C4A]">
        <div className="w-full max-w-md rounded-2xl border-2 border-dashed border-[#C26D8A] bg-[#FFFDF9] p-8 text-center shadow-xl">
          <Ticket className="mx-auto h-10 w-10 text-[#E06D94]" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#C26D8A]">
            Express Line · Spring Sunset
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold">Sakura Memories</h1>
          <p className="mt-2 text-sm text-[#4A2C4A]/75">
            One private ticket for <strong>{recipientName}</strong>
          </p>
          <button
            type="button"
            onClick={() => setBoarded(true)}
            className="mt-7 rounded-full bg-[#E06D94] px-8 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#cc5c83]"
          >
            Validate Ticket &amp; Board
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen px-6 py-16 transition-colors duration-1000 ${
        breeze
          ? "bg-[linear-gradient(180deg,#FAD0C4_0%,#FFD1DC_50%,#B892B8_100%)] text-[#3C1E3C]"
          : "bg-[linear-gradient(180deg,#FFF1F4_0%,#FFE4EC_50%,#F9D8E6_100%)] text-[#4A2C4A]"
      }`}
    >
      <div className="mx-auto max-w-4xl space-y-12 text-center">
        <div>
          <Flower2 className="mx-auto h-9 w-9 text-[#E06D94]" />
          <h1 className="mt-4 font-serif text-5xl font-semibold sm:text-6xl">
            Beneath the Sakura Trees
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed opacity-80">
            A gentle walk from the railway crossing to our favorite quiet corner cafe.
          </p>
          <button
            type="button"
            onClick={() => setBreeze((v) => !v)}
            className="mt-6 rounded-full border border-[#C26D8A]/40 bg-white/80 px-6 py-2 text-xs font-semibold text-[#4A2C4A] shadow-sm transition hover:bg-white"
          >
            {breeze ? "Back to Spring Morning" : "Shift to Golden Sunset"}
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {CAFE_NOTES.map((note, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/70 bg-white/75 p-6 text-left shadow-md backdrop-blur-sm"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E06D94]">
                Memory 0{idx + 1}
              </p>
              <p className="mt-3 font-serif text-lg leading-relaxed">{note}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-10 shadow-xl backdrop-blur">
          <p className="font-hand text-3xl text-[#C26D8A]">Dearest {recipientName},</p>
          <p className="mx-auto mt-4 max-w-xl font-serif text-2xl leading-relaxed">
            Like cherry blossoms returning every spring, my favorite moments always find their way back to you.
          </p>
          <p className="mt-6 font-serif text-xl italic opacity-80">— {senderName}</p>
          <button
            type="button"
            onClick={() =>
              downloadSouvenirPng({
                title: "Sakura Postcard",
                subtitle: "Spring Sunset Keepsake",
                recipientName,
                senderName,
                badgeText: "Sakura Memories · Limited Edition",
                message: "Like cherry blossoms returning every spring, my favorite moments always return to you.",
                bgStart: "#4A2C4A",
                bgEnd: "#C26D8A",
                accent: "#FFE4EC",
                filename: `sakura-postcard-${recipientName.toLowerCase()}.png`,
              })
            }
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E06D94] px-6 py-2.5 text-xs font-semibold text-white shadow hover:bg-[#cc5c83]"
          >
            <Download className="h-3.5 w-3.5" /> Download Illustrated Postcard
          </button>
        </div>
      </div>
    </div>
  );
}
