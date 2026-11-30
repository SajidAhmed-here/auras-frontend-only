"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x max-w-3xl">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-5 font-display text-[2.6rem] font-extrabold sm:text-[3.4rem]">
          This page could not be loaded right now.
        </h1>
        <p className="mt-6 text-lg text-ink-soft">
          It is a problem on our side, not yours. Please try again in a moment.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper hover:bg-accent"
          >
            Try again
          </button>
          <Link href="/" className="inline-flex min-h-12 items-center rounded-full border border-ink/25 px-6 font-semibold hover:border-ink">
            Go to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
