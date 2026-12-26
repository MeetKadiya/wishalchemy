import { notFound } from "next/navigation";
import { TEMPLATE_CATALOG, getTemplateBySlug } from "@/templates/catalog";
import { TemplateWebsiteRenderer } from "@/templates/registry";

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
    title: tpl ? `${tpl.name} — Live Website Demo` : "Website Demo",
    robots: { index: false, follow: false },
  };
}

export default async function StandaloneDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tpl = getTemplateBySlug(slug);
  if (!tpl) notFound();

  return (
    <TemplateWebsiteRenderer
      slug={tpl.slug}
      mode="demo"
      personalization={{
        recipientName: tpl.defaultContent.recipientName,
        senderName: tpl.defaultContent.senderName,
        headline: tpl.defaultContent.headline,
        message: tpl.defaultContent.message,
        finalReveal: tpl.defaultContent.finalReveal,
        musicTrackId: tpl.musicDefault,
      }}
    />
  );
}
