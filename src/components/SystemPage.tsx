import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPage, getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

import { CmsPage } from "./pageViews";

/** Shared implementation for built-in pages that are pure CMS sections (about, privacy, terms). */
export function systemPage(key: string) {
  async function generateMetadata(): Promise<Metadata> {
    const [site, page] = await Promise.all([getSite(), getPage(key)]);
    if (!page) return {};
    return buildMetadata(site, `/${key}`, page.seo, page.title);
  }

  async function Page() {
    const page = await getPage(key);
    if (!page) notFound();
    return <CmsPage page={page} />;
  }

  return { generateMetadata, Page };
}
