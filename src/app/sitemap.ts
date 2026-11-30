import type { MetadataRoute } from "next";

import { getSitemap } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** Every page in content.json that is not marked "hide from search engines". */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = await getSitemap();
  return (data?.results ?? []).map((entry) => ({
    url: `${SITE_URL}${entry.path === "/" ? "" : entry.path}` || SITE_URL,
    lastModified: entry.lastmod ? new Date(entry.lastmod) : undefined,
  }));
}
