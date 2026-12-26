import { describe, expect, it } from "vitest";
import {
  buildPublicWebsiteUrl,
  suggestSubdomainAlternatives,
  validateSubdomain,
} from "@/lib/subdomain";

describe("subdomain validation & routing", () => {
  it("accepts valid lowercase alphanumeric and hyphen labels", () => {
    expect(validateSubdomain("happybirthdaytanisha")).toEqual({
      normalized: "happybirthdaytanisha",
      valid: true,
    });
    expect(validateSubdomain("Meet-And-Tanisha")).toEqual({
      normalized: "meet-and-tanisha",
      valid: true,
    });
  });

  it("rejects reserved, short, invalid, and hyphen-edge labels", () => {
    expect(validateSubdomain("admin").valid).toBe(false);
    expect(validateSubdomain("www").valid).toBe(false);
    expect(validateSubdomain("checkout").valid).toBe(false);
    expect(validateSubdomain("ab").valid).toBe(false);
    expect(validateSubdomain("-bad").valid).toBe(false);
    expect(validateSubdomain("bad-").valid).toBe(false);
    expect(validateSubdomain("a--b").valid).toBe(false);
    expect(validateSubdomain("bad_name!").valid).toBe(false);
  });

  it("generates valid alternative suggestions and path fallback URLs", () => {
    const suggestions = suggestSubdomainAlternatives("tanisha");
    expect(suggestions.length).toBeGreaterThanOrEqual(2);
    expect(suggestions.every((s) => validateSubdomain(s).valid)).toBe(true);
    expect(buildPublicWebsiteUrl("happybirthdaytanisha")).toContain("/w/happybirthdaytanisha");
  });
});
