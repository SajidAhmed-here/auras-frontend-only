"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavLink } from "@/lib/types";

import { cx } from "./ui";

export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({ links, variant = "desktop" }: { links: NavLink[]; variant?: "desktop" | "mobile" }) {
  const pathname = usePathname();
  return (
    <>
      {links.map((link) => {
        const active = !/^https?:/.test(link.href) && isActive(pathname, link.href);
        const className =
          variant === "desktop"
            ? cx(
                "relative rounded-full px-3.5 py-2 text-[0.93rem] font-semibold transition-colors hover:bg-ink/5",
                active ? "text-ink after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded after:bg-accent" : "text-ink-soft",
              )
            : cx(
                "flex items-center justify-between border-b border-line py-3.5 font-display text-[1.35rem] font-bold",
                active ? "text-accent" : "text-ink",
              );
        if (/^https?:/.test(link.href)) {
          return (
            <a key={link.href + link.label} href={link.href} className={className} target={link.new_tab ? "_blank" : undefined} rel={link.new_tab ? "noopener noreferrer" : undefined}>
              {link.label}
            </a>
          );
        }
        return (
          <Link key={link.href + link.label} href={link.href} className={className} aria-current={active ? "page" : undefined}>
            {link.label}
            {variant === "mobile" && <span aria-hidden="true" className="text-xl text-muted">→</span>}
          </Link>
        );
      })}
    </>
  );
}
