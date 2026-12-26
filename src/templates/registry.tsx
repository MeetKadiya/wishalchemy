"use client";

import dynamic from "next/dynamic";
import type { WishPersonalizationInput } from "@/lib/validation";

const BirthdayFlagshipWebsite = dynamic(
  () => import("@/components/websites/BirthdayFlagshipWebsite").then((m) => m.BirthdayFlagshipWebsite),
  { ssr: false }
);
const OurMemoryJourneyWebsite = dynamic(
  () => import("@/templates/our-memory-journey/OurMemoryJourneyWebsite").then((m) => m.OurMemoryJourneyWebsite),
  { ssr: false }
);
const PleaseForgiveMeWebsite = dynamic(
  () => import("@/templates/please-forgive-me/PleaseForgiveMeWebsite").then((m) => m.PleaseForgiveMeWebsite),
  { ssr: false }
);
const UniverseOfOurLoveWebsite = dynamic(
  () => import("@/templates/universe-of-our-love/UniverseOfOurLoveWebsite").then((m) => m.UniverseOfOurLoveWebsite),
  { ssr: false }
);
const PartnersInCrimeWebsite = dynamic(
  () => import("@/templates/partners-in-crime/PartnersInCrimeWebsite").then((m) => m.PartnersInCrimeWebsite),
  { ssr: false }
);

export function TemplateWebsiteRenderer({
  slug,
  personalization = {},
  mode = "demo",
}: {
  slug: string;
  personalization?: Partial<WishPersonalizationInput>;
  mode?: "demo" | "preview" | "published";
}) {
  switch (slug) {
    case "our-memory-journey":
      return <OurMemoryJourneyWebsite personalization={personalization} mode={mode} />;
    case "please-forgive-me":
      return <PleaseForgiveMeWebsite personalization={personalization} mode={mode} />;
    case "universe-of-our-love":
      return <UniverseOfOurLoveWebsite personalization={personalization} mode={mode} />;
    case "best-friend-forever":
      return <PartnersInCrimeWebsite personalization={personalization} mode={mode} />;
    default:
      return <BirthdayFlagshipWebsite personalization={personalization} mode={mode} />;
  }
}
