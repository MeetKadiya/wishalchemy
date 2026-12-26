import { notFound } from "next/navigation";
import { TEMPLATE_CATALOG, getTemplateBySlug } from "@/templates/catalog";
import { PersonalizationEditor } from "@/components/PersonalizationEditor";

export function generateStaticParams() {
  return TEMPLATE_CATALOG.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tpl = getTemplateBySlug(slug);
  return {
    title: tpl ? `Personalize ${tpl.name}` : "Editor",
  };
}

export default async function EditorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  return <PersonalizationEditor template={template} />;
}
