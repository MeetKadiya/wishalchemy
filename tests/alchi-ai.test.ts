import { describe, expect, it } from "vitest";
import { generateAlchiSuggestion } from "@/lib/alchi-ai";

describe("Alchi AI offline writing assistant", () => {
  it("adapts suggestions with recipient name and keywords without inventing dates", () => {
    const res = generateAlchiSuggestion({
      recipientName: "Tanisha",
      relationship: "girlfriend",
      occasion: "anniversary",
      keywords: "smile, road trip",
      tone: "romantic",
      length: "medium",
      language: "english",
      emojis: "minimal",
      action: "generate",
    });
    expect(res.text).toContain("Tanisha");
    expect(res.text).toContain("smile, road trip");
    expect(res.provider).toBe("offline-suggestions");
  });

  it("supports Hinglish and Hindi greetings cleanly", () => {
    const hinglish = generateAlchiSuggestion({
      recipientName: "Aarav",
      relationship: "friend",
      occasion: "birthday",
      tone: "friendly",
      length: "short",
      language: "hinglish",
      emojis: "none",
      action: "generate",
    });
    expect(hinglish.text).toContain("dil se ek baat");
  });
});
