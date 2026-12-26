export interface SouvenirOptions {
  title: string;
  subtitle: string;
  recipientName: string;
  senderName: string;
  badgeText: string;
  message: string;
  bgStart: string;
  bgEnd: string;
  accent: string;
  textColor?: string;
  filename: string;
}

/**
 * Pure browser-side Canvas PNG keepsake generator.
 * Zero paid APIs, keeps downloaded souvenirs usable even after hosting expires.
 */
export function downloadSouvenirPng(opts: SouvenirOptions): void {
  if (typeof document === "undefined") return;
  const width = 1200;
  const height = 760;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const textColor = opts.textColor ?? "#FFF9F5";

  // Gradient backdrop
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, opts.bgStart);
  grad.addColorStop(1, opts.bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Decorative border frame
  ctx.strokeStyle = opts.accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(36, 36, width - 72, height - 72);
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, width - 104, height - 104);

  // Badge pill
  ctx.fillStyle = opts.accent;
  ctx.fillRect(width / 2 - 190, 108, 380, 44);
  ctx.fillStyle = opts.bgStart;
  ctx.font = "bold 20px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(opts.badgeText.toUpperCase(), width / 2, 137);

  // Title
  ctx.fillStyle = textColor;
  ctx.font = "bold 62px Georgia, serif";
  ctx.fillText(opts.title, width / 2, 248);

  // Subtitle
  ctx.globalAlpha = 0.85;
  ctx.font = "28px system-ui, -apple-system, sans-serif";
  ctx.fillText(opts.subtitle, width / 2, 304);
  ctx.globalAlpha = 1;

  // Recipient name highlight
  ctx.fillStyle = opts.accent;
  ctx.font = "italic bold 54px Georgia, serif";
  ctx.fillText(`Awarded to ${opts.recipientName}`, width / 2, 412);

  // Wrapped message
  ctx.fillStyle = textColor;
  ctx.font = "26px system-ui, -apple-system, sans-serif";
  const words = opts.message.split(/\s+/);
  let line = "";
  let y = 492;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > width - 220) {
      ctx.fillText(line, width / 2, y);
      line = word;
      y += 38;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, width / 2, y);

  // Sender signature footer
  ctx.fillStyle = opts.accent;
  ctx.font = "italic 30px Georgia, serif";
  ctx.fillText(`With love, ${opts.senderName}`, width / 2, height - 110);

  ctx.globalAlpha = 0.55;
  ctx.fillStyle = textColor;
  ctx.font = "16px system-ui, -apple-system, sans-serif";
  ctx.fillText("Created with WishAlchemy · Keepsake Edition", width / 2, height - 68);
  ctx.globalAlpha = 1;

  const link = document.createElement("a");
  link.download = opts.filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
