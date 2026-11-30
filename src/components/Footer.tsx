import Image from "next/image";
import Link from "next/link";

import type { Site } from "@/lib/types";

import { SmartLink } from "./ui";

export function Footer({ site }: { site: Site }) {
  const { legal } = site.navigation;
  const footer = site.footer;
  const { email, phone, location } = site.contact;
  const hasContact = Boolean(email || phone || location || site.social.length);
  return (
    <footer className="mt-auto border-t border-line bg-paper-deep">
      {email && (
        <div className="border-b border-line">
          <div className="container-x flex flex-col gap-3 py-8 md:flex-row md:items-center md:justify-between md:py-10">
            <p className="font-display text-xl font-bold md:text-2xl">Have a project in mind?</p>
            <a
              href={`mailto:${email}`}
              className="group inline-flex items-center gap-3 font-display text-lg font-bold break-all text-accent md:text-2xl"
            >
              {email}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      )}
      <div className="container-x grid gap-10 py-10 md:grid-cols-12 md:py-12">
        <div className="md:col-span-5">
          <Link href="/" className="inline-block rounded-lg" aria-label={`${site.name} — home`}>
            {site.logo ? (
              <Image src={site.logo.url} alt={site.logo.alt || site.name} width={site.logo.width || 300} height={site.logo.height || 380} className="h-24 w-auto transition-transform duration-300 hover:-rotate-3" />
            ) : (
              <span className="font-display text-2xl font-extrabold">{site.name}</span>
            )}
          </Link>
          {footer.blurb && <p className="mt-4 max-w-md text-[0.95rem] text-ink-soft">{footer.blurb}</p>}
        </div>

        {site.navigation.footer.length > 0 && (
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">Explore</h2>
            <ul className="mt-3 space-y-2">
              {site.navigation.footer.map((link) => (
                <li key={link.href + link.label}>
                  <SmartLink href={link.href} newTab={link.new_tab} className="font-medium hover:text-accent">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {hasContact && (
          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-medium tracking-[0.08em] text-muted uppercase">Contact</h2>
            <ul className="mt-4 space-y-2.5">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="font-medium break-all hover:text-accent">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="font-medium hover:text-accent">
                    {phone}
                  </a>
                </li>
              )}
              {location && <li className="text-ink-soft">{location}</li>}
              {site.social.map((social) => (
                <li key={social.href}>
                  <SmartLink href={social.href} className="font-medium hover:text-accent">
                    {social.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-3 py-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          {footer.note && <p>{footer.note}</p>}
          {legal.length > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legal.map((link) => (
                <li key={link.href}>
                  <SmartLink href={link.href} className="hover:text-ink">
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
