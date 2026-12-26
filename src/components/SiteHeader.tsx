"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Menu, User, X } from "lucide-react";
import { AlchiMascot } from "@/components/AlchiMascot";
import { SITE_CONFIG } from "@/config/site";

const NAV_LINKS = [
  { href: "/templates", label: "Websites" },
  { href: "/worlds", label: "Themed Worlds" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#pricing", label: "Pricing" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-[2.5px] border-[#26232B] bg-[#FFFAF0]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2">
          <AlchiMascot mood="waving" size={44} className="transition-transform group-hover:scale-110" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-[#26232B]">
              {SITE_CONFIG.name}
            </span>
            <span className="font-hand text-sm font-bold text-[#8151D0]">
              create magic!
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-semibold text-[#26232B]/85 transition hover:bg-[#FFE58A]/60 hover:text-[#26232B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/dashboard?tab=wishlist"
            aria-label="Wishlist"
            className="comic-btn flex h-10 w-10 items-center justify-center rounded-full bg-[#FFB8D1] text-[#26232B]"
          >
            <Heart className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="comic-btn inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-[#26232B]"
          >
            <User className="h-4 w-4" />
            Login
          </Link>
          <Link
            href="/templates"
            className="comic-btn rounded-full bg-[#FFE58A] px-5 py-2 text-sm font-bold text-[#26232B]"
          >
            Create a Website
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="comic-surface-sm flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE58A] text-[#26232B] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t-2 border-[#26232B] bg-[#FFF5F8] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[#26232B] hover:bg-[#FFE58A]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 border-t-2 border-[#26232B]/15 pt-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="comic-btn flex-1 rounded-full bg-white py-2 text-center text-sm font-semibold text-[#26232B]"
              >
                Login
              </Link>
              <Link
                href="/templates"
                onClick={() => setOpen(false)}
                className="comic-btn flex-1 rounded-full bg-[#FFE58A] py-2 text-center text-sm font-bold text-[#26232B]"
              >
                Create Magic
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
