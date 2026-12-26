"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Gift,
  Heart,
  MapPin,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Wind,
  X,
} from "lucide-react";
import type { WishPersonalizationInput } from "@/lib/validation";
import { wishAudio } from "@/engine/audio";
import { Flagship3DGiftEntrance } from "./Flagship3DGiftEntrance";
import { Flagship3DBirthdayCake } from "./Flagship3DBirthdayCake";
import {
  BIRTHDAY_DEMO_PHOTOS,
  BIRTHDAY_DEMO_REASONS,
  type EditorialPhoto,
} from "./sample-photos";

interface BirthdayFlagshipWebsiteProps {
  personalization?: Partial<WishPersonalizationInput>;
  mode?: "demo" | "preview" | "published";
}

export function BirthdayFlagshipWebsite({
  personalization = {},
  mode = "demo",
}: BirthdayFlagshipWebsiteProps) {
  const [entered, setEntered] = useState(mode === "preview");
  const [boxOpened, setBoxOpened] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [revealedReasons, setRevealedReasons] = useState<Record<number, boolean>>({});
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true, true, true]);
  const [surpriseOpen, setSurpriseOpen] = useState(false);

  const recipientName = personalization.recipientName?.trim() || "Tanisha";
  const senderName = personalization.senderName?.trim() || "Aarav";
  const headline = personalization.headline?.trim() || `Happy Birthday, ${recipientName}!`;
  const mainMessage =
    personalization.message?.trim() ||
    "Today is dedicated to celebrating the warmth, laughter, and unmistakable light you bring into every single day. I wanted to build a quiet corner of the internet that belongs only to you.";
  const finalReveal =
    personalization.finalReveal?.trim() ||
    "May this new chapter overflow with gentle mornings, bold dreams, and moments that feel just like home.";
  const musicTrackId = personalization.musicTrackId || "starlight-music-box";

  const uploadedPhotos: EditorialPhoto[] = (personalization.photos ?? [])
    .filter((p) => !p.isSample && p.url)
    .map((p, i) => ({
      url: p.url,
      caption: p.caption || `Memory #${i + 1}`,
      dateLabel: p.dateLabel,
    }));

  const photos =
    uploadedPhotos.length > 0
      ? uploadedPhotos
      : mode === "published"
        ? []
        : BIRTHDAY_DEMO_PHOTOS;

  const reasons =
    personalization.reasons && personalization.reasons.length > 0
      ? personalization.reasons.filter(Boolean)
      : BIRTHDAY_DEMO_REASONS;

  const allCandlesOut = litCandles.every((c) => !c);

  useEffect(() => {
    return () => {
      wishAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, photos.length]);

  function handleOpenGift() {
    if (boxOpened) return;
    setBoxOpened(true);
    if (musicTrackId !== "none") {
      wishAudio.start(musicTrackId);
      setSoundOn(true);
    }
    window.setTimeout(() => {
      setEntered(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1150);
  }

  function toggleSound() {
    if (soundOn) {
      wishAudio.stop();
      setSoundOn(false);
    } else {
      wishAudio.start(musicTrackId);
      setSoundOn(true);
    }
  }

  function toggleCandle(idx: number) {
    setLitCandles((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  }

  function blowOutAll() {
    setLitCandles([false, false, false, false, false]);
  }

  function relightCandles() {
    setLitCandles([true, true, true, true, true]);
  }

  function replayExperience() {
    setBoxOpened(false);
    setEntered(false);
    setSurpriseOpen(false);
    setLitCandles([true, true, true, true, true]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // SECTION 01 — MAGICAL ENTRANCE
  if (!entered) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,#fff1ea,#f8e4ec_48%,#eadcf5_100%)] px-6 py-12 text-center text-[#171126]">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#D4AF67]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#F5A8C5]/30 blur-3xl" />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8151D0]"
        >
          A Personal Gift For {recipientName}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="mt-3 max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-5xl"
        >
          Someone made something special for you.
        </motion.h1>

        <div className="my-4 flex w-full justify-center">
          <Flagship3DGiftEntrance opened={boxOpened} onOpen={handleOpenGift} />
        </div>

        <button
          type="button"
          onClick={handleOpenGift}
          className="rounded-full bg-[#171126] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#FFF9F5] shadow-xl transition hover:scale-[1.03] hover:bg-[#8151D0]"
        >
          {boxOpened ? `Opening for ${recipientName}...` : "Tap the gift to open it"}
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#FFF9F5] text-[#171126]">
      {/* Subtle floating music control only (no marketplace chrome) */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? "Mute background music" : "Play background music"}
        className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#171126]/12 bg-white/85 text-[#171126] shadow-lg backdrop-blur-md transition hover:scale-105"
      >
        {soundOn ? <Volume2 className="h-4 w-4 text-[#8151D0]" /> : <VolumeX className="h-4 w-4" />}
      </button>

      {/* SECTION 02 — PERSONALIZED HERO */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,#fff3ed,#fae7ee_52%,#efe2f8_100%)] px-6 py-20 text-center">
        <div className="pointer-events-none absolute right-12 top-16 h-64 w-64 rounded-full bg-[#D4AF67]/15 blur-3xl" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF67]/40 bg-white/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#8151D0]">
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF67]" />
            A Day Made For You
          </span>
          <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-[#171126] sm:text-7xl">
            {headline}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#171126]/75 sm:text-lg">
            Today is all about you — your laughter, your memories, and the magic you bring to everyone around you.
          </p>

          {photos[0] && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="mx-auto mt-10 max-w-md rotate-[-1.5deg] rounded-2xl bg-white p-3 shadow-[0_30px_70px_-24px_rgba(23,17,38,0.28)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[0].url}
                alt={photos[0].caption}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <p className="pt-3 font-serif text-lg italic text-[#171126]/75">
                {photos[0].caption}
              </p>
            </motion.div>
          )}

          <a
            href="#message"
            className="mt-12 inline-flex flex-col items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#171126]/55 transition hover:text-[#8151D0]"
          >
            Scroll to explore
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </section>

      {/* SECTION 03 — A MESSAGE FOR YOU */}
      <section id="message" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF67]">
              A Message For You
            </p>
            <h2 className="font-serif text-4xl font-semibold leading-tight text-[#171126] sm:text-5xl">
              You deserve to be celebrated softly, deeply, and loudly.
            </h2>
            <p className="max-w-xl text-base leading-[1.85] text-[#171126]/75 sm:text-lg">
              {mainMessage}
            </p>
            <p className="font-serif text-2xl italic text-[#8151D0]">— {senderName}</p>
          </motion.div>

          {photos[1] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-[2rem] border border-[#D4AF67]/30 bg-white p-3 shadow-[0_24px_60px_-24px_rgba(23,17,38,0.22)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photos[1].url}
                  alt={photos[1].caption}
                  className="aspect-[4/3] w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* SECTION 04 — OUR BEAUTIFUL MEMORIES */}
      {photos.length > 0 && (
        <section id="memories" className="bg-[#f9f1f5] px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8151D0]">
                Our Beautiful Memories
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold text-[#171126] sm:text-5xl">
                Moments worth keeping forever
              </h2>
            </div>

            <div className="relative mt-16 space-y-16">
              <div className="pointer-events-none absolute left-4 top-0 hidden h-full w-px bg-[#D4AF67]/50 md:left-1/2 md:block" />
              {photos.map((photo, idx) => (
                <motion.div
                  key={`${photo.caption}-${idx}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  className={`grid items-center gap-8 md:grid-cols-2 ${
                    idx % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="overflow-hidden rounded-3xl bg-white p-2.5 shadow-[0_20px_50px_-20px_rgba(23,17,38,0.2)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="aspect-[4/3] w-full rounded-2xl object-cover"
                    />
                  </div>
                  <div className={`space-y-2 ${idx % 2 === 1 ? "md:text-right" : ""}`}>
                    {photo.dateLabel && (
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF67]">
                        {photo.dateLabel}
                      </p>
                    )}
                    <h3 className="font-serif text-2xl font-semibold text-[#171126]">
                      {photo.caption}
                    </h3>
                    {photo.location && (
                      <p className={`inline-flex items-center gap-1 text-xs text-[#171126]/60 ${idx % 2 === 1 ? "md:ml-auto" : ""}`}>
                        <MapPin className="h-3.5 w-3.5 text-[#8151D0]" />
                        {photo.location}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 05 — INTERACTIVE PHOTO GALLERY */}
      {photos.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF67]">
              Polaroid Keepsakes
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#171126] sm:text-5xl">
              Tap any photograph to step inside
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {photos.map((photo, idx) => (
              <button
                key={`gal-${idx}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                style={{ transform: `rotate(${idx % 2 === 0 ? -2 : 2}deg)` }}
                className="group rounded-xl bg-white p-3 pb-6 text-left shadow-[0_18px_45px_-20px_rgba(23,17,38,0.28)] transition hover:!rotate-0 hover:scale-[1.04]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="aspect-[4/3] w-full rounded-md object-cover"
                />
                <p className="mt-3 font-serif text-base italic text-[#171126]/80">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 06 — THINGS I LOVE ABOUT YOU */}
      <section className="bg-[#171126] px-6 py-24 text-[#FFF9F5] sm:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF67]">
              Things I Love About You
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">
              Open each little envelope
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((reason, idx) => {
              const open = Boolean(revealedReasons[idx]);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setRevealedReasons((prev) => ({ ...prev, [idx]: !prev[idx] }))
                  }
                  className={`flex min-h-[156px] flex-col items-center justify-center rounded-2xl border p-6 text-center transition ${
                    open
                      ? "border-[#D4AF67]/60 bg-[#FFF9F5] text-[#171126]"
                      : "border-[#D5A6FF]/25 bg-white/5 text-[#FFF9F5] hover:border-[#D4AF67]/60 hover:bg-white/10"
                  }`}
                >
                  {open ? (
                    <p className="font-serif text-xl leading-snug">{reason}</p>
                  ) : (
                    <>
                      <Heart className="h-6 w-6 text-[#F5A8C5]" />
                      <span className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF67]">
                        Reason #{idx + 1}
                      </span>
                      <span className="mt-1 text-xs text-white/60">Tap to open</span>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — MAKE A WISH (REAL 3D BIRTHDAY CAKE) */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8151D0]">
          Make a Wish
        </p>
        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#171126] sm:text-5xl">
          {allCandlesOut ? "Your wish is on its way ✨" : "Blow out the candles"}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-[#171126]/70">
          Tap individual candle flames directly on the 3D cake, or use the button below.
        </p>

        <div className="mt-10 overflow-hidden rounded-3xl shadow-2xl">
          <Flagship3DBirthdayCake litMask={litCandles} onToggleCandle={toggleCandle} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {!allCandlesOut ? (
            <button
              type="button"
              onClick={blowOutAll}
              className="inline-flex items-center gap-2 rounded-full bg-[#171126] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#8151D0]"
            >
              <Wind className="h-4 w-4 text-[#D4AF67]" />
              Blow Out All Candles
            </button>
          ) : (
            <button
              type="button"
              onClick={relightCandles}
              className="inline-flex items-center gap-2 rounded-full border border-[#171126]/20 bg-white px-6 py-2.5 text-sm font-semibold text-[#171126] hover:bg-[#8151D0]/5"
            >
              Relight Candles
            </button>
          )}
        </div>

        {allCandlesOut && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-6 max-w-xl font-serif text-2xl italic text-[#8151D0]"
          >
            {finalReveal}
          </motion.p>
        )}
      </section>

      {/* SECTION 08 — A LITTLE SURPRISE */}
      <section className="bg-[#f6edf8] px-6 py-24 text-center sm:py-28">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF67]">
            A Little Surprise
          </p>
          <h2 className="mt-2 font-serif text-4xl font-semibold text-[#171126]">
            One more keepsake tucked away
          </h2>
          <button
            type="button"
            onClick={() => setSurpriseOpen((v) => !v)}
            className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-[#8151D0] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#6d3fb8]"
          >
            <Gift className="h-4 w-4 text-[#D4AF67]" />
            {surpriseOpen ? "Hide Surprise" : "Open Your Surprise"}
          </button>

          <AnimatePresence>
            {surpriseOpen && (
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                className="mx-auto mt-8 rounded-3xl border border-[#D4AF67]/40 bg-white p-8 shadow-xl"
              >
                <p className="font-serif text-2xl text-[#171126]">
                  My birthday promise to you:
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#171126]/75">
                  Coffee dates without checking the clock, celebrating your smallest wins like huge victories, and always being right in your corner.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION 09 — A LETTER FROM MY HEART */}
      <section className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <div className="rounded-[2rem] border border-[#D4AF67]/40 bg-[#fffaf2] p-8 shadow-[0_24px_70px_-30px_rgba(23,17,38,0.2)] sm:p-14">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF67]">
            A Letter From My Heart
          </p>
          <h2 className="mt-4 font-serif text-3xl font-semibold text-[#171126]">
            Dearest {recipientName},
          </h2>
          <div className="mt-6 space-y-5 text-base leading-[1.9] text-[#171126]/80">
            <p>{mainMessage}</p>
            <p>{finalReveal}</p>
          </div>
          <p className="mt-10 font-serif text-3xl italic text-[#8151D0]">
            Always yours, {senderName}
          </p>
        </div>
      </section>

      {/* SECTION 10 — FINAL CELEBRATION */}
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_20%,#3c2068,#171126_72%)] px-6 py-28 text-center text-[#FFF9F5]">
        <div className="pointer-events-none absolute left-1/4 top-12 h-48 w-48 rounded-full bg-[#D4AF67]/20 blur-3xl" />
        <div className="pointer-events-none absolute right-1/4 bottom-12 h-48 w-48 rounded-full bg-[#F5A8C5]/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <Sparkles className="mx-auto h-7 w-7 text-[#D4AF67]" />
          <h2 className="mt-5 font-serif text-4xl font-semibold sm:text-6xl">
            Happy Birthday, {recipientName}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/80">
            {finalReveal}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={replayExperience}
              className="inline-flex items-center gap-2 rounded-full bg-[#D4AF67] px-6 py-3 text-sm font-semibold text-[#171126] transition hover:bg-[#e3c485]"
            >
              <RotateCcw className="h-4 w-4" />
              Replay Experience
            </button>
            <a
              href="#memories"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
            >
              Return to Memories
            </a>
          </div>

          <p className="mt-14 font-serif text-lg italic text-[#D5A6FF]">
            Made with love by {senderName}.
          </p>
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && photos[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171126]/92 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo viewer"
              className="absolute right-5 top-5 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous photo"
              className="absolute left-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl text-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photos[lightboxIdx].url}
                alt={photos[lightboxIdx].caption}
                className="max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <p className="mt-4 font-serif text-xl italic text-white/90">
                {photos[lightboxIdx].caption}
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % photos.length);
              }}
              aria-label="Next photo"
              className="absolute right-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
