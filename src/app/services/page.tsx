import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CmsPage, ServiceCatalog } from "@/components/pageViews";
import { getPage, getServices, getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("services")]);
  return buildMetadata(site, "/services", page?.seo, "Services");
}

export default async function ServicesPage() {
  const [page, services] = await Promise.all([getPage("services"), getServices()]);
  if (!page) notFound();
  return <CmsPage page={page} module={<ServiceCatalog services={services?.results ?? []} />} />;
}
