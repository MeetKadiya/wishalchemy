"use client";

import { useState } from "react";
import { Download, PartyPopper, Smile, Sparkles } from "lucide-react";
import { downloadSouvenirPng } from "@/lib/souvenir";
import { OpenWhenDeck } from "@/components/worlds/OpenWhenDeck";
import { PersonalCouponBook } from "@/components/worlds/PersonalCouponBook";

const SKINS = ["#FAD7B8", "#E6B48F", "#C68B5E", "#8D5A3B"];
const SHIRTS = ["#FF887A", "#ADDFFF", "#B8F3D4", "#C9B8FF", "#FFE58A"];
const HAIR = ["#26232B", "#6D4C41", "#D4AF67", "#E85D8A"];

const NPCS = [
  { name: "Mayor Sunny", msg: "Welcome to Avatar Town! Everyone threw a surprise party for you!" },
  { name: "Chef Pip", msg: "I baked three extra sprinkles just because today is your day." },
  { name: "DJ Cloud", msg: "Turn up the confetti — you are officially the VIP of town!" },
];

export function AvatarTownWorld({
  recipientName = "Priya",
  senderName = "Dev",
}: {
  recipientName?: string;
  senderName?: string;
}) {
  const [skin, setSkin] = useState(SKINS[1]);
  const [shirt, setShirt] = useState(SHIRTS[0]);
  const [hair, setHair] = useState(HAIR[0]);
  const [happy, setHappy] = useState(true);
  const [activeNpc, setActiveNpc] = useState(0);
  const [partyStarted, setPartyStarted] = useState(false);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#E0F4FF_0%,#FFF9F0_55%,#FFE9F0_100%)] text-[#26232B]">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border-2 border-[#26232B] bg-[#FFE58A] px-4 py-1 text-xs font-bold uppercase shadow-[3px_3px_0_#26232B]">
            Avatar Town · Social Edition
          </span>
          <span className="text-xs font-bold text-[#26232B]/70">
            Made for {recipientName} by {senderName}
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl font-bold sm:text-6xl">
          Welcome to {recipientName}&apos;s Town!
        </h1>

        {/* Avatar Customizer */}
        <div className="comic-surface mt-8 grid gap-8 rounded-[32px] bg-white p-6 md:grid-cols-12 md:p-8">
          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-[#26232B] bg-[#E0F4FF] p-8 md:col-span-5">
            {/* Blocky Original Avatar */}
            <svg viewBox="0 0 120 150" className="h-44 w-36" aria-label="Customizable blocky avatar">
              <rect x="34" y="12" width="52" height="16" rx="5" fill={hair} stroke="#26232B" strokeWidth="3" />
              <rect x="36" y="24" width="48" height="44" rx="8" fill={skin} stroke="#26232B" strokeWidth="3" />
              <circle cx="50" cy="44" r="4" fill="#26232B" />
              <circle cx="70" cy="44" r="4" fill="#26232B" />
              {happy ? (
                <path d="M51 55c4 5 14 5 18 0" stroke="#26232B" strokeWidth="3" fill="none" strokeLinecap="round" />
              ) : (
                <circle cx="60" cy="56" r="4" fill="#26232B" />
              )}
              <rect x="30" y="72" width="60" height="46" rx="8" fill={shirt} stroke="#26232B" strokeWidth="3" />
              <rect x="14" y="74" width="14" height="36" rx="6" fill={skin} stroke="#26232B" strokeWidth="3" />
              <rect x="92" y="74" width="14" height="36" rx="6" fill={skin} stroke="#26232B" strokeWidth="3" />
              <rect x="36" y="120" width="20" height="24" rx="5" fill="#3B4252" stroke="#26232B" strokeWidth="3" />
              <rect x="64" y="120" width="20" height="24" rx="5" fill="#3B4252" stroke="#26232B" strokeWidth="3" />
            </svg>
            <p className="mt-2 font-display text-lg font-bold">{recipientName}</p>
          </div>

          <div className="space-y-5 md:col-span-7">
            <h2 className="font-display text-2xl font-bold">Customize your avatar</h2>
            <div>
              <p className="mb-2 text-xs font-bold uppercase">Skin Tone</p>
              <div className="flex gap-2">
                {SKINS.map((c) => (
                  <button key={c} type="button" aria-label={`Skin ${c}`} onClick={() => setSkin(c)} className={`h-8 w-8 rounded-full border-2 ${skin === c ? "scale-110 border-[#26232B]" : "border-[#26232B]/30"}`} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase">Outfit Color</p>
              <div className="flex gap-2">
                {SHIRTS.map((c) => (
                  <button key={c} type="button" aria-label={`Shirt ${c}`} onClick={() => setShirt(c)} className={`h-8 w-8 rounded-full border-2 ${shirt === c ? "scale-110 border-[#26232B]" : "border-[#26232B]/30"}`} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase">Hair Color</p>
              <div className="flex gap-2">
                {HAIR.map((c) => (
                  <button key={c} type="button" aria-label={`Hair ${c}`} onClick={() => setHair(c)} className={`h-8 w-8 rounded-full border-2 ${hair === c ? "scale-110 border-[#26232B]" : "border-[#26232B]/30"}`} style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setHappy((v) => !v)}
              className="comic-btn inline-flex items-center gap-2 rounded-full bg-[#FFE58A] px-5 py-2 text-xs font-bold"
            >
              <Smile className="h-4 w-4" />
              Switch Expression
            </button>
          </div>
        </div>

        {/* Town NPC Wishes */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {NPCS.map((npc, idx) => (
            <button
              key={npc.name}
              type="button"
              onClick={() => setActiveNpc(idx)}
              className={`comic-surface-sm rounded-3xl p-5 text-left transition ${
                activeNpc === idx ? "bg-[#FFE58A]" : "bg-white hover:bg-[#FFF5F8]"
              }`}
            >
              <p className="font-display text-lg font-bold">{npc.name}</p>
              <p className="mt-1 text-xs font-medium text-[#26232B]/80">{npc.msg}</p>
            </button>
          ))}
        </div>

        {/* Celebration Hall */}
        <div className="comic-surface mt-10 rounded-[32px] bg-[#FFB8D1] p-8 text-center">
          <PartyPopper className="mx-auto h-9 w-9" />
          <h2 className="mt-3 font-display text-3xl font-bold">
            {partyStarted ? `Surprise, ${recipientName}! Confetti everywhere!` : "Enter the Celebration Hall"}
          </h2>
          <p className="mt-2 text-sm font-medium">
            {partyStarted
              ? `Best wishes from everyone in town — especially ${senderName}!`
              : "Skip straight to the party anytime."}
          </p>
          <button
            type="button"
            onClick={() => setPartyStarted(true)}
            className="comic-btn mt-5 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold"
          >
            <Sparkles className="h-4 w-4" />
            {partyStarted ? "Party Live!" : "Launch Surprise Party"}
          </button>
          <div className="mt-4">
            <button
              type="button"
              onClick={() =>
                downloadSouvenirPng({
                  title: "VIP Town Award",
                  subtitle: "Avatar Town Celebration Hall",
                  recipientName,
                  senderName,
                  badgeText: "Honorary Citizen",
                  message: "For bringing pure joy, laughter, and great vibes to every corner of town!",
                  bgStart: "#26232B",
                  bgEnd: "#8151D0",
                  accent: "#FFE58A",
                  filename: `avatar-town-${recipientName.toLowerCase()}.png`,
                })
              }
              className="comic-btn inline-flex items-center gap-2 rounded-full bg-[#FFE58A] px-5 py-2 text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" /> Download Town Award
            </button>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          <OpenWhenDeck
            heading="Town Postbox — Open When..."
            cardClassName="comic-surface-sm rounded-3xl bg-white text-[#26232B]"
          />
          <PersonalCouponBook
            senderName={senderName}
            className="comic-surface-sm rounded-2xl border-dashed bg-[#B8F3D4] p-5 text-left text-[#26232B]"
          />
        </div>
      </div>
    </div>
  );
}
