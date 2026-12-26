"use client";

import { useState } from "react";
import { Compass, MapPin, Stamp } from "lucide-react";
import type { WishPersonalizationInput } from "@/lib/validation";
import { BIRTHDAY_DEMO_PHOTOS } from "@/components/websites/sample-photos";

const ROUTE_STOPS = [
  { city: "Where We Met", date: "Chapter 01", note: "One ordinary day that quietly changed everything.", x: 14, y: 62 },
  { city: "First Adventure", date: "Chapter 02", note: "Wrong turns, loud playlists, and nonstop laughter.", x: 42, y: 30 },
  { city: "Favorite Memory", date: "Chapter 03", note: "That golden evening we wished would never end.", x: 68, y: 66 },
  { city: "Right Now", date: "Chapter 04", note: "Still my favorite person to travel through life with.", x: 88, y: 34 },
];

const FUTURE_PLACES = [
  "Watch the sunrise by the ocean",
  "Get lost in a quiet mountain town",
  "Fill ten more pages of this passport together",
];

export function OurMemoryJourneyWebsite({
  personalization = {},
  mode = "demo",
}: {
  personalization?: Partial<WishPersonalizationInput>;
  mode?: "demo" | "preview" | "published";
}) {
  const [stamped, setStamped] = useState(mode === "preview");
  const [activeStop, setActiveStop] = useState(0);
  const [flippedCard, setFlippedCard] = useState<Record<number, boolean>>({});

  const recipient = personalization.recipientName?.trim() || "Sana";
  const sender = personalization.senderName?.trim() || "Vikram";
  const message =
    personalization.message?.trim() ||
    "Every mile with you feels like my favorite page in a well-worn journal. Thank you for making even quiet days feel like a journey worth remembering.";
  const photos =
    (personalization.photos ?? []).filter((p) => !p.isSample && p.url).length > 0
      ? (personalization.photos ?? []).filter((p) => !p.isSample && p.url)
      : mode === "published"
        ? []
        : BIRTHDAY_DEMO_PHOTOS;

  if (!stamped) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#3B2618] p-6 text-[#F5ECE0]">
        <div className="relative w-full max-w-md rounded-r-3xl rounded-l-lg border-4 border-[#C8A464] bg-[#2C1B11] p-10 text-center shadow-[16px_16px_0_rgba(0,0,0,0.35)]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C8A464] text-[#C8A464]">
            <Compass className="h-8 w-8" />
          </div>
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.34em] text-[#C8A464]">
            Travel Passport · Private Issue
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight">
            {recipient} &amp; {sender}
          </h1>
          <p className="mt-2 font-hand text-2xl text-[#E8D5BC]">
            Our Memory Journey
          </p>
          <button
            type="button"
            onClick={() => setStamped(true)}
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-[#C8A464] bg-[#C8A464] px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#2C1B11] transition hover:bg-[#dec082]"
          >
            <Stamp className="h-4 w-4" />
            Stamp Passport to Open
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5ECE0] text-[#3B2618]">
      {/* Masthead */}
      <header className="border-b-2 border-dashed border-[#3B2618]/25 px-6 py-16 text-center">
        <span className="inline-block rotate-[-4deg] rounded-sm border-2 border-[#B85A3A] px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-[#B85A3A]">
          Approved · Memories Inside
        </span>
        <h1 className="mt-5 font-serif text-5xl font-bold sm:text-7xl">
          Our Memory Journey
        </h1>
        <p className="mx-auto mt-3 max-w-lg font-hand text-2xl text-[#5E7358]">
          Collected postcards &amp; notes for {recipient}
        </p>
      </header>

      {/* Interactive Route Map */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-serif text-3xl font-bold">The Route So Far</h2>
        <p className="mt-1 text-sm text-[#3B2618]/70">Tap any pin along our dashed travel route.</p>

        <div className="mt-8 rounded-3xl border-2 border-[#3B2618]/25 bg-[#EFE2CE] p-6 shadow-inner">
          <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-[#3B2618]/15 bg-[#F8F2E8]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <path
                d="M14 62 Q28 20 42 30 T68 66 T88 34"
                fill="none"
                stroke="#B85A3A"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
            </svg>
            {ROUTE_STOPS.map((stop, idx) => (
              <button
                key={stop.city}
                type="button"
                onClick={() => setActiveStop(idx)}
                style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 p-2 shadow transition ${
                  activeStop === idx
                    ? "scale-125 border-[#3B2618] bg-[#B85A3A] text-white"
                    : "border-[#3B2618]/60 bg-[#F5ECE0] text-[#3B2618] hover:scale-110"
                }`}
                aria-label={stop.city}
              >
                <MapPin className="h-4 w-4" />
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#3B2618]/25 pt-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B85A3A]">
                {ROUTE_STOPS[activeStop].date}
              </p>
              <h3 className="font-serif text-2xl font-bold">{ROUTE_STOPS[activeStop].city}</h3>
              <p className="mt-1 text-sm text-[#3B2618]/80">{ROUTE_STOPS[activeStop].note}</p>
            </div>
            <span className="rotate-6 rounded-full border-2 border-[#5E7358] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#5E7358]">
              Visited
            </span>
          </div>
        </div>
      </section>

      {/* Flippable Travel Postcards */}
      {photos.length > 0 && (
        <section className="bg-[#EADCCB] px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-serif text-3xl font-bold">Postcards From Us</h2>
            <p className="mt-1 text-sm text-[#3B2618]/70">Tap any postcard to flip it over and read the note.</p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {photos.map((photo, idx) => {
                const flipped = Boolean(flippedCard[idx]);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFlippedCard((p) => ({ ...p, [idx]: !p[idx] }))}
                    className={`group rounded-lg border-2 border-[#3B2618]/20 bg-[#FCF7EE] p-4 text-left shadow-[8px_8px_0_rgba(59,38,24,0.12)] transition hover:-translate-y-1 ${
                      idx % 2 === 0 ? "rotate-[-1deg]" : "rotate-[1deg]"
                    }`}
                  >
                    {flipped ? (
                      <div className="flex aspect-[4/3] flex-col justify-between border border-dashed border-[#3B2618]/30 p-6">
                        <div className="flex items-start justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-widest text-[#B85A3A]">
                            Postcard #{idx + 1}
                          </span>
                          <span className="h-10 w-8 border-2 border-dotted border-[#5E7358] bg-[#EADCCB]" />
                        </div>
                        <p className="font-hand text-2xl leading-relaxed text-[#3B2618]">
                          {photo.caption || "Wish you were here forever."}
                        </p>
                        <p className="text-xs font-semibold text-[#5E7358]">Tap to see photo front</p>
                      </div>
                    ) : (
                      <div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photo.url}
                          alt={photo.caption || "Memory postcard"}
                          className="aspect-[4/3] w-full rounded object-cover"
                        />
                        <div className="mt-3 flex items-center justify-between text-xs font-semibold text-[#3B2618]/75">
                          <span>{photo.caption || `Stop #${idx + 1}`}</span>
                          <span className="text-[#B85A3A]">Flip ↻</span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Journal Letter & Future Destinations */}
      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-20 md:grid-cols-12">
        <div className="rounded-2xl border-2 border-[#3B2618]/20 bg-[#FCF7EE] p-8 md:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#B85A3A]">
            Journal Entry
          </p>
          <p className="mt-4 font-serif text-xl leading-[1.85] text-[#3B2618]/85">
            {message}
          </p>
          <p className="mt-6 font-hand text-3xl text-[#5E7358]">— {sender}</p>
        </div>

        <div className="rounded-2xl border-2 border-dashed border-[#5E7358] bg-[#EEF0E8] p-8 md:col-span-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#5E7358]">
            Next Destinations
          </p>
          <ul className="mt-5 space-y-3 text-sm font-medium text-[#3B2618]">
            {FUTURE_PLACES.map((place) => (
              <li key={place} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#B85A3A]" />
                {place}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-dashed border-[#3B2618]/20 py-10 text-center font-hand text-2xl text-[#3B2618]/75">
        Safe travels together, {recipient}. — {sender}
      </footer>
    </div>
  );
}
