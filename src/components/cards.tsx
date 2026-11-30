import Link from "next/link";

import type { Card, Category } from "@/lib/types";

import { Badge, CmsImage, cx } from "./ui";

function categoryNames(card: Card): string[] {
  return (card.categories || []).map((c) => (typeof c === "string" ? c : (c as Category).name));
}

export function ServiceRow({ card, index }: { card: Card; index: number }) {
  return (
    <li className="group border-t border-line">
      <Link
        href={card.path}
        className="row-sweep grid gap-x-6 gap-y-1 py-4 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.25fr)_auto] md:items-center md:py-5"
      >
        <span aria-hidden="true" className="font-mono text-xs text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="font-display text-[1.2rem] font-bold transition-colors group-hover:text-accent md:text-[1.35rem]">
          {card.title}
        </h3>
        <p className="max-w-xl text-[0.97rem] text-ink-soft">{card.summary}</p>
        <span
          aria-hidden="true"
          className="hidden size-10 items-center justify-center rounded-full border border-ink/20 text-lg transition-all duration-300 group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white md:inline-flex"
        >
          →
        </span>
      </Link>
    </li>
  );
}

export function WorkCard({ card, large = false, headingLevel = "h3" }: { card: Card; large?: boolean; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const cats = categoryNames(card);
  return (
    <article className={cx("group relative flex flex-col", large && "md:col-span-2")}>
      <div className="lift relative overflow-hidden rounded-2xl border border-line bg-card">
        {card.image ? (
          <CmsImage
            media={card.image}
            className={cx(
              "w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]",
              large ? "aspect-[16/8]" : "aspect-[4/3]",
            )}
            sizes={large ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          />
        ) : (
          <div className={cx("bg-paper-deep", large ? "aspect-[16/8]" : "aspect-[4/3]")} />
        )}
        {card.is_concept && (
          <span className="absolute top-3 left-3">
            <Badge tone="concept">Concept</Badge>
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.7rem] tracking-wide text-muted uppercase">
        {cats.slice(0, 3).map((name) => (
          <span key={name}>{name}</span>
        ))}
        {card.year ? <span>{card.year}</span> : null}
      </div>
      <Heading className={cx("mt-1.5 font-display font-bold", large ? "text-[1.45rem]" : "text-[1.15rem]")}>
        <Link href={card.path} className="after:absolute after:inset-0 group-hover:text-accent">
          {card.title}
        </Link>
      </Heading>
      <p className="mt-1.5 max-w-xl text-[0.97rem] text-ink-soft">{card.summary}</p>
    </article>
  );
}

export function ProductCard({ card, headingLevel = "h3" }: { card: Card; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="lift group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card">
      {card.image && (
        <div className="overflow-hidden border-b border-line">
          <CmsImage
            media={card.image}
            className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3">
          {card.icon && <CmsImage media={card.icon} className="size-11 shrink-0 rounded-xl border border-line object-cover" />}
          <div className="min-w-0">
            <Heading className="font-display text-[1.1rem] font-bold">
              <Link href={card.path} className="after:absolute after:inset-0 group-hover:text-accent">
                {card.title}
              </Link>
            </Heading>
            {card.tagline && <p className="truncate text-sm text-ink-soft">{card.tagline}</p>}
          </div>
        </div>
        <p className="mt-3 text-[0.95rem] text-ink-soft">{card.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-4">
          {card.is_concept && <Badge tone="concept">Concept</Badge>}
          {card.status_label && card.status !== "concept" && <Badge tone="accent">{card.status_label}</Badge>}
          {(card.platforms || []).slice(0, 3).map((p) => (
            <Badge key={p}>{p}</Badge>
          ))}
        </div>
      </div>
    </article>
  );
}
