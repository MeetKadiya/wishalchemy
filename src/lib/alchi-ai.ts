import { z } from "zod";

export const alchiRequestSchema = z.object({
  recipientName: z.string().trim().min(1).max(60),
  senderName: z.string().trim().max(60).optional(),
  relationship: z.string().trim().max(40).default("someone special"),
  occasion: z.string().trim().max(40).default("celebration"),
  keywords: z.string().trim().max(240).optional(),
  tone: z
    .enum([
      "romantic",
      "emotional",
      "cute",
      "funny",
      "heartfelt",
      "poetic",
      "motivational",
      "appreciative",
      "apologetic",
      "friendly",
      "casual",
    ])
    .default("heartfelt"),
  length: z.enum(["one-sentence", "short", "medium", "long", "letter"]).default("medium"),
  language: z.enum(["english", "hindi", "hinglish", "gujarati"]).default("english"),
  emojis: z.enum(["none", "minimal", "expressive"]).default("minimal"),
  existingText: z.string().trim().max(1200).optional(),
  action: z.enum(["generate", "shorter", "warmer", "simpler"]).default("generate"),
});

export type AlchiRequest = z.infer<typeof alchiRequestSchema>;

export interface AlchiResponse {
  text: string;
  provider: "offline-suggestions";
  disclaimer: string;
}

const OPENERS: Record<AlchiRequest["tone"], string> = {
  romantic: "Every quiet moment with you feels like my favorite song.",
  emotional: "I do not always say it out loud, but you mean more to me than words easily hold.",
  cute: "Just a tiny reminder that you are officially my favorite human.",
  funny: "I was going to write something super serious, then remembered how hilarious we are together.",
  heartfelt: "I wanted to pause and tell you how deeply grateful I am to have you in my life.",
  poetic: "Like warm light finding its way into an ordinary room, you make everything gentler.",
  motivational: "You have already proven how strong and capable you are — keep stepping forward proudly.",
  appreciative: "Thank you for the kindness, patience, and warmth you bring without even trying.",
  apologetic: "I am genuinely sorry for hurting you, and I never want my mistakes to overshadow how much I care.",
  friendly: "Life is genuinely ten times brighter and funnier with you on my team.",
  casual: "Hope today feels calm, happy, and full of all your favorite things.",
};

const LANGUAGE_WRAP: Record<AlchiRequest["language"], (name: string, body: string) => string> = {
  english: (name, body) => `Dear ${name}, ${body}`,
  hinglish: (name, body) => `Hey ${name}, dil se ek baat kehni thi — ${body}`,
  hindi: (name, body) => `प्रिय ${name}, ${body}`,
  gujarati: (name, body) => `પ્રિય ${name}, ${body}`,
};

function applyEmojis(text: string, pref: AlchiRequest["emojis"], tone: AlchiRequest["tone"]): string {
  if (pref === "none") return text;
  const tag =
    tone === "romantic" || tone === "heartfelt"
      ? "💕"
      : tone === "funny" || tone === "cute"
        ? "😄✨"
        : tone === "apologetic"
          ? "🤍"
          : "✨";
  return pref === "expressive" ? `${text} ${tag}${tag}` : `${text} ${tag}`;
}

/**
 * Deterministic, keyword-aware offline message suggestion engine.
 * Never fabricates dates, locations, or personal history.
 */
export function generateAlchiSuggestion(raw: AlchiRequest): AlchiResponse {
  const input = alchiRequestSchema.parse(raw);
  const name = input.recipientName;
  const kwList = (input.keywords ?? "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean)
    .slice(0, 5);

  if (input.action === "shorter" && input.existingText) {
    const firstSentence = input.existingText.split(/(?<=[.!?])\s+/)[0] ?? input.existingText;
    return {
      text: firstSentence.slice(0, 180),
      provider: "offline-suggestions",
      disclaimer: "Offline message suggestion — review and personalize freely.",
    };
  }

  if (input.action === "simpler" && input.existingText) {
    return {
      text: input.existingText.replace(/\s+/g, " ").trim(),
      provider: "offline-suggestions",
      disclaimer: "Offline message suggestion — review and personalize freely.",
    };
  }

  const opener = OPENERS[input.tone];
  const kwSentence =
    kwList.length > 0
      ? `Thinking about ${kwList.join(", ")} always makes me appreciate you even more.`
      : `You make every ${input.occasion.toLowerCase()} feel warmer just by being yourself.`;

  const closer =
    input.tone === "apologetic"
      ? "Take all the time you need — your feelings always matter to me."
      : `Wishing you endless warmth, calm mornings, and reasons to smile.`;

  let core = opener;
  if (input.length === "short") core = `${opener} ${kwSentence}`;
  if (input.length === "medium") core = `${opener} ${kwSentence} ${closer}`;
  if (input.length === "long" || input.length === "letter") {
    core = `${opener}\n\n${kwSentence}\n\n${closer}${
      input.senderName ? `\n\nAlways with warmth,\n${input.senderName}` : ""
    }`;
  }

  const localized = LANGUAGE_WRAP[input.language](name, core);
  return {
    text: applyEmojis(localized, input.emojis, input.tone),
    provider: "offline-suggestions",
    disclaimer:
      "Generated with offline curated suggestions (no paid AI API configured). Edit freely before publishing.",
  };
}
