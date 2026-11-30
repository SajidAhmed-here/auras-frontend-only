import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/pageViews";
import { getProduct, getSite, productSlugs } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return productSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [site, product] = await Promise.all([getSite(), getProduct(slug)]);
  if (!product) return {};
  return buildMetadata(site, product.path, product.seo, product.title);
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const [site, product] = await Promise.all([getSite(), getProduct(slug)]);
  if (!product) notFound();
  return <ProductDetail product={product} site={site} />;
}
