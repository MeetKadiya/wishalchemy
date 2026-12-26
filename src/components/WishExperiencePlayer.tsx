"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { TemplateDefinition } from "@/templates/types";
import type { WishPersonalizationInput } from "@/lib/validation";
import { wishAudio } from "@/engine/audio";
import type { QualityMode } from "@/engine/quality";
import { sanitizeDisplayText } from "@/lib/text-fit";

const WishSceneCanvas = dynamic(
  () => import("@/engine/WishSceneCanvas").then((mod) => mod.WishSceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#231932] text-sm text-white/75">
        Loading 3D experience...
      </div>
    ),
  }
);

interface WishExperiencePlayerProps {
  template: TemplateDefinition;
  personalization: Partial<WishPersonalizationInput>;
  mode?: "demo" | "editor" | "recipient";
  className?: string;
}

export function WishExperiencePlayer({
  template,
  personalization,
  mode = "demo",
  className = "h-[520px] w-full",
}: WishExperiencePlayerProps) {
  const [started, setStarted] = useState(mode === "editor");
  const [sceneIndex, setSceneIndex] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [qualityMode, setQualityMode] = useState<QualityMode>("auto");
  const [proposalReply, setProposalReply] = useState<"yes" | "no" | null>(null);

  const recipientName = sanitizeDisplayText(
    personalization.recipientName || template.defaultContent.recipientName,
    60
  );
  const senderName = sanitizeDisplayText(
    personalization.senderName || template.defaultContent.senderName,
    60
  );
  const headline = sanitizeDisplayText(
    personalization.headline || template.defaultContent.headline,
    100
  );
  const message = sanitizeDisplayText(
    personalization.message || template.defaultContent.message,
    1200
  );
  const finalReveal = sanitizeDisplayText(
    personalization.finalReveal || template.defaultContent.finalReveal,
    300
  );
  const musicTrackId = personalization.musicTrackId || template.musicDefault;
  const activeScene = template.scenes[sceneIndex] ?? template.scenes[0];
  const isFinalScene = sceneIndex === template.scenes.length - 1;

  useEffect(() => {
    return () => {
      wishAudio.stop();
    };
  }, []);

  function toggleSound() {
    if (soundOn) {
      wishAudio.stop();
      setSoundOn(false);
    } else {
      wishAudio.start(musicTrackId);
      setSoundOn(true);
    }
  }

  function handleBegin() {
    setStarted(true);
    if (musicTrackId !== "none") {
      wishAudio.start(musicTrackId);
      setSoundOn(true);
    }
  }

  function handleReplay() {
    setSceneIndex(0);
    setInteracted(false);
    setProposalReply(null);
  }

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/15 bg-[#231932] shadow-2xl ${className}`}
    >
      <WishSceneCanvas
        template={template}
        sceneIndex={sceneIndex}
        accentOverride={personalization.accentColor}
        photos={personalization.photos}
        qualityMode={qualityMode}
        interacted={interacted}
        onInteract={() => setInteracted(true)}
      />

      {/* Tap-to-begin veil for demo & recipient modes */}
      {!started && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#1e142f]/72 px-6 text-center text-white backdrop-blur-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em]">
            <Sparkles className="h-3.5 w-3.5 text-[#E7BC72]" />
            {template.categoryName}
          </span>
          <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">
            For {recipientName}
          </h2>
          <p className="mt-2 max-w-md text-sm text-white/80">
            A personalized 3D experience crafted by {senderName}.
          </p>
          <button
            type="button"
            onClick={handleBegin}
            className="mt-6 rounded-full bg-gradient-to-r from-[#F5A8C5] via-[#B8A4F4] to-[#E7BC72] px-7 py-3 text-sm font-semibold text-[#252035] shadow-lg transition hover:scale-[1.03] active:scale-[0.98]"
          >
            Tap to Open Experience
          </button>
        </div>
      )}

      {/* Top HUD controls */}
      {started && (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
          <div className="pointer-events-auto rounded-full bg-[#1e142f]/60 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
            {activeScene.label} · {sceneIndex + 1}/{template.scenes.length}
          </div>
          <div className="pointer-events-auto flex items-center gap-2">
            <select
              aria-label="3D quality mode"
              value={qualityMode}
              onChange={(e) => setQualityMode(e.target.value as QualityMode)}
              className="rounded-full border border-white/20 bg-[#1e142f]/65 px-2.5 py-1 text-[11px] text-white backdrop-blur-md focus:outline-none"
            >
              <option value="auto">Auto</option>
              <option value="low">Low</option>
              <option value="medium">Med</option>
              <option value="high">High</option>
            </select>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? "Mute audio" : "Play audio"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#1e142f]/65 text-white backdrop-blur-md hover:bg-white/20"
            >
              {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay experience"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#1e142f]/65 text-white backdrop-blur-md hover:bg-white/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom storytelling overlay */}
      {started && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-3 bg-gradient-to-t from-[#160f24]/92 via-[#160f24]/60 to-transparent p-4 pt-12 text-center text-white sm:p-6">
          <div className="pointer-events-auto max-w-xl">
            <h3 className="font-serif text-xl font-semibold sm:text-2xl">
              {isFinalScene ? headline : activeScene.prompt}
            </h3>
            {isFinalScene ? (
              <div className="mt-2 space-y-2">
                <p className="text-sm leading-relaxed text-white/90">{message}</p>
                <p className="text-xs font-medium text-[#E7BC72]">{finalReveal}</p>
                <p className="text-xs text-white/65">— With warmth, {senderName}</p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setInteracted((prev) => !prev)}
                className="mt-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-medium text-white backdrop-blur hover:bg-white/25"
              >
                {interacted ? "Magic Activated ✨" : "Interact with Scene"}
              </button>
            )}

            {/* Respectful proposal choice */}
            {template.archetype === "proposal-garden" && isFinalScene && (
              <div className="mt-3 flex flex-col items-center gap-2">
                {proposalReply === null ? (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setProposalReply("yes");
                        setInteracted(true);
                      }}
                      className="rounded-full bg-[#F5A8C5] px-5 py-1.5 text-xs font-semibold text-[#252035] hover:bg-[#f8bdd3]"
                    >
                      Yes, I&apos;d love to
                    </button>
                    <button
                      type="button"
                      onClick={() => setProposalReply("no")}
                      className="rounded-full border border-white/30 bg-white/10 px-5 py-1.5 text-xs font-medium text-white hover:bg-white/20"
                    >
                      Not right now
                    </button>
                  </div>
                ) : (
                  <p className="rounded-full bg-white/15 px-4 py-1 text-xs text-white">
                    {proposalReply === "yes"
                      ? "Thank you for saying yes — what a beautiful moment."
                      : "Thank you for your honesty. Your choice is always respected."}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Scene navigation */}
          <div className="pointer-events-auto flex w-full max-w-md items-center justify-between gap-2 pt-1">
            <button
              type="button"
              disabled={sceneIndex === 0}
              onClick={() => setSceneIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <div className="flex items-center gap-1.5">
              {template.scenes.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to scene ${s.label}`}
                  onClick={() => setSceneIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === sceneIndex ? "w-5 bg-[#E7BC72]" : "w-2 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              disabled={isFinalScene}
              onClick={() => setSceneIndex((i) => Math.min(template.scenes.length - 1, i + 1))}
              className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/30 disabled:opacity-40"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {mode === "recipient" && isFinalScene && (
            <Link
              href="/templates"
              className="pointer-events-auto mt-1 text-[11px] text-white/60 underline-offset-4 hover:text-white hover:underline"
            >
              Create your own WishAlchemy experience
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
