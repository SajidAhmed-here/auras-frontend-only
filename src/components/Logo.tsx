import Image from "next/image";
import Link from "next/link";

import type { Site } from "@/lib/types";

export function Logo({ site }: { site: Site }) {
  const style = site.header_logo_style;
  const mark = site.logo_mark;
  const full = site.logo;
  return (
    <Link href="/" className="logo-mark flex min-w-0 items-center gap-2 rounded-lg sm:gap-2.5" aria-label={`${site.name} — home`}>
      {style === "full_logo" && full ? (
        <Image src={full.url} alt="" width={full.width || 160} height={full.height || 200} className="h-12 w-auto" priority />
      ) : (
        <>
          {style === "mark_and_name" && mark && (
            <Image
              src={mark.url}
              alt=""
              width={mark.width || 64}
              height={mark.height || 64}
              className="size-9 shrink-0 sm:size-11"
              priority
            />
          )}
          <span className="truncate font-display text-[0.95rem] leading-none font-bold tracking-tight sm:text-[1.08rem]">
            {site.name}
          </span>
        </>
      )}
    </Link>
  );
}
