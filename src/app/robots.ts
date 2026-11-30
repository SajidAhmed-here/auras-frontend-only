import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** Set ALLOW_INDEXING=true when building the real public site; otherwise search engines are kept out. */
export default function robots(): MetadataRoute.Robots {
  const production = process.env.ALLOW_INDEXING === "true";
  return {
    rules: production ? [{ userAgent: "*", allow: "/" }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
