"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import type { LinkButton, NavLink } from "@/lib/types";

import { NavLinks } from "./NavLinks";
import { ButtonLink } from "./ui";

export function MobileNav({ links, cta, contactEmail }: { links: NavLink[]; cta: LinkButton | null; contactEmail: string }) {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState<string | null>(null);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close the menu after navigating.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key === "Tab" && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
        );
        const all = [buttonRef.current!, ...focusables];
        const first = all[0];
        const last = all[all.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
        className="relative z-50 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/20 bg-card px-3.5 text-[0.9rem] font-semibold"
      >
        <span aria-hidden="true" className="relative block h-3 w-4">
          <span className={`absolute left-0 h-0.5 w-4 rounded bg-ink transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute top-1.5 left-0 h-0.5 w-4 rounded bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 h-0.5 w-4 rounded bg-ink transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
        {open ? "Close" : "Menu"}
      </button>
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-line bg-paper motion-safe:animate-rise"
      >
        <nav aria-label="Main" className="container-x flex flex-col pt-4 pb-10">
          <NavLinks links={links} variant="mobile" />
          {cta && <ButtonLink button={cta} className="mt-8 w-full" />}
          {contactEmail && (
            <a href={`mailto:${contactEmail}`} className="mt-6 text-center text-ink-soft underline underline-offset-4">
              {contactEmail}
            </a>
          )}
        </nav>
      </div>
    </div>
  );
}
