"use client";

import { useState } from "react";
import { Check, Sparkles, Wand2 } from "lucide-react";
import { AlchiMascot } from "@/components/AlchiMascot";
import type { AlchiRequest, AlchiResponse } from "@/lib/alchi-ai";

interface AlchiAIAssistantProps {
  recipientName: string;
  senderName: string;
  occasion: string;
  currentMessage: string;
  onInsert: (text: string) => void;
}

export function AlchiAIAssistant({
  recipientName,
  senderName,
  occasion,
  currentMessage,
  onInsert,
}: AlchiAIAssistantProps) {
  const [keywords, setKeywords] = useState("");
  const [tone, setTone] = useState<AlchiRequest["tone"]>("heartfelt");
  const [length, setLength] = useState<AlchiRequest["length"]>("medium");
  const [language, setLanguage] = useState<AlchiRequest["language"]>("english");
  const [emojis, setEmojis] = useState<AlchiRequest["emojis"]>("minimal");
  const [preview, setPreview] = useState<string>("");
  const [disclaimer, setDisclaimer] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function run(action: AlchiRequest["action"] = "generate") {
    setLoading(true);
    try {
      const res = await fetch("/api/alchi-ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientName: recipientName || "Friend",
          senderName,
          occasion,
          keywords,
          tone,
          length,
          language,
          emojis,
          existingText: preview || currentMessage,
          action,
        }),
      });
      const data = (await res.json()) as AlchiResponse;
      if (res.ok && data.text) {
        setPreview(data.text);
        setDisclaimer(data.disclaimer);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3 rounded-2xl border-2 border-[#26232B] bg-[#FFF5F8] p-3.5 shadow-[3px_3px_0_#26232B]">
      <div className="flex items-center gap-2">
        <AlchiMascot mood="thinking" size={40} />
        <div>
          <p className="font-display text-sm font-bold text-[#26232B]">Alchi AI Helper</p>
          <p className="text-[10px] font-medium text-[#26232B]/70">
            Keyword-based suggestions (never overwrites automatically)
          </p>
        </div>
      </div>

      <input
        type="text"
        value={keywords}
        onChange={(e) => setKeywords(e.target.value)}
        placeholder="Keywords: smile, road trip, kindness..."
        className="w-full rounded-xl border-2 border-[#26232B]/20 bg-white px-3 py-2 text-xs focus:border-[#26232B] focus:outline-none"
      />

      <div className="grid grid-cols-2 gap-2">
        <select
          aria-label="Tone"
          value={tone}
          onChange={(e) => setTone(e.target.value as AlchiRequest["tone"])}
          className="rounded-xl border border-[#26232B]/25 bg-white px-2 py-1.5 text-[11px] font-semibold"
        >
          <option value="heartfelt">Heartfelt</option>
          <option value="romantic">Romantic</option>
          <option value="cute">Cute</option>
          <option value="funny">Funny</option>
          <option value="emotional">Emotional</option>
          <option value="poetic">Poetic</option>
          <option value="apologetic">Apologetic</option>
          <option value="appreciative">Appreciative</option>
          <option value="friendly">Friendly</option>
        </select>

        <select
          aria-label="Language"
          value={language}
          onChange={(e) => setLanguage(e.target.value as AlchiRequest["language"])}
          className="rounded-xl border border-[#26232B]/25 bg-white px-2 py-1.5 text-[11px] font-semibold"
        >
          <option value="english">English</option>
          <option value="hinglish">Hinglish</option>
          <option value="hindi">Hindi</option>
          <option value="gujarati">Gujarati</option>
        </select>

        <select
          aria-label="Length"
          value={length}
          onChange={(e) => setLength(e.target.value as AlchiRequest["length"])}
          className="rounded-xl border border-[#26232B]/25 bg-white px-2 py-1.5 text-[11px] font-semibold"
        >
          <option value="one-sentence">1 sentence</option>
          <option value="short">Short</option>
          <option value="medium">Medium</option>
          <option value="long">Long</option>
          <option value="letter">Letter</option>
        </select>

        <select
          aria-label="Emoji preference"
          value={emojis}
          onChange={(e) => setEmojis(e.target.value as AlchiRequest["emojis"])}
          className="rounded-xl border border-[#26232B]/25 bg-white px-2 py-1.5 text-[11px] font-semibold"
        >
          <option value="none">No emojis</option>
          <option value="minimal">Minimal</option>
          <option value="expressive">Expressive</option>
        </select>
      </div>

      <button
        type="button"
        onClick={() => run("generate")}
        disabled={loading}
        className="comic-btn inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#FFE58A] py-2 text-xs font-bold text-[#26232B]"
      >
        <Wand2 className="h-3.5 w-3.5" />
        {loading ? "Mixing words..." : "Suggest Message"}
      </button>

      {preview && (
        <div className="space-y-2 rounded-xl border border-[#26232B]/20 bg-white p-2.5">
          <textarea
            rows={4}
            value={preview}
            onChange={(e) => setPreview(e.target.value)}
            className="w-full resize-none bg-transparent text-xs leading-relaxed text-[#26232B] focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => run("shorter")}
              className="rounded-full border border-[#26232B]/25 px-2.5 py-0.5 text-[10px] font-bold hover:bg-[#FFFAF0]"
            >
              Shorter
            </button>
            <button
              type="button"
              onClick={() => run("generate")}
              className="rounded-full border border-[#26232B]/25 px-2.5 py-0.5 text-[10px] font-bold hover:bg-[#FFFAF0]"
            >
              <Sparkles className="mr-0.5 inline h-2.5 w-2.5" /> Regenerate
            </button>
            <button
              type="button"
              onClick={() => onInsert(preview)}
              className="ml-auto inline-flex items-center gap-1 rounded-full bg-[#B8F3D4] px-3 py-0.5 text-[10px] font-bold text-[#26232B] ring-1 ring-[#26232B]"
            >
              <Check className="h-3 w-3" /> Insert
            </button>
          </div>
          {disclaimer && <p className="text-[10px] text-[#26232B]/55">{disclaimer}</p>}
        </div>
      )}
    </div>
  );
}
