"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpDown,
  ImagePlus,
  Monitor,
  Music,
  Palette,
  Redo2,
  RotateCcw,
  Save,
  Smartphone,
  Sparkles,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";
import type { TemplateDefinition } from "@/templates/types";
import type { PhotoItemInput, WishPersonalizationInput } from "@/lib/validation";
import { MUSIC_TRACKS, SITE_CONFIG, TIER_SPECS } from "@/config/site";
import { formatMoney } from "@/lib/pricing";
import { ALLOWED_IMAGE_MIMES, MAX_IMAGE_BYTES } from "@/lib/photo-slots";
import { TemplateWebsiteRenderer } from "@/templates/registry";
import { SubdomainPicker } from "@/components/SubdomainPicker";
import { AlchiAIAssistant } from "@/components/AlchiAIAssistant";
import { VoiceRecorder } from "@/components/VoiceRecorder";

type TabId = "text" | "photos" | "colors" | "music";

const ACCENT_SWATCHES = ["#F5A8C5", "#B8A4F4", "#E7BC72", "#7EB6F0", "#88C9A1", "#E87AA4"];

function createInitialState(template: TemplateDefinition): WishPersonalizationInput {
  return {
    templateSlug: template.slug,
    templateVersion: template.version,
    title: `${template.name} for ${template.defaultContent.recipientName}`,
    recipientName: template.defaultContent.recipientName,
    senderName: template.defaultContent.senderName,
    headline: template.defaultContent.headline,
    message: template.defaultContent.message,
    finalReveal: template.defaultContent.finalReveal,
    specialDate: template.defaultContent.specialDate ?? "",
    ageOrYear: template.defaultContent.ageOrYear ?? "",
    accentColor: template.palette.primary,
    musicTrackId: template.musicDefault,
    reasons: template.defaultContent.reasons ?? [],
    photos: [],
  };
}

export function PersonalizationEditor({ template }: { template: TemplateDefinition }) {
  const router = useRouter();
  const [history, setHistory] = useState<WishPersonalizationInput[]>([createInitialState(template)]);
  const [cursor, setCursor] = useState(0);
  const [tab, setTab] = useState<TabId>("text");
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [wishId, setWishId] = useState<string | undefined>(undefined);
  const [subdomain, setSubdomain] = useState(
    `for-${template.defaultContent.recipientName.toLowerCase().replace(/[^a-z0-9]/g, "")}`
  );

  const state = history[cursor];
  const tier = TIER_SPECS[template.tier];

  function updateState(patch: Partial<WishPersonalizationInput>) {
    const next: WishPersonalizationInput = { ...state, ...patch };
    const trimmed = history.slice(0, cursor + 1);
    setHistory([...trimmed, next].slice(-25));
    setCursor((c) => Math.min(c + 1, 24));
    setSaveStatus("idle");
  }

  function handleUndo() {
    if (cursor > 0) setCursor((c) => c - 1);
  }

  function handleRedo() {
    if (cursor < history.length - 1) setCursor((c) => c + 1);
  }

  function handleReset() {
    const fresh = createInitialState(template);
    setHistory([fresh]);
    setCursor(0);
    setSaveStatus("idle");
    setUploadError(null);
  }

  async function handleFileSelect(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploadError(null);

    const remaining = template.maxPhotos - state.photos.length;
    if (remaining <= 0) {
      setUploadError(`This ${tier.name} template supports up to ${template.maxPhotos} photos.`);
      return;
    }

    const toProcess = Array.from(files).slice(0, remaining);
    const additions: PhotoItemInput[] = [];

    for (let i = 0; i < toProcess.length; i++) {
      const file = toProcess[i];
      if (!ALLOWED_IMAGE_MIMES.has(file.type)) {
        setUploadError("Only JPEG, PNG, and WebP images are supported.");
        continue;
      }
      if (file.size > MAX_IMAGE_BYTES) {
        setUploadError("Each image must be 5 MB or smaller.");
        continue;
      }

      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error("Failed to read file."));
        reader.readAsDataURL(file);
      });

      const slotIndex = state.photos.length + additions.length;
      const slot = template.photoSlots[slotIndex];
      additions.push({
        slotId: slot?.id ?? `slot-${slotIndex + 1}`,
        url: dataUrl,
        caption: slot?.defaultCaption ?? `Memory ${slotIndex + 1}`,
        isSample: false,
      });
    }

    if (additions.length > 0) {
      updateState({ photos: [...state.photos, ...additions] });
    }
  }

  function removePhoto(index: number) {
    updateState({ photos: state.photos.filter((_, i) => i !== index) });
  }

  function movePhotoUp(index: number) {
    if (index === 0) return;
    const copy = [...state.photos];
    [copy[index - 1], copy[index]] = [copy[index], copy[index - 1]];
    updateState({ photos: copy });
  }

  async function saveDraft(): Promise<string | null> {
    setSaveStatus("saving");
    try {
      const res = await fetch("/api/wishes/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          wishId,
          templateSlug: template.slug,
          title: state.title,
          personalization: state,
        }),
      });
      if (res.status === 401) {
        if (typeof window !== "undefined") {
          window.localStorage.setItem(`${SITE_CONFIG.storagePrefix}_draft_${template.slug}`, JSON.stringify(state));
        }
        setSaveStatus("saved");
        return null;
      }
      if (!res.ok) {
        setSaveStatus("error");
        return null;
      }
      const data = (await res.json()) as { wishId: string };
      setWishId(data.wishId);
      setSaveStatus("saved");
      return data.wishId;
    } catch {
      setSaveStatus("error");
      return null;
    }
  }

  async function handleProceedToCheckout() {
    const savedId = await saveDraft();
    if (!savedId) {
      router.push(`/login?next=${encodeURIComponent(`/editor/${template.slug}`)}`);
      return;
    }
    router.push(`/checkout?wishId=${encodeURIComponent(savedId)}`);
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col bg-[#FFF9F5]">
      {/* Editor Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#392653]/12 bg-white px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href={`/templates/${template.slug}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#392653]/15 text-[#392653] hover:bg-[#392653]/5"
            aria-label="Back to template"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="font-serif text-base font-bold text-[#252035] sm:text-lg">
              {template.name}
            </h1>
            <p className="text-[11px] text-[#252035]/60">
              {saveStatus === "saving"
                ? "Saving draft..."
                : saveStatus === "saved"
                  ? "Draft saved"
                  : saveStatus === "error"
                    ? "Save failed — try again"
                    : `${tier.name} · Up to ${template.maxPhotos} photos`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={cursor === 0}
            aria-label="Undo"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#392653]/15 text-[#392653] disabled:opacity-35"
          >
            <Undo2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={cursor >= history.length - 1}
            aria-label="Redo"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#392653]/15 text-[#392653] disabled:opacity-35"
          >
            <Redo2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset to default"
            className="hidden h-8 items-center gap-1 rounded-full border border-[#392653]/15 px-3 text-xs font-medium text-[#392653] sm:inline-flex"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={() => setViewport((v) => (v === "desktop" ? "mobile" : "desktop"))}
            aria-label="Toggle preview viewport"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-[#392653]/15 text-[#392653] sm:flex"
          >
            {viewport === "desktop" ? <Smartphone className="h-4 w-4" /> : <Monitor className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={saveDraft}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#392653]/20 bg-white px-4 text-xs font-semibold text-[#392653] hover:bg-[#392653]/5"
          >
            <Save className="h-3.5 w-3.5" /> Save
          </button>
          <button
            type="button"
            onClick={handleProceedToCheckout}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#392653] px-5 text-xs font-semibold text-white shadow hover:bg-[#4e3472]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E7BC72]" /> Publish
          </button>
        </div>
      </div>

      {/* Main Editor Grid */}
      <div className="grid flex-1 lg:grid-cols-12">
        {/* Left Controls */}
        <aside className="order-2 border-t border-[#392653]/12 bg-white p-4 lg:order-1 lg:col-span-4 lg:border-r lg:border-t-0 xl:col-span-3">
          <div className="grid grid-cols-4 gap-1 rounded-2xl bg-[#FFF9F5] p-1">
            {[
              { id: "text", label: "Text", icon: Type },
              { id: "photos", label: "Photos", icon: ImagePlus },
              { id: "colors", label: "Colors", icon: Palette },
              { id: "music", label: "Music", icon: Music },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as TabId)}
                className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition ${
                  tab === item.id
                    ? "bg-[#392653] text-white"
                    : "text-[#252035]/70 hover:bg-[#392653]/5"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-5 space-y-4">
            {tab === "text" && (
              <>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#392653]">Recipient Name</span>
                  <input
                    type="text"
                    maxLength={60}
                    value={state.recipientName}
                    onChange={(e) => updateState({ recipientName: e.target.value })}
                    className="w-full rounded-xl border border-[#392653]/15 bg-[#FFF9F5] px-3 py-2 text-sm focus:border-[#392653] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#392653]">Your Name (Sender)</span>
                  <input
                    type="text"
                    maxLength={60}
                    value={state.senderName}
                    onChange={(e) => updateState({ senderName: e.target.value })}
                    className="w-full rounded-xl border border-[#392653]/15 bg-[#FFF9F5] px-3 py-2 text-sm focus:border-[#392653] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#392653]">Headline</span>
                  <input
                    type="text"
                    maxLength={100}
                    value={state.headline}
                    onChange={(e) => updateState({ headline: e.target.value })}
                    className="w-full rounded-xl border border-[#392653]/15 bg-[#FFF9F5] px-3 py-2 text-sm focus:border-[#392653] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="flex justify-between text-xs font-semibold text-[#392653]">
                    <span>Personal Message</span>
                    <span className="font-normal text-[#252035]/50">
                      {state.message.length}/1200
                    </span>
                  </span>
                  <textarea
                    rows={4}
                    maxLength={1200}
                    value={state.message}
                    onChange={(e) => updateState({ message: e.target.value })}
                    className="w-full rounded-xl border border-[#392653]/15 bg-[#FFF9F5] px-3 py-2 text-sm focus:border-[#392653] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-semibold text-[#392653]">Final Reveal Line</span>
                  <input
                    type="text"
                    maxLength={300}
                    value={state.finalReveal}
                    onChange={(e) => updateState({ finalReveal: e.target.value })}
                    className="w-full rounded-xl border border-[#392653]/15 bg-[#FFF9F5] px-3 py-2 text-sm focus:border-[#392653] focus:outline-none"
                  />
                </label>
                <div className="pt-2">
                  <AlchiAIAssistant
                    recipientName={state.recipientName}
                    senderName={state.senderName}
                    occasion={template.categoryName}
                    currentMessage={state.message}
                    onInsert={(text) => updateState({ message: text })}
                  />
                </div>
              </>
            )}

            {tab === "photos" && (
              <div className="space-y-4">
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#392653]/25 bg-[#FFF9F5] px-4 py-6 text-center transition hover:border-[#392653]">
                  <ImagePlus className="h-7 w-7 text-[#392653]" />
                  <span className="mt-2 text-xs font-semibold text-[#392653]">
                    Click to upload photos
                  </span>
                  <span className="mt-1 text-[11px] text-[#252035]/60">
                    JPEG, PNG, or WebP · Max 5 MB each ({state.photos.length}/{template.maxPhotos})
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFileSelect(e.target.files)}
                  />
                </label>

                {uploadError && (
                  <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
                    {uploadError}
                  </p>
                )}

                <div className="space-y-2">
                  {state.photos.map((photo, idx) => (
                    <div
                      key={`${photo.slotId}-${idx}`}
                      className="flex items-center gap-2 rounded-xl border border-[#392653]/12 bg-[#FFF9F5] p-2"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.url}
                        alt={photo.caption ?? `Uploaded photo ${idx + 1}`}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-semibold text-[#252035]">
                          Slot {idx + 1}
                        </p>
                        <input
                          type="text"
                          value={photo.caption ?? ""}
                          onChange={(e) => {
                            const updated = [...state.photos];
                            updated[idx] = { ...photo, caption: e.target.value };
                            updateState({ photos: updated });
                          }}
                          placeholder="Optional caption"
                          className="mt-0.5 w-full bg-transparent text-[11px] text-[#252035]/70 focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => movePhotoUp(idx)}
                        aria-label="Move photo up"
                        className="rounded-lg p-1 text-[#392653]/70 hover:bg-[#392653]/10"
                      >
                        <ArrowUpDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removePhoto(idx)}
                        aria-label="Remove photo"
                        className="rounded-lg p-1 text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "colors" && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#392653]">Accent Color Palette</p>
                <div className="flex flex-wrap gap-2.5">
                  {ACCENT_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Set accent color ${hex}`}
                      onClick={() => updateState({ accentColor: hex })}
                      className={`h-9 w-9 rounded-full border-2 transition ${
                        state.accentColor === hex
                          ? "scale-110 border-[#392653]"
                          : "border-white shadow"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <p className="text-[11px] text-[#252035]/60">
                  Changes update the 3D centerpiece, particles, and glow accents in real time.
                </p>
              </div>
            )}

            {tab === "music" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  {MUSIC_TRACKS.map((track) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => updateState({ musicTrackId: track.id })}
                      className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                        state.musicTrackId === track.id
                          ? "border-[#392653] bg-[#392653] text-white"
                          : "border-[#392653]/12 bg-[#FFF9F5] text-[#252035] hover:border-[#392653]/30"
                      }`}
                    >
                      <span>
                        <strong className="block font-semibold">{track.title}</strong>
                        <span className="opacity-75">{track.mood}</span>
                      </span>
                      <span className="opacity-70">{track.duration}</span>
                    </button>
                  ))}
                </div>
                <VoiceRecorder />
              </div>
            )}
          </div>
        </aside>

        {/* Center Full Scrollable Website Live Preview */}
        <section className="order-1 flex flex-col items-center bg-[#f6eef7]/60 p-4 sm:p-6 lg:order-2 lg:col-span-8 xl:col-span-6">
          <div
            className={`h-[680px] overflow-y-auto rounded-3xl border border-[#171126]/12 bg-white shadow-2xl ${
              viewport === "mobile" ? "w-full max-w-[390px]" : "w-full"
            }`}
          >
            <TemplateWebsiteRenderer slug={template.slug} personalization={state} mode="preview" />
          </div>
        </section>

        {/* Right Summary & Subdomain Panel */}
        <aside className="order-3 hidden space-y-5 border-l border-[#392653]/12 bg-white p-5 xl:col-span-3 xl:block">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#171126]">Ready to publish?</h2>
            <p className="mt-1 text-xs leading-relaxed text-[#171126]/70">
              Preview your complete website live. Choose your custom subdomain address below before checkout.
            </p>
          </div>
          <SubdomainPicker value={subdomain} onChange={setSubdomain} />
          <div className="mt-5 rounded-2xl border border-[#392653]/12 bg-[#FFF9F5] p-4">
            <p className="text-xs text-[#252035]/60">{tier.name} Tier Price</p>
            <p className="mt-1 text-2xl font-bold text-[#392653]">
              {formatMoney(tier.prices.IN.amountMinor, "INR")}
            </p>
            <p className="text-[11px] text-[#252035]/60">
              India · {formatMoney(tier.prices.INTL.amountMinor, "USD")} International
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-[#252035]/65">
              {SITE_CONFIG.hostingPolicy.disclosure}
            </p>
          </div>
          <div className="mt-5 space-y-2 text-xs text-[#252035]/75">
            <p>
              <strong>Scenes:</strong> {template.sceneCount} interactive steps
            </p>
            <p>
              <strong>Photos added:</strong> {state.photos.length} / {template.maxPhotos}
            </p>
            <p>
              <strong>Recipient:</strong> {state.recipientName || "—"}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
