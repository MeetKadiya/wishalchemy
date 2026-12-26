import { SITE_CONFIG } from "@/config/site";

interface WishAlchemyLogoProps {
  variant?: "primary" | "horizontal" | "icon";
  tone?: "dark" | "light";
  className?: string;
}

function PotionMark({ tone }: { tone: "dark" | "light" }) {
  const stroke = tone === "light" ? "#FFF9F5" : "#171126";
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-9 w-9 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="wa-potion" x1="12" y1="22" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D5A6FF" />
          <stop offset="55%" stopColor="#8151D0" />
          <stop offset="100%" stopColor="#462078" />
        </linearGradient>
        <linearGradient id="wa-gold" x1="17" y1="6" x2="31" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DE9B" />
          <stop offset="100%" stopColor="#D4AF67" />
        </linearGradient>
      </defs>

      {/* Cork stopper */}
      <rect x="20" y="6" width="8" height="5" rx="2" fill="url(#wa-gold)" />
      {/* Flask neck & collar */}
      <path d="M19 11h10v6.5L36.5 29a9.5 9.5 0 0 1-8.2 14.3h-8.6A9.5 9.5 0 0 1 11.5 29L19 17.5V11Z" fill={tone === "light" ? "rgba(255,249,245,0.14)" : "rgba(129,81,208,0.1)"} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="17" y="10.5" width="14" height="3" rx="1.5" fill="url(#wa-gold)" />

      {/* Glowing purple liquid */}
      <path d="M14.3 29.2c3.2-1.8 6.4 1.6 9.7 0s6.5-1.8 9.7 0a7.6 7.6 0 0 1-5.4 12h-8.6a7.6 7.6 0 0 1-5.4-12Z" fill="url(#wa-potion)" />

      {/* Glowing heart inside potion */}
      <path
        d="M24 37.3s-5.2-3.2-5.2-6.5c0-1.7 1.3-3 2.9-3 1 0 1.8.5 2.3 1.2.5-.7 1.3-1.2 2.3-1.2 1.6 0 2.9 1.3 2.9 3 0 3.3-5.2 6.5-5.2 6.5Z"
        fill="#F5A8C5"
      />

      {/* Golden alchemy stars */}
      <path d="M38 11l1 2.6L41.6 14.6 39 15.6 38 18.2l-1-2.6-2.6-1 2.6-1 1-2.6Z" fill="#D4AF67" />
      <path d="M9.5 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" fill="#D4AF67" />
      <circle cx="35.5" cy="22" r="1.4" fill="#F5DE9B" />
    </svg>
  );
}

export function WishAlchemyLogo({
  variant = "horizontal",
  tone = "dark",
  className = "",
}: WishAlchemyLogoProps) {
  const textColor = tone === "light" ? "text-[#FFF9F5]" : "text-[#171126]";
  const subColor = tone === "light" ? "text-[#D5A6FF]" : "text-[#8151D0]";

  if (variant === "icon") {
    return (
      <span className={`inline-flex items-center ${className}`}>
        <PotionMark tone={tone} />
      </span>
    );
  }

  if (variant === "primary") {
    return (
      <span className={`inline-flex flex-col items-center gap-1 text-center ${className}`}>
        <PotionMark tone={tone} />
        <span className={`font-serif text-xl font-bold tracking-tight ${textColor}`}>
          {SITE_CONFIG.name}
        </span>
        <span className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${subColor}`}>
          {SITE_CONFIG.tagline}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <PotionMark tone={tone} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif text-lg font-bold tracking-tight ${textColor}`}>
          {SITE_CONFIG.name}
        </span>
        <span className={`mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] ${subColor}`}>
          Create Magic
        </span>
      </span>
    </span>
  );
}
