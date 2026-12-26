import { Suspense } from "react";
import type { Metadata } from "next";
import { Caveat, Cormorant_Garamond, Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import { AppChrome } from "@/components/AppChrome";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["600", "700"],
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    title: SITE_CONFIG.name,
    description: `${SITE_CONFIG.slogan} ${SITE_CONFIG.description}`,
    type: "website",
    siteName: SITE_CONFIG.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${jakarta.variable} ${caveat.variable} ${cormorant.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FFFAF0] text-[#26232B]">
        <Suspense fallback={<main className="min-h-screen">{children}</main>}>
          <AppChrome>{children}</AppChrome>
        </Suspense>
      </body>
    </html>
  );
}
