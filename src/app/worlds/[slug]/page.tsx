import { notFound } from "next/navigation";
import { THEMED_WORLDS, getWorldBySlug } from "@/templates/worlds";
import { ThemedWorldRenderer } from "@/templates/worlds/ThemedWorldRenderer";

export function generateStaticParams() {
  return THEMED_WORLDS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const world = getWorldBySlug(slug);
  return {
    title: world ? `${world.name} — Themed World` : "Themed World",
    robots: { index: false, follow: false },
  };
}

export default async function ThemedWorldPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const world = getWorldBySlug(slug);
  if (!world) notFound();

  return <ThemedWorldRenderer slug={world.slug} />;
}
