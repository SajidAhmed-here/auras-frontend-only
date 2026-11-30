import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Unbounded } from "next/font/google";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/RevealObserver";
import { getSite } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

import "./globals.css";

const display = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", display: "swap", weight: ["500", "600", "700", "800"] });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500"] });

const HEX = /^#[0-9a-fA-F]{6}$/;

export const viewport: Viewport = { themeColor: "#f6f2ea", colorScheme: "light" };

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: site.seo.title, template: `%s — ${site.name}` },
    description: site.seo.description,
    applicationName: site.name,
    icons: site.favicon ? { icon: site.favicon.url, apple: site.logo_mark?.url || site.favicon.url } : undefined,
    openGraph: {
      siteName: site.name,
      type: "website",
      images: site.seo.image ? [{ url: site.seo.image.url, alt: site.seo.image.alt }] : undefined,
    },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSite();
  const accent = HEX.test(site.accent_color) ? site.accent_color : "#5b3fd3";
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <style>{`:root{--accent:${accent}}`}</style>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        <Header site={site} />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer site={site} />
        <RevealObserver />
      </body>
    </html>
  );
}
