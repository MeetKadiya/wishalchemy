"use client";

import { useState } from "react";
import { Download, Shield, Sparkles, Zap } from "lucide-react";
import { downloadSouvenirPng } from "@/lib/souvenir";
import { OpenWhenDeck } from "@/components/worlds/OpenWhenDeck";

const POWERS = ["Starlight Shield", "Time Pause", "Instant Joy Aura", "Cosmic Speed"];
const SUIT_COLORS = ["#00E5FF", "#FF3D57", "#FACC15", "#A855F7"];

export function HeroVerseWorld({
  recipientName = "Ishaan",
  senderName = "Team Home",
}: {
  recipientName?: string;
  senderName?: string;
}) {
  const [declassified, setDeclassified] = useState(false);
  const [power, setPower] = useState(POWERS[0]);
  const [suit, setSuit] = useState(SUIT_COLORS[0]);
  const [charged, setCharged] = useState(false);

  if (!declassified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090E1A] p-6 text-white">
        <div className="max-w-lg rounded-3xl border border-cyan-400/35 bg-[#0F172A] p-10 text-center shadow-[0_0_80px_rgba(0,229,255,0.18)]">
          <Shield className="mx-auto h-14 w-14 text-cyan-400" />
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
            Classified Dossier · Level 10 Clearance
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight">
            Subject: {recipientName}
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            A personalized superhero profile has been authorized by {senderName}.
          </p>
          <button
            type="button"
            onClick={() => setDeclassified(true)}
            className="mt-7 rounded-full bg-cyan-400 px-8 py-3 font-mono text-xs font-black uppercase tracking-widest text-slate-950 transition hover:bg-cyan-300"
          >
            Unlock Hero File
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#172554,#090E1A_65%)] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-400/25 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-300">
              HeroVerse HQ · Active Mission
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold uppercase sm:text-5xl">
              Captain {recipientName}
            </h1>
          </div>
          <span
            style={{ backgroundColor: suit }}
            className="rounded-full px-4 py-1.5 font-mono text-xs font-black uppercase text-slate-950"
          >
            {power}
          </span>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-cyan-300">
              Choose Superpower
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {POWERS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPower(p)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                    power === p
                      ? "border-cyan-400 bg-cyan-400/20 text-cyan-200"
                      : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur">
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-cyan-300">
              Suit Energy Accent
            </h2>
            <div className="mt-4 flex gap-3">
              {SUIT_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Suit color ${c}`}
                  onClick={() => setSuit(c)}
                  style={{ backgroundColor: c }}
                  className={`h-10 w-10 rounded-full border-2 ${suit === c ? "scale-110 border-white" : "border-transparent"}`}
                />
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-300">
              Mission directive: celebrate your biggest milestone yet!
            </p>
          </div>
        </div>

        <div
          style={{ borderColor: charged ? suit : "rgba(255,255,255,0.18)" }}
          className="rounded-3xl border-2 bg-[#0F172A] p-10 text-center transition"
        >
          <Zap
            style={{ color: suit }}
            className={`mx-auto h-12 w-12 ${charged ? "animate-pulse" : ""}`}
          />
          <h2 className="mt-4 font-display text-3xl font-bold uppercase">
            {charged ? "Reactor at 100%! Citywide Salute!" : "Charge the Suit Reactor"}
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-slate-300">
            {charged
              ? `Mission Accomplished, ${recipientName}! The world is brighter with heroes like you. — ${senderName}`
              : "Activate the energy core to trigger your personalized hero celebration."}
          </p>
          <button
            type="button"
            onClick={() => setCharged(true)}
            style={{ backgroundColor: suit }}
            className="mt-6 inline-flex items-center gap-2 rounded-full px-8 py-3 font-mono text-xs font-black uppercase tracking-widest text-slate-950 transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4" />
            {charged ? "Hero Mode Active" : "Activate Suit"}
          </button>
          <div className="mt-4">
            <button
              type="button"
              onClick={() =>
                downloadSouvenirPng({
                  title: `Captain ${recipientName}`,
                  subtitle: `Superpower: ${power}`,
                  recipientName,
                  senderName,
                  badgeText: "HeroVerse Official ID Card",
                  message: "Authorized protector of smiles, courage, and unforgettable adventures.",
                  bgStart: "#090E1A",
                  bgEnd: "#1E3A8A",
                  accent: suit,
                  filename: `heroverse-id-${recipientName.toLowerCase()}.png`,
                })
              }
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/50 px-5 py-2 font-mono text-xs font-bold uppercase text-cyan-200 hover:bg-cyan-400/15"
            >
              <Download className="h-3.5 w-3.5" /> Download Superhero ID Card
            </button>
          </div>
        </div>

        <OpenWhenDeck
          heading="Classified Mission Files — Open When..."
          cardClassName="rounded-2xl border border-cyan-400/25 bg-[#0F172A] text-white hover:border-cyan-400/60"
        />
      </div>
    </div>
  );
}
