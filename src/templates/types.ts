import type { MusicTrackId, PricingTier } from "@/config/site";

export type TemplateArchetype =
  | "birthday-room"
  | "blow-candles"
  | "memory-universe"
  | "surprise-box"
  | "love-universe"
  | "proposal-garden"
  | "memory-timeline"
  | "floating-envelopes"
  | "teddy-apology"
  | "heart-repair"
  | "wax-letter"
  | "christmas-village"
  | "new-year-countdown"
  | "diwali-lights"
  | "valentine-garden"
  | "anniversary-journey"
  | "friendship-stars"
  | "gratitude-garden"
  | "trophy-stage"
  | "moonlit-miss-you";

export interface TemplatePhotoSlot {
  id: string;
  label: string;
  aspectRatio: "4:3" | "3:4" | "1:1" | "16:9";
  required: boolean;
  defaultCaption: string;
}

export interface TemplateSceneStep {
  id: string;
  label: string;
  prompt: string;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface TemplatePalette {
  background: string;
  skyTop: string;
  skyBottom: string;
  primary: string;
  secondary: string;
  accent: string;
  lightWarm: string;
  lightCool: string;
  particleColor: string;
}

export interface TemplateDefaultContent {
  headline: string;
  recipientName: string;
  senderName: string;
  message: string;
  finalReveal: string;
  specialDate?: string;
  ageOrYear?: string;
  reasons?: string[];
}

export interface TemplateDefinition {
  id: string;
  slug: string;
  version: number;
  name: string;
  categorySlug: string;
  categoryName: string;
  tier: PricingTier;
  archetype: TemplateArchetype;
  shortSummary: string;
  description: string;
  maxPhotos: number;
  sceneCount: number;
  featured: boolean;
  trending: boolean;
  releaseOrder: number;
  musicDefault: MusicTrackId;
  supportedInteractions: string[];
  customizableFields: string[];
  deviceCompatibility: string;
  palette: TemplatePalette;
  photoSlots: TemplatePhotoSlot[];
  scenes: TemplateSceneStep[];
  defaultContent: TemplateDefaultContent;
  particleStyle: "confetti" | "stars" | "hearts" | "snow" | "petals" | "sparks" | "lanterns";
}
