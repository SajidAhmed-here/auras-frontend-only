import Link from "next/link";

import type { Card, Category } from "@/lib/types";

import { ProductCard, WorkCard } from "./cards";
import { ButtonLink, cx } from "./ui";

export function WorkGrid({
  projects,
  categories,
  active,
}: {
  projects: Card[];
  categories: Category[];
  active: string | null;
}) {
  const activeCategory = categories.find((c) => c.slug === active);
  return (
    <section aria-labelledby="work-grid-title" className="pb-12 md:pb-16">
      <div className="container-x">
        <h2 id="work-grid-title" className="sr-only">
          {activeCategory ? `Work in ${activeCategory.name}` : "All work"}
        </h2>
        {categories.length > 1 && (
          <nav aria-label="Filter work by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap">
            <FilterChip href="/work" label="All" active={!active} />
            {categories.map((c) => (
              <FilterChip key={c.slug} href={`/work?category=${c.slug}`} label={c.name} active={active === c.slug} />
            ))}
          </nav>
        )}
        <p className="mt-4 text-sm text-muted" aria-live="polite">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
          {activeCategory ? ` in ${activeCategory.name}` : ""}
        </p>
        {projects.length ? (
          <div className="mt-5 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3" data-reveal-stagger="">
            {projects.map((card) => (
              <WorkCard key={card.id} card={card} headingLevel="h3" />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-ink/25 p-10 text-center">
            <p className="font-display text-xl font-bold">No projects in this category yet</p>
            <p className="mt-2 text-ink-soft">Try another category, or tell us what you are planning.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink button={{ label: "Show all work", href: "/work" }} variant="secondary" arrow={false} />
              <ButtonLink button={{ label: "Start a project", href: "/contact" }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FilterChip({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "page" : undefined}
      className={cx(
        "inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-[0.92rem] font-medium whitespace-nowrap transition-colors",
        active ? "border-ink bg-ink text-paper" : "border-ink/20 bg-card text-ink-soft hover:border-ink hover:text-ink",
      )}
    >
      {label}
    </Link>
  );
}

export function ProductGrid({
  products,
  categories = [],
  active = null,
}: {
  products: Card[];
  categories?: Category[];
  active?: string | null;
}) {
  const activeCategory = categories.find((c) => c.slug === active);
  return (
    <section aria-label="Products" className="pb-12 md:pb-16">
      <div className="container-x">
        {categories.length > 1 && (
          <nav aria-label="Filter products by category" className="-mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-2 sm:flex-wrap">
            <FilterChip href="/products" label="All" active={!active} />
            {categories.map((c) => (
              <FilterChip key={c.slug} href={`/products?category=${c.slug}`} label={c.name} active={active === c.slug} />
            ))}
          </nav>
        )}
        {activeCategory && (
          <p className="mb-4 text-sm text-muted" aria-live="polite">
            {products.length} {products.length === 1 ? "product" : "products"} in {activeCategory.name}
          </p>
        )}
        {products.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger="">
            {products.map((card) => (
              <ProductCard key={card.id} card={card} headingLevel="h2" />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-ink/25 p-10 text-center">
            <p className="font-display text-xl font-bold">Our first products are on the way</p>
            <p className="mt-2 text-ink-soft">In the meantime, see the work we do for clients.</p>
            <ButtonLink button={{ label: "Browse work", href: "/work" }} variant="secondary" className="mt-6" />
          </div>
        )}
      </div>
    </section>
  );
}
