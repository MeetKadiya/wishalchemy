import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Images, Layers, Music, Smartphone } from "lucide-react";
import { SITE_CONFIG, TIER_SPECS } from "@/config/site";
import { TEMPLATE_CATALOG, getRelatedTemplates, getTemplateBySlug } from "@/templates/catalog";
import { formatMoney } from "@/lib/pricing";
import { WishExperiencePlayer } from "@/components/WishExperiencePlayer";
import { TemplateCard } from "@/components/TemplateCard";

export function generateStaticParams() {
  return TEMPLATE_CATALOG.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) return { title: "Template Not Found" };
  return {
    title: template.name,
    description: template.shortSummary,
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = getTemplateBySlug(slug);
  if (!template) notFound();

  const tier = TIER_SPECS[template.tier];
  const related = getRelatedTemplates(template, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/templates"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#392653]/75 hover:text-[#392653]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Marketplace
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <WishExperiencePlayer
            template={template}
            personalization={{}}
            mode="demo"
            className="h-[460px] w-full sm:h-[520px]"
          />
          <p className="mt-3 text-xs text-[#252035]/60">
            Live demonstration uses sample content. Customer photographs and messages remain private.
          </p>
        </div>

        <div className="space-y-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#B8A4F4]/25 px-3 py-1 text-xs font-semibold text-[#392653]">
                {template.categoryName}
              </span>
              <span className="rounded-full bg-[#E7BC72]/30 px-3 py-1 text-xs font-semibold text-[#4a3208]">
                {tier.name} Tier
              </span>
            </div>
            <h1 className="mt-3 font-serif text-3xl font-bold text-[#252035] sm:text-4xl">
              {template.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#252035]/75">
              {template.description}
            </p>
          </div>

          <div className="rounded-3xl border border-[#392653]/12 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#252035]/60">Regional Pricing</p>
                <p className="text-2xl font-bold text-[#171126]">
                  {formatMoney(tier.prices.IN.amountMinor, "INR")}
                </p>
                <p className="text-xs text-[#252035]/60">
                  India · {formatMoney(tier.prices.INTL.amountMinor, "USD")} International · Custom subdomain
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
              <Link
                href={`/demo/${template.slug}`}
                className="rounded-full bg-[#8151D0] px-5 py-3 text-sm font-semibold text-white shadow hover:bg-[#6d3fb8]"
              >
                View Live Website
              </Link>
              <Link
                href={`/editor/${template.slug}`}
                className="rounded-full bg-[#171126] px-5 py-3 text-sm font-semibold text-white shadow hover:bg-[#2c2046]"
              >
                Customize
              </Link>
              </div>
            </div>
            <p className="mt-4 border-t border-[#392653]/10 pt-3 text-xs leading-relaxed text-[#252035]/65">
              {SITE_CONFIG.hostingPolicy.disclosure}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 rounded-2xl border border-[#392653]/10 bg-white p-3.5">
              <Images className="h-4 w-4 text-[#392653]" />
              <span>Up to {template.maxPhotos} photos</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-[#392653]/10 bg-white p-3.5">
              <Layers className="h-4 w-4 text-[#392653]" />
              <span>{template.sceneCount} interactive scenes</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-[#392653]/10 bg-white p-3.5">
              <Music className="h-4 w-4 text-[#392653]" />
              <span>Music included</span>
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-[#392653]/10 bg-white p-3.5">
              <Smartphone className="h-4 w-4 text-[#392653]" />
              <span>Mobile &amp; desktop</span>
            </div>
          </div>

          <div className="space-y-3 rounded-3xl border border-[#392653]/10 bg-white p-5">
            <h2 className="font-serif text-lg font-semibold text-[#252035]">
              What you can customize
            </h2>
            <ul className="space-y-2 text-sm text-[#252035]/75">
              {template.customizableFields.map((field) => (
                <li key={field} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#392653]" />
                  {field}
                </li>
              ))}
            </ul>
            <h3 className="pt-2 font-serif text-lg font-semibold text-[#252035]">
              Supported interactions
            </h3>
            <ul className="space-y-2 text-sm text-[#252035]/75">
              {template.supportedInteractions.map((inter) => (
                <li key={inter} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#E7BC72]" />
                  {inter}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-serif text-2xl font-bold text-[#252035]">Related 3D Templates</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((tpl) => (
              <TemplateCard key={tpl.id} template={tpl} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
