import type { PhotoItemInput } from "@/lib/validation";
import type { TemplatePhotoSlot } from "@/templates/types";

export const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateImageMagicBytes(buffer: Uint8Array): {
  valid: boolean;
  detectedMime?: "image/jpeg" | "image/png" | "image/webp";
} {
  if (buffer.length < 12) return { valid: false };
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, detectedMime: "image/jpeg" };
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return { valid: true, detectedMime: "image/png" };
  }
  // WEBP: RIFF....WEBP
  if (
    buffer[0] === 0x52 &&
    buffer[1] === 0x49 &&
    buffer[2] === 0x46 &&
    buffer[3] === 0x46 &&
    buffer[8] === 0x57 &&
    buffer[9] === 0x45 &&
    buffer[10] === 0x42 &&
    buffer[11] === 0x50
  ) {
    return { valid: true, detectedMime: "image/webp" };
  }
  return { valid: false };
}

export function assignPhotosToSlots(
  uploaded: PhotoItemInput[],
  slots: TemplatePhotoSlot[]
): Array<{ slot: TemplatePhotoSlot; photo: PhotoItemInput | null }> {
  const bySlot = new Map<string, PhotoItemInput>();
  const unassigned: PhotoItemInput[] = [];

  for (const photo of uploaded) {
    if (slots.some((s) => s.id === photo.slotId) && !bySlot.has(photo.slotId)) {
      bySlot.set(photo.slotId, photo);
    } else {
      unassigned.push(photo);
    }
  }

  let cursor = 0;
  return slots.map((slot) => {
    const direct = bySlot.get(slot.id);
    if (direct) return { slot, photo: direct };
    const next = unassigned[cursor] ?? null;
    if (next) cursor += 1;
    return { slot, photo: next };
  });
}

export function hasRequiredPhotos(
  photos: PhotoItemInput[],
  slots: TemplatePhotoSlot[]
): { ok: boolean; missingLabels: string[] } {
  const assigned = assignPhotosToSlots(photos.filter((p) => !p.isSample), slots);
  const missingLabels = assigned
    .filter((entry) => entry.slot.required && !entry.photo)
    .map((entry) => entry.slot.label);
  return { ok: missingLabels.length === 0, missingLabels };
}
