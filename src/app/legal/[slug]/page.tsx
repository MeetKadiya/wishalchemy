import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";

const LEGAL_DOCS: Record<string, { title: string; sections: string[] }> = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      "WishAlchemy stores personalized drafts, uploaded photographs, and messages privately until a customer explicitly publishes a wish.",
      "Published wishes use high-entropy identifiers and are excluded from search engine indexing by default (noindex, nofollow).",
      "Customers may unpublish or permanently delete their wishes and account data from their dashboard.",
      "Draft policy template: requires business-specific legal review before commercial launch.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    sections: [
      "Each purchase grants an entitlement to publish one personalized wishing website under the selected template and tier policy.",
      "Commercial resale or unlimited redistribution of WishAlchemy templates is not included with an individual wish purchase.",
      "Customers remain responsible for ensuring they have rights to upload any photographs and text they submit.",
      "Draft policy template: requires business-specific legal review before commercial launch.",
    ],
  },
  refunds: {
    title: "Refund Policy",
    sections: [
      "Because personalized digital wishes include free live previews before payment, please inspect your preview carefully before completing checkout.",
      "If a verified payment fails to generate a publishing entitlement due to a technical issue, contact support for resolution or refund review.",
      "Draft policy template: requires business-specific legal review before commercial launch.",
    ],
  },
  hosting: {
    title: "Hosting & Expiration Policy",
    sections: [
      SITE_CONFIG.hostingPolicy.disclosure,
      "Hosting durations and post-purchase edit limits are configurable through the platform administration settings and may be renewed when eligible.",
      "Expired wishes display a neutral expiration notice and no longer expose private personalized content.",
      "Draft policy template: requires business-specific legal review before commercial launch.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((slug) => ({ slug }));
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = LEGAL_DOCS[slug];
  if (!doc) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#392653]/60">
        Legal Template
      </p>
      <h1 className="mt-1 font-serif text-4xl font-bold text-[#252035]">{doc.title}</h1>
      <div className="mt-8 space-y-5 rounded-3xl border border-[#392653]/12 bg-white p-8 text-sm leading-relaxed text-[#252035]/80">
        {doc.sections.map((s) => (
          <p key={s}>{s}</p>
        ))}
      </div>
    </article>
  );
}
