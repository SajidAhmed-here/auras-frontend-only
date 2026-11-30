import type { Metadata } from "next";

import type { Seo, Site } from "./types";

export const SITE_URL = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export function buildMetadata(site: Site, path: string, seo?: Partial<Seo> | null, fallbackTitle?: string): Metadata {
  const title = seo?.title || fallbackTitle || site.seo.title;
  const description = seo?.description || site.seo.description;
  const image = seo?.image || site.seo.image;
  const fullTitle = title === site.name || title === site.seo.title ? title : `${title} — ${site.name}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    robots: seo?.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      images: image ? [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined, alt: image.alt }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      images: image ? [image.url] : undefined,
    },
  };
}
