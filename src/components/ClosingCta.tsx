import type { Site } from "@/lib/types";

import { Cta } from "./Sections";

/** Site-wide closing call to action from Site settings; omitted when not configured. */
export function ClosingCta({ site, button }: { site: Site; button?: { label: string; href: string } }) {
  if (!site.cta) return null;
  return (
    <Cta
      section={{
        id: 0,
        tone: "ink",
        heading: site.cta.heading,
        body: site.cta.body ? `<p>${escapeHtml(site.cta.body)}</p>` : "",
        primary: button || site.cta.button,
        secondary: null,
      }}
    />
  );
}

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
