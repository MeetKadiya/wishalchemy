import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { OCCASION_CATEGORIES, UNIVERSAL_PRICING } from "@/config/site";
import { TEMPLATE_CATALOG, getTemplateBySlug } from "@/templates/catalog";
import { THEMED_WORLDS } from "@/templates/worlds";
import { formatMoney } from "@/lib/pricing";
import { AlchiMascot, type AlchiMood } from "@/components/AlchiMascot";
import { DecorativeUnderline, SpeechBubble, Sticker } from "@/components/Sticker";
import { TemplateCard } from "@/components/TemplateCard";
import { NewsletterForm } from "@/components/NewsletterForm";

const CATEGORY_BG = [
  "#FFE58A",
  "#FFB8D1",
  "#C9B8FF",
  "#B8F3D4",
  "#ADDFFF",
  "#FFD0AD",
];

const FAQS = [
  {
    q: "Does the recipient need to create an account?",
    a: "Nope! They just tap the link you share and enjoy their very own private, full-screen website on phone or desktop.",
  },
  {
    q: "Do purchased websites have WishAlchemy ads or navbars?",
    a: "Never. Every purchased website is a clean, standalone experience designed only for your recipient.",
  },
  {
    q: "Can I preview my personalized website before paying?",
    a: "Yes! Browsing, live demos, uploading photos, and full website previews are completely free.",
  },
  {
    q: "How long does a published website stay online?",
    a: `Every new purchase includes ${UNIVERSAL_PRICING.hostingDurationDays} days of configurable hosting. Previously purchased entitlements keep their original terms.`,
  },
];

const HOW_STEPS: Array<{ num: string; title: string; text: string; mood: AlchiMood; bg: string }> = [
  { num: "01", title: "Pick a website", text: "Browse 20 adorable, romantic, and cinematic designs with full live demos.", mood: "happy", bg: "#FFE58A" },
  { num: "02", title: "Make it yours", text: "Drop in your photos, write heartfelt notes, and pick music in minutes.", mood: "thinking", bg: "#FFB8D1" },
  { num: "03", title: "Pick your address", text: "Claim a cute custom link like happybirthdaytanisha.wishalchemy.com.", mood: "heart", bg: "#B8F3D4" },
  { num: "04", title: "Launch & surprise!", text: "Share your link or QR code and watch their face light up.", mood: "celebrating", bg: "#C9B8FF" },
];

export default function HomePage() {
  const featured = TEMPLATE_CATALOG.filter((t) => t.featured).slice(0, 4);
  const trending = TEMPLATE_CATALOG.filter((t) => t.trending).slice(0, 4);
  const demoTemplate = getTemplateBySlug("magical-birthday-party") ?? TEMPLATE_CATALOG[0];

  return (
    <div className="bg-[#FFFAF0]">
      {/* PLAYFUL ASYMMETRIC HERO */}
      <section className="dot-pattern relative overflow-hidden border-b-[2.5px] border-[#26232B] bg-[#FFFAF0]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          {/* Left Copy */}
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <SpeechBubble color="#FFE58A">Make someone smile today!</SpeechBubble>
              <span className="rounded-full border-2 border-[#26232B] bg-[#B8F3D4] px-3 py-1 text-xs font-bold text-[#26232B] shadow-[2px_2px_0_#26232B]">
                Every website · just ₹49!
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#26232B] sm:text-6xl">
              Ordinary wishes are boring. Let&apos;s make something{" "}
              <span className="relative inline-block text-[#8151D0]">
                magical!
                <DecorativeUnderline color="#FFB8D1" />
              </span>
            </h1>

            <p className="max-w-xl text-base font-medium leading-relaxed text-[#26232B]/78 sm:text-lg">
              Turn your photos, memories and feelings into adorable, interactive websites
              they&apos;ll never forget.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/templates"
                className="comic-btn inline-flex items-center gap-2 rounded-full bg-[#FFE58A] px-7 py-3.5 text-sm font-bold text-[#26232B]"
              >
                Create Some Magic
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/templates"
                className="comic-btn inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#26232B]"
              >
                Explore Websites
              </Link>
            </div>
            <p className="text-xs font-semibold text-[#26232B]/60">
              Free live demos · Custom subdomains · Zero recipient login
            </p>
          </div>

          {/* Right Expressive Mascot & Floating Website Previews */}
          <div className="relative flex min-h-[380px] items-center justify-center lg:col-span-6">
            <div className="comic-surface relative flex w-full max-w-md flex-col items-center rounded-[36px] bg-[#FFF5F8] p-8">
              <Sticker kind="star" size={46} rotate={-12} className="animate-wa-float absolute -left-4 -top-4" />
              <Sticker kind="heart" size={44} rotate={14} className="animate-wa-float absolute -right-4 top-8" />
              <Sticker kind="envelope" size={44} rotate={-8} className="absolute -bottom-4 left-8" />
              <Sticker kind="gift" size={46} rotate={10} className="absolute -bottom-4 right-8" />

              <SpeechBubble color="#FFFFFF" className="mb-2 -rotate-2">
                Hi! I&apos;m Alchi!
              </SpeechBubble>

              <AlchiMascot mood="waving" size={190} className="animate-wa-float" />

              {/* Mini Website Browser Window Preview */}
              <Link
                href={`/demo/${demoTemplate.slug}`}
                className="comic-surface-sm mt-3 w-full overflow-hidden rounded-2xl bg-white transition hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-1 border-b-2 border-[#26232B] bg-[#FFE58A] px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full border border-[#26232B] bg-[#FF887A]" />
                  <span className="h-2 w-2 rounded-full border border-[#26232B] bg-white" />
                  <span className="h-2 w-2 rounded-full border border-[#26232B] bg-[#B8F3D4]" />
                  <span className="ml-2 truncate text-[10px] font-bold text-[#26232B]">
                    happybirthdaytanisha.wishalchemy.com
                  </span>
                </div>
                <div className="flex items-center justify-between bg-[#FFF5F8] px-4 py-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#8151D0]">
                      Flagship Demo
                    </p>
                    <p className="font-display text-sm font-bold text-[#26232B]">
                      A Day Made for You ✨
                    </p>
                  </div>
                  <span className="rounded-full border-2 border-[#26232B] bg-[#FFB8D1] px-2.5 py-1 text-[10px] font-bold">
                    Open →
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OCCASION CATEGORIES */}
      <section id="occasions" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SpeechBubble color="#FFB8D1" className="-rotate-1">
              Too cute to ignore!
            </SpeechBubble>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#26232B] sm:text-4xl">
              Pick the vibe for your favorite person
            </h2>
          </div>
          <Link href="/templates" className="font-display text-sm font-bold text-[#8151D0] hover:underline">
            See all 20 websites →
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OCCASION_CATEGORIES.slice(0, 12).map((cat, idx) => (
            <Link
              key={cat.slug}
              href={`/templates?category=${cat.slug}`}
              style={{ backgroundColor: CATEGORY_BG[idx % CATEGORY_BG.length] }}
              className="comic-surface group rounded-[24px] p-5 transition hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl font-bold text-[#26232B]">
                  {cat.name}
                </span>
                <span className="rounded-full border-2 border-[#26232B] bg-white px-2 py-0.5 text-xs font-bold transition group-hover:rotate-12">
                  →
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#26232B]/80">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED WEBSITES */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#26232B] sm:text-4xl">
              Featured Websites
            </h2>
            <p className="mt-1 text-sm font-medium text-[#26232B]/70">
              Complete, standalone, animated websites — ready to customize in minutes.
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((tpl) => (
            <TemplateCard key={tpl.id} template={tpl} />
          ))}
        </div>
      </section>

      {/* FLAGSHIP DEMO BANNER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="comic-surface overflow-hidden rounded-[32px] bg-[#C9B8FF] p-8 sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <SpeechBubble color="#FFE58A">Look at this!</SpeechBubble>
              <h2 className="font-display text-4xl font-bold leading-tight text-[#26232B] sm:text-5xl">
                A Day Made for You — 10 full sections!
              </h2>
              <p className="max-w-xl text-sm font-medium leading-relaxed text-[#26232B]/85 sm:text-base">
                Open a sculpted 3D gift box, explore a scroll-driven memory timeline, tap Polaroids
                into a lightbox, blow out individual candles on a 3D cake, and finish with a heartfelt letter.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/demo/${demoTemplate.slug}`}
                  className="comic-btn inline-flex items-center gap-2 rounded-full bg-[#FFE58A] px-6 py-3 text-sm font-bold text-[#26232B]"
                >
                  View Live Website
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/editor/${demoTemplate.slug}`}
                  className="comic-btn rounded-full bg-white px-6 py-3 text-sm font-bold text-[#26232B]"
                >
                  Customize It
                </Link>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-[28px] border-[2.5px] border-[#26232B] bg-[#FFF5F8] p-6 shadow-[4px_4px_0_#26232B] lg:col-span-5">
              <AlchiMascot mood="excited" size={140} />
              <p className="mt-2 font-hand text-2xl font-bold text-[#26232B]">
                &ldquo;Imagine their reaction!&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="border-y-[2.5px] border-[#26232B] bg-[#FFF5F8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-[#26232B] sm:text-4xl">
              Making someone smile is ridiculously easy.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_STEPS.map((step) => (
              <div
                key={step.num}
                style={{ backgroundColor: step.bg }}
                className="comic-surface flex flex-col items-center rounded-[28px] p-6 text-center"
              >
                <span className="rounded-full border-2 border-[#26232B] bg-white px-3 py-0.5 text-xs font-bold">
                  Step {step.num}
                </span>
                <AlchiMascot mood={step.mood} size={96} className="my-3" />
                <h3 className="font-display text-xl font-bold text-[#26232B]">{step.title}</h3>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#26232B]/80">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THEMED WORLDS EXPLORER */}
      <section className="border-y-[2.5px] border-[#26232B] bg-[#ADDFFF]/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <SpeechBubble color="#FFE58A">New Collection!</SpeechBubble>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#26232B] sm:text-4xl">
                Which world would you choose?
              </h2>
              <p className="mt-1 text-sm font-medium text-[#26232B]/75">
                Turn their favourite universe into a personalized surprise — still just ₹49!
              </p>
            </div>
            <Link href="/worlds" className="font-display text-sm font-bold text-[#8151D0] hover:underline">
              Explore all Themed Worlds →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {THEMED_WORLDS.map((w) => (
              <Link
                key={w.slug}
                href={`/worlds/${w.slug}`}
                className="comic-surface group flex flex-col overflow-hidden rounded-[26px] bg-white transition hover:-translate-y-1"
              >
                <div
                  className="flex h-28 items-end justify-between border-b-2 border-[#26232B] p-4"
                  style={{
                    background: `linear-gradient(135deg, ${w.accentColors[0]}, ${w.accentColors[1]}, ${w.accentColors[2]})`,
                  }}
                >
                  <span
                    style={{ backgroundColor: w.badgeBg }}
                    className="rounded-full border-2 border-[#26232B] px-2.5 py-0.5 text-[10px] font-bold shadow-[2px_2px_0_#26232B]"
                  >
                    {w.category}
                  </span>
                  <span className="rounded-full border-2 border-[#26232B] bg-white px-2.5 py-0.5 text-[10px] font-bold">
                    ₹49 / $4.99
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-[#26232B] group-hover:text-[#8151D0]">
                    {w.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#26232B]/75">{w.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING WEBSITES */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-[#26232B] sm:text-4xl">
          Popular Right Now
        </h2>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((tpl) => (
            <TemplateCard key={tpl.id} template={tpl} />
          ))}
        </div>
      </section>

      {/* UNIVERSAL PRICING */}
      <section id="pricing" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <SpeechBubble color="#B8F3D4">No tiers! No upsells!</SpeechBubble>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#26232B] sm:text-5xl">
            {UNIVERSAL_PRICING.headline}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-[#26232B]/75">
            {UNIVERSAL_PRICING.indiaCopy} {UNIVERSAL_PRICING.intlCopy}
          </p>
        </div>

        <div className="comic-surface mt-10 rounded-[36px] bg-[#FFE58A] p-8 sm:p-12">
          <div className="grid items-center gap-8 md:grid-cols-12">
            <div className="space-y-4 text-center md:col-span-5 md:text-left">
              <div className="inline-flex items-baseline gap-2 rounded-3xl border-[2.5px] border-[#26232B] bg-white px-6 py-4 shadow-[4px_4px_0_#26232B]">
                <span className="font-display text-5xl font-bold text-[#26232B]">
                  {formatMoney(UNIVERSAL_PRICING.IN.amountMinor, "INR").replace(".00", "")}
                </span>
                <span className="text-sm font-bold text-[#26232B]/65">India</span>
              </div>
              <p className="font-display text-xl font-bold text-[#26232B]">
                or {formatMoney(UNIVERSAL_PRICING.INTL.amountMinor, "USD")} International
              </p>
              <p className="text-xs font-semibold text-[#26232B]/75">
                {UNIVERSAL_PRICING.hostingDurationDays}-day configurable hosting included. Existing purchases preserve their original terms.
              </p>
              <Link
                href="/templates"
                className="comic-btn inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#26232B]"
              >
                Pick Any Website
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="grid gap-2.5 text-sm font-semibold text-[#26232B] sm:grid-cols-2 md:col-span-7">
              {UNIVERSAL_PRICING.includedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2 rounded-2xl border-2 border-[#26232B]/20 bg-white/80 px-3.5 py-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8151D0]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-center font-display text-3xl font-bold text-[#26232B]">
          Quick Questions
        </h2>
        <div className="mt-8 space-y-4">
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="comic-surface-sm rounded-2xl bg-white px-6 py-4"
            >
              <summary className="cursor-pointer font-display text-base font-bold text-[#26232B]">
                {item.q}
              </summary>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#26232B]/75">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="comic-surface rounded-[32px] bg-[#ADDFFF] px-6 py-12 text-center">
          <Sticker kind="rainbow" size={54} rotate={-6} className="mb-3" />
          <h2 className="font-display text-3xl font-bold text-[#26232B]">
            Get adorable new website drops!
          </h2>
          <p className="mt-2 text-sm font-medium text-[#26232B]/80">
            Seasonal releases for Diwali, Christmas, Valentine&apos;s Day, and birthdays.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
