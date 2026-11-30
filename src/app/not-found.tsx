import Link from "next/link";

import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="eyebrow">Error 404</p>
          <h1 className="mt-5 font-display text-[2.8rem] font-extrabold sm:text-[3.8rem]">
            This page has drifted off.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            The link may be old, or the page may have moved. Here are a few places worth trying instead.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink button={{ label: "Go to the homepage", href: "/" }} />
            <ButtonLink button={{ label: "Contact us", href: "/contact" }} variant="secondary" arrow={false} />
          </div>
        </div>
        <nav aria-label="Popular pages" className="md:col-span-4 md:col-start-9">
          <ul className="border-b border-line">
            {[
              ["Services", "/services"],
              ["Work", "/work"],
              ["Products", "/products"],
              ["About", "/about"],
            ].map(([label, href]) => (
              <li key={href} className="border-t border-line">
                <Link href={href} className="flex items-center justify-between py-4 font-display text-xl font-bold hover:text-accent">
                  {label} <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
