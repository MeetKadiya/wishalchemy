export interface FittedText {
  lines: string[];
  fontSizePx: number;
  truncated: boolean;
}

export function sanitizeDisplayText(raw: string, maxChars: number): string {
  const cleaned = raw.replace(/\r\n/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
  const chars = Array.from(cleaned);
  if (chars.length <= maxChars) return cleaned;
  return `${chars.slice(0, Math.max(0, maxChars - 1)).join("").trimEnd()}…`;
}

export function fitTextToBox(params: {
  text: string;
  maxCharsPerLine: number;
  maxLines: number;
  baseFontSizePx: number;
  minFontSizePx: number;
}): FittedText {
  const words = params.text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return { lines: [], fontSizePx: params.baseFontSizePx, truncated: false };
  }

  let fontSizePx = params.baseFontSizePx;
  let effectiveChars = params.maxCharsPerLine;

  while (fontSizePx >= params.minFontSizePx) {
    const scale = params.baseFontSizePx / fontSizePx;
    effectiveChars = Math.max(8, Math.floor(params.maxCharsPerLine * scale));
    const lines = wrapWords(words, effectiveChars);
    if (lines.length <= params.maxLines) {
      return { lines, fontSizePx: Math.round(fontSizePx), truncated: false };
    }
    fontSizePx -= 2;
  }

  const finalLines = wrapWords(words, effectiveChars);
  const clamped = finalLines.slice(0, params.maxLines);
  const truncated = finalLines.length > params.maxLines;
  if (truncated && clamped.length > 0) {
    const last = clamped[clamped.length - 1];
    clamped[clamped.length - 1] = `${last.slice(0, Math.max(0, effectiveChars - 1)).trimEnd()}…`;
  }

  return { lines: clamped, fontSizePx: params.minFontSizePx, truncated };
}

function wrapWords(words: string[], maxChars: number): string[] {
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
      continue;
    }
    if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}
