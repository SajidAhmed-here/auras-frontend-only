import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { FilteredWorkGrid } from "@/components/FilteredGrids";
import { CmsPage, WorkGrid } from "@/components/pageViews";
import { getPage, getProjects, getSite } from "@/lib/api";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [site, page] = await Promise.all([getSite(), getPage("work")]);
  return buildMetadata(site, "/work", page?.seo, "Work");
}

export default async function WorkPage() {
  const [page, all] = await Promise.all([getPage("work"), getProjects()]);
  if (!page) notFound();
  const projects = all?.results ?? [];
  const categories = all?.categories ?? [];
  return (
    <CmsPage
      page={page}
      module={
        <Suspense fallback={<WorkGrid projects={projects} categories={categories} active={null} />}>
          <FilteredWorkGrid projects={projects} categories={categories} />
        </Suspense>
      }
    />
  );
}
