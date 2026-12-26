export type WorldCategory =
  | "Gaming"
  | "Toy Building"
  | "Superhero"
  | "Anime"
  | "Cartoon"
  | "Romantic";

export interface ThemedWorldDef {
  slug: string;
  name: string;
  category: WorldCategory;
  inspiration: string;
  tagline: string;
  description: string;
  supportedOccasions: string[];
  accentColors: [string, string, string];
  badgeBg: string;
  signatureInteraction: string;
}

export const THEMED_WORLDS: readonly ThemedWorldDef[] = [
  {
    slug: "blockcraft",
    name: "BlockCraft",
    category: "Gaming",
    inspiration: "Voxel Sandbox Building",
    tagline: "Build a blocky birthday village full of memory chests.",
    description:
      "Explore an original interactive 3D voxel island with blocky trees, shimmering water, collectible memory crystals, treasure chests, and cake crafting.",
    supportedOccasions: ["Birthday", "Love", "Apology", "Friendship"],
    accentColors: ["#4C9F56", "#5D4037", "#4FC3F7"],
    badgeBg: "#B8F3D4",
    signatureInteraction: "Open voxel treasure chests, collect crystals & craft the cake",
  },
  {
    slug: "avatar-town",
    name: "Avatar Town",
    category: "Cartoon",
    inspiration: "Blocky Social Town",
    tagline: "Customize a cute blocky avatar and tour a cheerful mini town.",
    description:
      "Style hair, outfit colors, skin tone, and expressions, visit friendly town NPCs for wishes, and unlock a surprise celebration hall.",
    supportedOccasions: ["Birthday", "Love", "Friendship"],
    accentColors: ["#FF887A", "#FFE58A", "#ADDFFF"],
    badgeBg: "#FFE58A",
    signatureInteraction: "Live avatar customizer, NPC greetings & optional mini-quest",
  },
  {
    slug: "brickverse",
    name: "BrickVerse",
    category: "Toy Building",
    inspiration: "Interlocking Toy Bricks",
    tagline: "Snap colorful glossy bricks together into a birthday city.",
    description:
      "Click step by step to assemble a glossy toy world — foundations, walls, keepsake gift box, and a celebration brick cake.",
    supportedOccasions: ["Birthday", "Love", "Apology"],
    accentColors: ["#E53935", "#1E88E5", "#FDD835"],
    badgeBg: "#FFD0AD",
    signatureInteraction: "Interactive brick-by-brick assembly animation",
  },
  {
    slug: "heroverse",
    name: "HeroVerse",
    category: "Superhero",
    inspiration: "Cinematic Comic Heroes",
    tagline: "Turn them into the main superhero of their own dossier.",
    description:
      "Open a classified hero file, customize suit colors and superpowers, charge the energy reactor, and celebrate a citywide mission victory.",
    supportedOccasions: ["Birthday", "Congratulations"],
    accentColors: ["#0F172A", "#00E5FF", "#FF3D57"],
    badgeBg: "#ADDFFF",
    signatureInteraction: "Classified dossier unlock, suit customizer & reactor launch",
  },
  {
    slug: "shadow-ascension",
    name: "Shadow Ascension",
    category: "Anime",
    inspiration: "Level-Up Progression Fantasy",
    tagline: "An epic dark-violet leveling system built around their achievements.",
    description:
      "A mysterious system notification awakens their player profile — complete daily memory quests, level up from Lv.1 to Lv.99, and summon a loyal shadow companion.",
    supportedOccasions: ["Birthday", "Congratulations", "Friendship"],
    accentColors: ["#0D0A1E", "#8151D0", "#38BDF8"],
    badgeBg: "#C9B8FF",
    signatureInteraction: "System quest completions, stat boosts & Lv.99 ascension",
  },
  {
    slug: "sakura-memories",
    name: "Sakura Memories",
    category: "Anime",
    inspiration: "Hand-Drawn Romantic Anime",
    tagline: "A gentle cherry-blossom walk beneath a golden sunset.",
    description:
      "Validate a personalized train ticket, drift past softly falling sakura petals, open cafe memory notes, and reveal a heartfelt confession at dusk.",
    supportedOccasions: ["Love", "Anniversary", "Valentine's Day", "I Miss You"],
    accentColors: ["#FFF1F4", "#F48FB1", "#4A2C4A"],
    badgeBg: "#FFB8D1",
    signatureInteraction: "Interactive train ticket, petal breeze & sunset confession",
  },
];

export function getWorldBySlug(slug: string): ThemedWorldDef | undefined {
  return THEMED_WORLDS.find((w) => w.slug === slug);
}
