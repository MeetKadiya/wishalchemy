"use client";

import { useState } from "react";
import { Copy, Globe, Loader2 } from "lucide-react";
import { AlchiMascot } from "@/components/AlchiMascot";

interface CheckResponse {
  subdomain: string;
  available: boolean;
  status: "available" | "unavailable" | "invalid";
  reason?: string;
  previewUrl: string | null;
  suggestions: string[];
}

export function SubdomainPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<CheckResponse | null>(null);
  const [copied, setCopied] = useState(false);

  async function checkAvailability(candidate: string) {
    const clean = candidate.trim().toLowerCase();
    if (!clean) return;
    setChecking(true);
    try {
      const res = await fetch(`/api/subdomains/check?name=${encodeURIComponent(clean)}`);
      const data = (await res.json()) as CheckResponse;
      setResult(data);
    } catch {
      setResult({
        subdomain: clean,
        available: false,
        status: "invalid",
        reason: "Unable to check availability right now.",
        previewUrl: null,
        suggestions: [],
      });
    } finally {
      setChecking(false);
    }
  }

  function handleCopy() {
    if (!result?.previewUrl) return;
    void navigator.clipboard.writeText(result.previewUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="comic-surface-sm space-y-3 rounded-2xl bg-[#FFF5F8] p-3.5">
      <div className="flex items-center gap-1.5 font-display text-sm font-bold text-[#26232B]">
        <Globe className="h-4 w-4 text-[#8151D0]" />
        Name your corner of the web!
      </div>

      <div className="flex items-center overflow-hidden rounded-xl border-2 border-[#26232B] bg-white">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
            setResult(null);
          }}
          placeholder="happybirthdaytanisha"
          className="min-w-0 flex-1 px-3 py-2 text-xs font-semibold text-[#26232B] focus:outline-none"
        />
        <span className="shrink-0 border-l-2 border-[#26232B] bg-[#C9B8FF] px-2.5 py-2 text-[11px] font-bold text-[#26232B]">
          .wishalchemy.com
        </span>
      </div>

      <button
        type="button"
        onClick={() => checkAvailability(value)}
        disabled={checking || !value.trim()}
        className="comic-btn inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FFE58A] py-2 text-xs font-bold text-[#26232B] disabled:opacity-50"
      >
        {checking && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        {checking ? "Checking the magic..." : "Check Availability"}
      </button>

      {result && (
        <div
          className={`flex items-start gap-2.5 rounded-xl border-2 border-[#26232B] p-2.5 text-[11px] ${
            result.available ? "bg-[#B8F3D4]" : "bg-[#FFD0AD]"
          }`}
        >
          <AlchiMascot mood={result.available ? "excited" : "confused"} size={36} className="shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-bold text-[#26232B]">
              {result.available
                ? "Yay! This one's yours to claim!"
                : result.reason ?? "Someone already grabbed this one."}
            </p>
            {result.previewUrl && (
              <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg border border-[#26232B]/40 bg-white px-2 py-1 text-[10px] font-semibold">
                <span className="truncate">{result.previewUrl}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy URL"
                  className="shrink-0 text-[#8151D0]"
                >
                  {copied ? "Copied!" : <Copy className="h-3 w-3" />}
                </button>
              </div>
            )}
            {result.suggestions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {result.suggestions.slice(0, 3).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      onChange(s);
                      void checkAvailability(s);
                    }}
                    className="rounded-full border border-[#26232B] bg-white px-2 py-0.5 text-[10px] font-bold hover:bg-[#FFE58A]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
