import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CmsPage, ContactModule } from "@/components/pageViews";
import { getPage, getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("contact")]);
  return buildMetadata(site, "/contact", page?.seo, "Contact");
}

/** ?service=<slug> pre-selects a service; the contact form reads it in the browser. */
export default async function ContactPage() {
  const [site, page] = await Promise.all([getSite(), getPage("contact")]);
  if (!page) notFound();
  return <CmsPage page={page} module={<ContactModule site={site} />} />;
}
