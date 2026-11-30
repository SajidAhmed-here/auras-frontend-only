import type { ReactNode } from "react";

/**
 * Layout for the legal documents (privacy policy, terms of use). These pages
 * are reachable by URL only; nothing in the site navigation links to them.
 */
export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: { id: string; title: string; body: ReactNode }[];
}) {
  return (
    <article className="py-16 md:py-24">
      <div className="container-x">
        <header className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 font-display text-[2.4rem] leading-[1.05] font-extrabold sm:text-[3.2rem]">{title}</h1>
          <p className="mt-5 text-sm text-muted">Last updated: {updated}</p>
          <div className="rich rich-lg mt-6 text-ink-soft">{intro}</div>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <nav aria-label="On this page" className="lg:col-span-4">
            <div className="rounded-2xl border border-line bg-card p-6 lg:sticky lg:top-24">
              <p className="text-sm font-semibold text-ink">On this page</p>
              <ol className="mt-3 space-y-2 text-[0.95rem] text-ink-soft">
                {sections.map((s, i) => (
                  <li key={s.id} className="flex gap-2">
                    <span className="w-6 shrink-0 text-muted tabular-nums">{i + 1}.</span>
                    <a href={`#${s.id}`} className="hover:text-accent hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="max-w-3xl lg:col-span-8">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 className="font-display text-[1.6rem] font-bold">
                  <span className="mr-2 text-muted">{i + 1}.</span>
                  {s.title}
                </h2>
                <div className="rich mt-5">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

/** External link that opens in a new tab. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export const CONTACT_EMAIL = "aurasproduction@gmail.com";
export const UPDATED = "30 November 2026";

/** Apps covered by these documents. */
export const GAMES = ["Ludo Blitz", "Bright Chess", "Globe Tycoon", "FlipQuest"];
export const KIDS_APPS = ["Pop & Learn", "Hungry Monsters", "Starry Dots", "Color Splash Kids"];
export const EXTENSION = "Pause & Verify";

export const LINKS = {
  googlePrivacy: "https://policies.google.com/privacy",
  googleTerms: "https://policies.google.com/terms",
  googlePartnerSites: "https://policies.google.com/technologies/partner-sites",
  googleAdsTech: "https://policies.google.com/technologies/ads",
  myAdCenter: "https://myadcenter.google.com/",
  admobPolicies: "https://support.google.com/admob/answer/2753860",
  admobChildTreatment: "https://support.google.com/admob/answer/6219315",
  euConsentPolicy: "https://www.google.com/about/company/user-consent-policy/",
  advertisingId: "https://support.google.com/googleplay/answer/3405269",
  playTerms: "https://play.google.com/about/play-terms/",
  playDeveloperPolicy: "https://play.google.com/about/developer-content-policy/",
  playFamilies: "https://support.google.com/googleplay/android-developer/answer/9893335",
  playFamiliesAdsSdks: "https://support.google.com/googleplay/android-developer/answer/9900633",
  chromeLimitedUse: "https://developer.chrome.com/docs/webstore/program-policies/limited-use",
  chromePolicies: "https://developer.chrome.com/docs/webstore/program-policies/policies",
  huggingFacePrivacy: "https://huggingface.co/privacy",
  metaPrivacy: "https://www.facebook.com/privacy/policy/",
  coppa: "https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa",
  gdpr: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
};
