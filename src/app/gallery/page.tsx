import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FLAGSHIPS = [
  {
    slug: "magical-birthday-party",
    name: "A Day Made for You",
    occasion: "Birthday",
    style: "Playful Pastel & 3D Celebration",
    colors: ["#FFF9F5", "#F5A8C5", "#D4AF67"],
    opening: "Sculpted 3D Gift Box with lid & confetti burst",
    interaction: "Tap individual candles on layered 3D cake + Polaroid lightbox",
  },
  {
    slug: "our-memory-journey",
    name: "Our Memory Journey",
    occasion: "Love & Anniversary",
    style: "Vintage Travel Journal & Passport Scrapbook",
    colors: ["#F5ECE0", "#3B2618", "#B85A3A"],
    opening: "Stampable leather-style travel passport cover",
    interaction: "Clickable dashed route map pins & flippable travel postcards",
  },
  {
    slug: "please-forgive-me",
    name: "Please Forgive Me",
    occasion: "Apology",
    style: "Cozy Rainy-Window Evening → Morning Sunlight",
    colors: ["#1C293A", "#C79B73", "#F2BE75"],
    opening: "Expressive teddy bear beneath rainy blue twilight",
    interaction: "Clear the rain to golden sunlight + unfold crumpled apology drafts",
  },
  {
    slug: "universe-of-our-love",
    name: "Universe of Our Love",
    occasion: "Romantic",
    style: "Cinematic Deep-Violet Celestial Love Story",
    colors: ["#09061A", "#E8B4A0", "#C8A8FF"],
    opening: "Single glowing star awakening into two couple stars",
    interaction: "Interactive SVG constellation builder connecting story memories",
  },
  {
    slug: "best-friend-forever",
    name: "Partners in Crime",
    occasion: "Friendship",
    style: "Bold Interactive Comic Book Adventure",
    colors: ["#FFDF3B", "#FF4D6D", "#00C2FF"],
    opening: "Issue #01 tilted comic cover with POP typography",
    interaction: "Unlock inside-joke panels, claim badges & Friendship Certificate",
  },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="font-hand text-2xl font-bold text-[#8151D0]">Template Uniqueness Audit</p>
        <h1 className="font-display text-4xl font-bold text-[#26232B]">
          5 Radically Distinct Flagship Websites
        </h1>
        <p className="mt-2 text-sm font-medium text-[#26232B]/75">
          Every website has its own independent layout, palette, opening experience, and signature interaction — all for one universal price: <strong>₹49 (India) / $4.99 (International)</strong>.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FLAGSHIPS.map((item) => (
          <div key={item.slug} className="comic-surface flex flex-col justify-between rounded-[28px] bg-white p-6">
            <div>
              <div className="flex items-center gap-2">
                {item.colors.map((hex) => (
                  <span
                    key={hex}
                    className="h-5 w-5 rounded-full border-2 border-[#26232B]"
                    style={{ backgroundColor: hex }}
                  />
                ))}
                <span className="ml-auto rounded-full border-2 border-[#26232B] bg-[#FFE58A] px-2.5 py-0.5 text-[10px] font-bold">
                  {item.occasion}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#26232B]">{item.name}</h2>
              <p className="mt-1 text-xs font-bold text-[#8151D0]">{item.style}</p>
              <dl className="mt-4 space-y-2 text-xs text-[#26232B]/80">
                <div>
                  <dt className="font-bold text-[#26232B]">Opening</dt>
                  <dd>{item.opening}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#26232B]">Signature Interaction</dt>
                  <dd>{item.interaction}</dd>
                </div>
              </dl>
            </div>
            <Link
              href={`/demo/${item.slug}`}
              className="comic-btn mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFE58A] py-2.5 text-xs font-bold text-[#26232B]"
            >
              Open Live Website
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
