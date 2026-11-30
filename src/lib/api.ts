import "server-only";

import { cache } from "react";

import raw from "@/content/content.json";

import type { Card, CardList, Page, Product, Project, Service, Site } from "./types";

/**
 * Static content source.
 *
 * All text and images live in this repository: src/content/content.json and
 * public/media/. Pages are rendered once at build time (next build), so the
 * output in out/ is plain HTML that any static host can serve.
 *
 * To change the site, edit content.json (or replace an image in public/media/)
 * and rebuild.
 */

type Content = {
  site: Site;
  pages: Record<string, Page>;
  service_list: CardList;
  services: Record<string, Service>;
  project_list: CardList;
  projects: Record<string, Project>;
  product_list: CardList;
  products: Record<string, Product>;
  sitemap: { results: { path: string; lastmod: string | null }[] };
};

/**
 * GitHub Pages serves a project site under /<repository>/. Next.js adds the
 * base path to links, but not to image URLs that come from content, so those
 * get it here.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

function withBasePath<T>(value: T): T {
  if (!BASE_PATH) return value;
  return JSON.parse(
    JSON.stringify(value).replace(/"(\/media\/[^"]*)"/g, (_m, path: string) => JSON.stringify(BASE_PATH + path)),
  ) as T;
}

const content = withBasePath(raw as unknown as Content);

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

function hasCategory(card: Card, slug: string) {
  return (card.categories ?? []).some((c) => (typeof c === "string" ? c === slug : c.slug === slug));
}

function filtered(list: CardList, category?: string): CardList {
  if (!category) return list;
  return { ...list, active_category: category, results: list.results.filter((c) => hasCategory(c, category)) };
}

export const getSite = cache(async () => content.site);
export const getPage = cache(async (slug: string) => content.pages[slug] ?? null);
export const getServices = cache(async () => content.service_list);
export const getService = cache(async (slug: string) => content.services[slug] ?? null);
export const getProjects = cache(async (category?: string) => filtered(content.project_list, category));
export const getProject = cache(async (slug: string) => content.projects[slug] ?? null);
export const getProducts = cache(async (category?: string) => filtered(content.product_list, category));
export const getProduct = cache(async (slug: string) => content.products[slug] ?? null);
export const getSitemap = async () => content.sitemap;

/** Slugs for pre-rendering the detail pages. */
export const serviceSlugs = () => Object.keys(content.services);
export const projectSlugs = () => Object.keys(content.projects);
export const productSlugs = () => Object.keys(content.products);
