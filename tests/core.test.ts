import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import { fitTextToBox, sanitizeDisplayText } from "@/lib/text-fit";
import { assignPhotosToSlots, hasRequiredPhotos, validateImageMagicBytes } from "@/lib/photo-slots";
import { TEMPLATE_CATALOG, getTemplateBySlug, searchTemplates } from "@/templates/catalog";
import { verifyHmacSha256 } from "@/lib/security";

describe("template catalog & helpers", () => {
  it("contains 20 unique templates with unique slugs and archetypes", () => {
    expect(TEMPLATE_CATALOG.length).toBe(20);
    expect(new Set(TEMPLATE_CATALOG.map((t) => t.slug)).size).toBe(20);
    expect(new Set(TEMPLATE_CATALOG.map((t) => t.archetype)).size).toBe(20);
  });

  it("filters and sorts templates accurately", () => {
    expect(getTemplateBySlug("magical-birthday-party")?.tier).toBe("STANDARD");
    expect(searchTemplates({ category: "apology" }).length).toBe(3);
    expect(searchTemplates({ query: "diwali" })[0]?.slug).toBe("diwali-festival-of-lights");
  });

  it("fits text into bounded lines and strips control characters", () => {
    const clean = sanitizeDisplayText("Hello\u0000 world", 20);
    expect(clean).toBe("Hello world");
    const fitted = fitTextToBox({
      text: "May your birthday sparkle with laughter, warm memories, and wonderful new adventures.",
      maxCharsPerLine: 22,
      maxLines: 3,
      baseFontSizePx: 24,
      minFontSizePx: 14,
    });
    expect(fitted.lines.length).toBeLessThanOrEqual(3);
    expect(fitted.fontSizePx).toBeGreaterThanOrEqual(14);
  });

  it("validates image magic bytes and assigns photos to template slots", () => {
    const pngHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
    const badHeader = new Uint8Array([0x3c, 0x73, 0x63, 0x72, 0x69, 0x70, 0x74, 0x3e, 0, 0, 0, 0]);
    expect(validateImageMagicBytes(pngHeader)).toEqual({ valid: true, detectedMime: "image/png" });
    expect(validateImageMagicBytes(badHeader).valid).toBe(false);

    const tpl = getTemplateBySlug("magical-birthday-party")!;
    const assigned = assignPhotosToSlots(
      [{ slotId: "unknown", url: "https://example.com/a.png" }],
      tpl.photoSlots
    );
    expect(assigned[0].photo?.url).toBe("https://example.com/a.png");
    expect(hasRequiredPhotos([{ slotId: "slot-1", url: "https://example.com/a.png" }], tpl.photoSlots).ok).toBe(true);
    expect(hasRequiredPhotos([{ slotId: "slot-1", url: "https://example.com/a.png", isSample: true }], tpl.photoSlots).ok).toBe(false);
  });

  it("verifies HMAC-SHA256 signatures in constant time", () => {
    const sig = crypto.createHmac("sha256", "test-secret").update("ord|pay").digest("hex");
    expect(verifyHmacSha256("ord|pay", sig, "test-secret")).toBe(true);
    expect(verifyHmacSha256("ord|pay", "bad-sig", "test-secret")).toBe(false);
  });
});
