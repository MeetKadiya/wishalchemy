import Link from "next/link";
import { AlchiMascot } from "@/components/AlchiMascot";
import { SITE_CONFIG } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t-[2.5px] border-[#26232B] bg-[#C9B8FF] text-[#26232B]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <AlchiMascot mood="heart" size={48} />
            <span className="font-display text-2xl font-bold tracking-tight">
              {SITE_CONFIG.name}
            </span>
          </div>
          <p className="font-hand text-xl font-bold text-[#26232B]/90">
            {SITE_CONFIG.slogan}
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider">
            Marketplace
          </h3>
          <ul className="mt-3 space-y-2 text-sm font-semibold text-[#26232B]/80">
            <li><Link href="/templates" className="hover:underline">All 20 Websites</Link></li>
            <li><Link href="/templates?category=birthday" className="hover:underline">Birthday</Link></li>
            <li><Link href="/templates?category=love" className="hover:underline">Love &amp; Romance</Link></li>
            <li><Link href="/templates?category=apology" className="hover:underline">Apology Notes</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider">
            Account
          </h3>
          <ul className="mt-3 space-y-2 text-sm font-semibold text-[#26232B]/80">
            <li><Link href="/dashboard" className="hover:underline">My Websites</Link></li>
            <li><Link href="/login" className="hover:underline">Login / Sign Up</Link></li>
            <li><Link href="/admin" className="hover:underline">Admin Console</Link></li>
            <li><Link href="/support" className="hover:underline">Contact Support</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider">
            Policies
          </h3>
          <ul className="mt-3 space-y-2 text-sm font-semibold text-[#26232B]/80">
            <li><Link href="/legal/privacy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/legal/terms" className="hover:underline">Terms &amp; Conditions</Link></li>
            <li><Link href="/legal/refunds" className="hover:underline">Refund Policy</Link></li>
            <li><Link href="/legal/hosting" className="hover:underline">Hosting &amp; Expiration</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t-2 border-[#26232B]/20 bg-[#FFE58A] py-4 text-center text-xs font-bold text-[#26232B]">
        © 2026 {SITE_CONFIG.name} · Made to make someone smile!
      </div>
    </footer>
  );
}
