"use client";

import dynamic from "next/dynamic";

const HeroGiftScene = dynamic(
  () => import("@/engine/HeroGiftScene").then((mod) => mod.HeroGiftScene),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-gradient-to-br from-[#392653] via-[#593d7f] to-[#F5A8C5]/80 text-sm font-medium text-white/85">
        Loading 3D preview...
      </div>
    ),
  }
);

export function HomeHeroClient() {
  return <HeroGiftScene />;
}
