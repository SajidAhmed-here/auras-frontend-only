import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ServiceDetail } from "@/components/pageViews";
import { getService, getSite, serviceSlugs } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return serviceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [site, service] = await Promise.all([getSite(), getService(slug)]);
  if (!service) return {};
  return buildMetadata(site, service.path, service.seo, service.title);
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const [site, service] = await Promise.all([getSite(), getService(slug)]);
  if (!service) notFound();
  return <ServiceDetail service={service} site={site} />;
}
