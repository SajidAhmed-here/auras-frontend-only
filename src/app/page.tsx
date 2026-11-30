import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CmsPage } from "@/components/pageViews";
import { getPage, getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("home")]);
  // The homepage uses the site-wide search title unless the page sets its own.
  const seo = page?.seo && page.seo.title === page.title ? { ...page.seo, title: site.seo.title } : page?.seo;
  return buildMetadata(site, "/", seo, site.seo.title);
}

export default async function HomePage() {
  const page = await getPage("home");
  if (!page) notFound();
  return <CmsPage page={page} />;
}
