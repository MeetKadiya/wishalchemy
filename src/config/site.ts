export const SITE_CONFIG = {
  name: "WishAlchemy",
  tagline: "Transform feelings into magic.",
  slogan: "Don't just wish. Create magic.",
  domain: "wishalchemy.pages.dev",
  description:
    "Turn your photos, memories and heartfelt messages into magical, interactive 3D experiences for the people who matter most.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://wishalchemy.pages.dev",
  emailFrom: "WishAlchemy <no-reply@wishalchemy.pages.dev>",
  storagePrefix: "wishalchemy",
  hero: {
    headline: "Some feelings deserve more than a text message.",
    description:
      "Turn your photos, memories and heartfelt messages into magical, interactive 3D experiences for the people who matter most.",
    primaryCta: "Create Your Wish",
    secondaryCta: "Explore Templates",
  },
  colors: {
    midnight: "#171126",
    amethyst: "#8151D0",
    gold: "#D4AF67",
    rose: "#F5A8C5",
    lavender: "#D5A6FF",
    pearl: "#FFF9F5",
  },
  hostingPolicy: {
    defaultDurationDays: 365,
    defaultEditLimit: 10,
    disclosure:
      "Every published wish remains hosted for 12 months from the date of purchase and includes up to 10 post-purchase edits. Renewal options are configurable in your dashboard.",
  },
} as const;

export type PricingTier = "STANDARD" | "PREMIUM" | "CINEMATIC";
export type CurrencyCode = "INR" | "USD";
export type RegionCode = "IN" | "INTL";

export interface TierSpec {
  id: PricingTier;
  name: string;
  tagline: string;
  maxPhotos: number;
  sceneRange: string;
  prices: {
    IN: { amountMinor: number; currency: CurrencyCode };
    INTL: { amountMinor: number; currency: CurrencyCode };
  };
  features: readonly string[];
}

export const UNIVERSAL_PRICING = {
  IN: { amountMinor: 4900, currency: "INR" as CurrencyCode },
  INTL: { amountMinor: 499, currency: "USD" as CurrencyCode },
  headline: "Every website. One simple price.",
  indiaCopy: "Create unforgettable websites for just ₹49.",
  intlCopy: "Create unforgettable websites for just $4.99.",
  hostingDurationDays: 180,
  includedFeatures: [
    "Complete personalized responsive website",
    "Customer-selected subdomain address",
    "Genuine 3D animations & signature interactions",
    "Customizable photographs & aspect-safe layout",
    "Occasion-specific messages & personal letter",
    "Background music controls",
    "Website editing & draft previews",
    "Shareable URL & QR code generation",
    "180-day configurable hosting",
  ],
} as const;

export const TIER_SPECS: Record<PricingTier, TierSpec> = {
  STANDARD: {
    id: "STANDARD",
    name: "All-Inclusive",
    tagline: "Every website includes every feature for one simple price.",
    maxPhotos: 20,
    sceneRange: "Full multi-section website",
    prices: {
      IN: UNIVERSAL_PRICING.IN,
      INTL: UNIVERSAL_PRICING.INTL,
    },
    features: UNIVERSAL_PRICING.includedFeatures,
  },
  PREMIUM: {
    id: "PREMIUM",
    name: "All-Inclusive",
    tagline: "Every website includes every feature for one simple price.",
    maxPhotos: 20,
    sceneRange: "Full multi-section website",
    prices: {
      IN: UNIVERSAL_PRICING.IN,
      INTL: UNIVERSAL_PRICING.INTL,
    },
    features: UNIVERSAL_PRICING.includedFeatures,
  },
  CINEMATIC: {
    id: "CINEMATIC",
    name: "All-Inclusive",
    tagline: "Every website includes every feature for one simple price.",
    maxPhotos: 20,
    sceneRange: "Full multi-section website",
    prices: {
      IN: UNIVERSAL_PRICING.IN,
      INTL: UNIVERSAL_PRICING.INTL,
    },
    features: UNIVERSAL_PRICING.includedFeatures,
  },
};

export interface OccasionCategory {
  slug: string;
  name: string;
  description: string;
  accent: string;
  icon: string;
}

export const OCCASION_CATEGORIES: readonly OccasionCategory[] = [
  { slug: "birthday", name: "Birthday", description: "Interactive cakes, surprise boxes & memory universes.", accent: "#F5A8C5", icon: "Cake" },
  { slug: "love", name: "Love", description: "Romantic constellations, timelines & floating letters.", accent: "#E87AA4", icon: "Heart" },
  { slug: "proposal", name: "Proposal", description: "Unforgettable garden reveals with respectful choices.", accent: "#F08FB3", icon: "Sparkles" },
  { slug: "apology", name: "Apology", description: "Sincere 3D letters, healing hearts & warm gestures.", accent: "#D5A6FF", icon: "MailHeart" },
  { slug: "christmas", name: "Christmas", description: "Snowy miniature villages & glowing festive trees.", accent: "#7CB99E", icon: "TreePine" },
  { slug: "new-year", name: "New Year", description: "Fireworks, animated countdowns & fresh beginnings.", accent: "#D4AF67", icon: "PartyPopper" },
  { slug: "diwali", name: "Diwali", description: "Interactive diyas, rangoli & golden festival lights.", accent: "#E8A257", icon: "Flame" },
  { slug: "valentines-day", name: "Valentine's Day", description: "Blooming rose gardens & twilight romance.", accent: "#E86F99", icon: "Flower2" },
  { slug: "anniversary", name: "Anniversary", description: "Celebrate years of shared memories in 3D.", accent: "#8151D0", icon: "Gem" },
  { slug: "friendship", name: "Friendship", description: "Playful celebrations for your favorite humans.", accent: "#7EB6F0", icon: "Stars" },
  { slug: "thank-you", name: "Thank You", description: "Blooming gratitude gardens for heartfelt thanks.", accent: "#88C9A1", icon: "Sun" },
  { slug: "congratulations", name: "Congratulations", description: "Spotlights, trophies & confetti stages.", accent: "#D4AF67", icon: "Trophy" },
  { slug: "i-miss-you", name: "I Miss You", description: "Dreamy moonlit skies & floating keepsakes.", accent: "#9B93E8", icon: "MoonStar" },
];

export const SUPPORTED_BILLING_COUNTRIES = [
  { code: "IN", name: "India", region: "IN" as RegionCode, currency: "INR" as CurrencyCode },
  { code: "US", name: "United States", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "GB", name: "United Kingdom", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "CA", name: "Canada", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "AU", name: "Australia", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "SG", name: "Singapore", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "AE", name: "United Arab Emirates", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "DE", name: "Germany", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "FR", name: "France", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "NL", name: "Netherlands", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "NZ", name: "New Zealand", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
  { code: "JP", name: "Japan", region: "INTL" as RegionCode, currency: "USD" as CurrencyCode },
] as const;

export const MUSIC_TRACKS = [
  { id: "none", title: "No Music", mood: "Silent", duration: "—", frequency: 0 },
  { id: "starlight-music-box", title: "Starlight Music Box", mood: "Magical & Gentle", duration: "1:45", frequency: 523.25 },
  { id: "warm-piano-glow", title: "Warm Piano Glow", mood: "Emotional & Soft", duration: "2:10", frequency: 392.0 },
  { id: "celebration-chimes", title: "Celebration Chimes", mood: "Joyful & Bright", duration: "1:35", frequency: 587.33 },
  { id: "moonlit-lullaby", title: "Moonlit Lullaby", mood: "Dreamy & Calm", duration: "2:25", frequency: 329.63 },
  { id: "festive-sparkle", title: "Festive Sparkle", mood: "Warm & Festive", duration: "1:50", frequency: 440.0 },
] as const;

export type MusicTrackId = (typeof MUSIC_TRACKS)[number]["id"];
