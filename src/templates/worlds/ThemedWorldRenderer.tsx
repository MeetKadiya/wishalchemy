"use client";

import dynamic from "next/dynamic";

const BlockCraftWorld = dynamic(
  () => import("@/templates/worlds/BlockCraftWorld").then((m) => m.BlockCraftWorld),
  { ssr: false }
);
const AvatarTownWorld = dynamic(
  () => import("@/templates/worlds/AvatarTownWorld").then((m) => m.AvatarTownWorld),
  { ssr: false }
);
const BrickVerseWorld = dynamic(
  () => import("@/templates/worlds/BrickVerseWorld").then((m) => m.BrickVerseWorld),
  { ssr: false }
);
const HeroVerseWorld = dynamic(
  () => import("@/templates/worlds/HeroVerseWorld").then((m) => m.HeroVerseWorld),
  { ssr: false }
);
const ShadowAscensionWorld = dynamic(
  () => import("@/templates/worlds/ShadowAscensionWorld").then((m) => m.ShadowAscensionWorld),
  { ssr: false }
);
const SakuraMemoriesWorld = dynamic(
  () => import("@/templates/worlds/SakuraMemoriesWorld").then((m) => m.SakuraMemoriesWorld),
  { ssr: false }
);

export function ThemedWorldRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case "blockcraft":
      return <BlockCraftWorld />;
    case "avatar-town":
      return <AvatarTownWorld />;
    case "brickverse":
      return <BrickVerseWorld />;
    case "heroverse":
      return <HeroVerseWorld />;
    case "shadow-ascension":
      return <ShadowAscensionWorld />;
    case "sakura-memories":
      return <SakuraMemoriesWorld />;
    default:
      return <BlockCraftWorld />;
  }
}
