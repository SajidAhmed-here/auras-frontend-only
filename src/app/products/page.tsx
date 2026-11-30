import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { FilteredProductGrid } from "@/components/FilteredGrids";
import { CmsPage, ProductGrid } from "@/components/pageViews";
import { getPage, getProducts, getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("products")]);
  return buildMetadata(site, "/products", page?.seo, "Products");
}

export default async function ProductsPage() {
  const [page, all] = await Promise.all([getPage("products"), getProducts()]);
  if (!page) notFound();
  const products = all?.results ?? [];
  const categories = all?.categories ?? [];
  return (
    <CmsPage
      page={page}
      module={
        <Suspense fallback={<ProductGrid products={products} categories={categories} active={null} />}>
          <FilteredProductGrid products={products} categories={categories} />
        </Suspense>
      }
    />
  );
}
