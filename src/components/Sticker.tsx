import type { ReactNode } from "react";

export type StickerKind = "heart" | "star" | "envelope" | "gift" | "sparkle" | "rainbow";

export function Sticker({
  kind,
  size = 44,
  rotate = 0,
  className = "",
}: {
  kind: StickerKind;
  size?: number;
  rotate?: number;
  className?: string;
}) {
  const style = { transform: `rotate(${rotate}deg)` };
  return (
    <span
      style={style}
      className={`inline-flex items-center justify-center rounded-2xl bg-white p-1.5 shadow-[3px_3px_0_#26232B] ring-2 ring-[#26232B] ${className}`}
      aria-hidden="true"
    >
      <svg width={size - 12} height={size - 12} viewBox="0 0 36 36" fill="none">
        {kind === "heart" && (
          <path d="M18 30S5 22.2 5 13.5C5 9 8.5 6 12.6 6c2.4 0 4.4 1.2 5.4 2.9C19 7.2 21 6 23.4 6 27.5 6 31 9 31 13.5 31 22.2 18 30 18 30Z" fill="#FFB8D1" stroke="#26232B" strokeWidth="2.6" strokeLinejoin="round" />
        )}
        {kind === "star" && (
          <path d="M18 3.5 22.3 12l9.5 1.4-6.9 6.7 1.6 9.4L18 25l-8.5 4.5 1.6-9.4-6.9-6.7 9.5-1.4L18 3.5Z" fill="#FFE58A" stroke="#26232B" strokeWidth="2.5" strokeLinejoin="round" />
        )}
        {kind === "envelope" && (
          <g>
            <rect x="4" y="8" width="28" height="20" rx="4" fill="#ADDFFF" stroke="#26232B" strokeWidth="2.5" />
            <path d="m5 10 13 10 13-10" stroke="#26232B" strokeWidth="2.5" strokeLinejoin="round" />
            <circle cx="18" cy="19" r="3.2" fill="#FF887A" stroke="#26232B" strokeWidth="1.8" />
          </g>
        )}
        {kind === "gift" && (
          <g>
            <rect x="6" y="14" width="24" height="16" rx="3" fill="#C9B8FF" stroke="#26232B" strokeWidth="2.5" />
            <rect x="4" y="9" width="28" height="6" rx="2.5" fill="#FFB8D1" stroke="#26232B" strokeWidth="2.5" />
            <path d="M18 9v21" stroke="#26232B" strokeWidth="2.6" />
          </g>
        )}
        {kind === "sparkle" && (
          <path d="M18 4l3 10 11 4-11 4-3 10-3-10L4 18l11-4 3-10Z" fill="#B8F3D4" stroke="#26232B" strokeWidth="2.4" strokeLinejoin="round" />
        )}
        {kind === "rainbow" && (
          <g strokeWidth="3.2" strokeLinecap="round">
            <path d="M5 26a13 13 0 0 1 26 0" stroke="#FF887A" />
            <path d="M9.5 26a8.5 8.5 0 0 1 17 0" stroke="#FFE58A" />
            <path d="M14 26a4 4 0 0 1 8 0" stroke="#ADDFFF" />
          </g>
        )}
      </svg>
    </span>
  );
}

export function SpeechBubble({
  children,
  color = "#FFFFFF",
  className = "",
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span
      style={{ backgroundColor: color }}
      className={`inline-block rounded-2xl border-2 border-[#26232B] px-3.5 py-1.5 font-hand text-lg font-bold leading-none text-[#26232B] shadow-[3px_3px_0_#26232B] ${className}`}
    >
      {children}
    </span>
  );
}

export function DecorativeUnderline({ color = "#FFB8D1" }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      className="mt-1 h-3.5 w-full"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M4 12c46-9 112-10 212-1"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M6 12c46-9 112-10 208-1"
        stroke="#26232B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
