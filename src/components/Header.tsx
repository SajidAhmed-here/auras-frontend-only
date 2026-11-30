import type { Site } from "@/lib/types";

import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { ButtonLink } from "./ui";

export function Header({ site }: { site: Site }) {
  const links = site.navigation.header;
  return (
    <header className="site-header sticky top-0 z-40 border-b border-line/70 bg-paper">
      <div className="container-x flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Logo site={site} />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          <NavLinks links={links} />
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          {site.header_cta && (
            <div className="hidden sm:block">
              <ButtonLink button={site.header_cta} className="min-h-10 px-5 py-2 text-[0.9rem]" />
            </div>
          )}
          <MobileNav links={links} cta={site.header_cta} contactEmail={site.contact.email} />
        </div>
      </div>
    </header>
  );
}
