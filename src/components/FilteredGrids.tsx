"use client";

import { useSearchParams } from "next/navigation";

import type { Card, Category } from "@/lib/types";

import { ProductGrid, WorkGrid } from "./grids";

/**
 * Category filters (?category=...) run in the browser, because a static site
 * has no server to read the query string. Without JavaScript, or before it
 * loads, the full unfiltered list is shown.
 */
function useCategory(categories: Category[]) {
  const raw = useSearchParams().get("category");
  return raw && categories.some((c) => c.slug === raw) ? raw : null;
}

function inCategory(card: Card, slug: string) {
  return (card.categories ?? []).some((c) => (typeof c === "string" ? c === slug : c.slug === slug));
}

export function FilteredWorkGrid({ projects, categories }: { projects: Card[]; categories: Category[] }) {
  const active = useCategory(categories);
  const shown = active ? projects.filter((p) => inCategory(p, active)) : projects;
  return <WorkGrid projects={shown} categories={categories} active={active} />;
}

export function FilteredProductGrid({ products, categories }: { products: Card[]; categories: Category[] }) {
  const active = useCategory(categories);
  const shown = active ? products.filter((p) => inCategory(p, active)) : products;
  return <ProductGrid products={shown} categories={categories} active={active} />;
}
