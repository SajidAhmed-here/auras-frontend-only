import type { Faq } from "@/lib/types";

import { RichText } from "./ui";

/** Native disclosure widgets: keyboard and screen-reader accessible without JavaScript. */
export function Faqs({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-b border-current/15">
      {faqs.map((faq) => (
        <details key={faq.id} className="group border-t border-current/15">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 font-display text-[1rem] font-semibold [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-current/25 text-lg transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <RichText html={faq.answer} className="pb-5 motion-safe:animate-rise" />
        </details>
      ))}
    </div>
  );
}
