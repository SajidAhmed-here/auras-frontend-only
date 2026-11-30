import { Fragment, type ReactNode } from "react";

import type {
  CtaSection,
  FaqSection,
  FeatureGridSection,
  FeaturedSection,
  GallerySection,
  HeroSection,
  ImageTextSection,
  Page,
  RichTextSection,
  Section,
  TeamSection,
  TestimonialsSection,
} from "@/lib/types";

import { ProductCard, ServiceRow, WorkCard } from "./cards";
import { Faqs } from "./Faqs";
import { ButtonLink, Buttons, CmsImage, cx, Eyebrow, RichText } from "./ui";

const toneClass = {
  default: "",
  tinted: "bg-paper-deep",
  ink: "tone-ink bg-ink text-on-ink",
};

/** Shared vertical rhythm: compact on phones, a little more room on desktop. */
const SECTION_Y = "py-12 md:py-16";

function Shell({ section, children, className }: { section: Section; children: ReactNode; className?: string }) {
  return (
    <section
      aria-labelledby={section.heading ? `s-${section.id}` : undefined}
      className={cx(toneClass[section.tone] ?? "", SECTION_Y, className)}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}

function SectionHeading({ section, className }: { section: Section; className?: string }) {
  if (!section.heading) return null;
  return (
    <h2 id={`s-${section.id}`} className={cx("font-display text-[1.7rem] sm:text-[2.1rem] md:text-[2.5rem]", className)}>
      {section.heading}
    </h2>
  );
}

/** Editorial split: heading block on the left, intro text on the right. */
function SplitIntro({ section, action }: { section: Section; action?: ReactNode }) {
  return (
    <div className="grid gap-4 md:grid-cols-12 md:gap-10" data-reveal="">
      <div className="md:col-span-7">
        <Eyebrow>{section.eyebrow}</Eyebrow>
        <SectionHeading section={section} className="mt-3" />
      </div>
      {(section.body || action) && (
        <div className="flex flex-col gap-5 md:col-span-5 md:justify-end">
          <RichText html={section.body} />
          {action}
        </div>
      )}
    </div>
  );
}

/** Splits a headline into words so they can rise in one after another. */
function AnimatedHeading({ text, as: Tag, className }: { text?: string; as: "h1" | "h2"; className: string }) {
  if (!text) return null;
  const words = text.split(/\s+/);
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="hero-word" style={{ ["--i" as string]: i }}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

function Aura() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="aura -top-24 -left-20 size-[26rem] bg-[#d9cdfb]" />
      <div className="aura top-24 right-[-8rem] size-[22rem] bg-[#e6f7b5] [animation-delay:-6s]" />
      <div className="aura -bottom-32 left-1/3 size-[20rem] bg-[#f6c7e8] [animation-delay:-11s]" />
    </div>
  );
}

function Marquee({ tags }: { tags: string[] }) {
  const list = (duplicate: boolean) => (
    <ul className="flex shrink-0 items-center" {...(duplicate ? { "aria-hidden": true, "data-duplicate": "" } : {})}>
      {tags.map((tag, i) => (
        <li key={`${tag}-${i}`} className="flex items-center gap-6 pr-6 font-display text-lg font-semibold whitespace-nowrap md:text-xl">
          {tag}
          <span aria-hidden="true" className="text-lime">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap overflow-hidden border-y border-ink bg-ink py-3.5 text-on-ink" aria-label="What we build">
      <div className="marquee">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}

function Hero({ section, isFirst }: { section: HeroSection; isFirst: boolean }) {
  const Heading = isFirst ? "h1" : "h2";
  const onInk = section.tone === "ink";
  if (!section.image) {
    return (
      <section className={cx(toneClass[section.tone] ?? "", "relative isolate overflow-hidden pt-10 pb-8 md:pt-14 md:pb-10")}>
        <Aura />
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <div className="hero-fade" style={{ ["--d" as string]: "0s" }}>
                <Eyebrow>{section.eyebrow}</Eyebrow>
              </div>
              <AnimatedHeading
                as={Heading}
                text={section.heading}
                className="mt-4 font-display text-[2.1rem] leading-[1.06] font-extrabold sm:text-[2.8rem] md:text-[3.4rem]"
              />
            </div>
            {(section.body || section.primary || section.secondary) && (
              <div className="hero-fade md:col-span-4" style={{ ["--d" as string]: "0.35s" }}>
                <RichText html={section.body} />
                <Buttons primary={section.primary} secondary={section.secondary} onInk={onInk} className="mt-5" />
              </div>
            )}
          </div>
        </div>
        {section.tags.length > 0 && (
          <div className="mt-8">
            <Marquee tags={section.tags} />
          </div>
        )}
      </section>
    );
  }
  return (
    <section className={cx(toneClass[section.tone] ?? "", "relative isolate overflow-hidden")}>
      <Aura />
      <div className="container-x grid items-center gap-10 pt-8 pb-10 md:pt-12 md:pb-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <div className="hero-fade" style={{ ["--d" as string]: "0s" }}>
            <Eyebrow>{section.eyebrow}</Eyebrow>
          </div>
          <AnimatedHeading
            as={Heading}
            text={section.heading}
            className="mt-4 font-display text-[2.25rem] leading-[1.04] font-extrabold sm:text-[3rem] lg:text-[3.6rem]"
          />
          <div className="hero-fade" style={{ ["--d" as string]: "0.55s" }}>
            <RichText html={section.body} className="rich-lg mt-5 max-w-[34rem]" />
            <Buttons primary={section.primary} secondary={section.secondary} onInk={onInk} className="mt-7" />
          </div>
        </div>
        <div className="hero-fade relative lg:col-span-6 lg:pl-4" style={{ ["--d" as string]: "0.3s" }}>
          <div aria-hidden="true" className="absolute -inset-x-2 top-8 -bottom-4 rotate-2 rounded-[2rem] bg-accent lg:left-12" />
          <div className="float-slow relative overflow-hidden rounded-[1.75rem] border border-ink/10 bg-card shadow-[0_30px_60px_-30px_rgba(23,19,31,0.5)]">
            <CmsImage media={section.image} priority className="aspect-[16/11] w-full object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </div>
      {section.tags.length > 0 && <Marquee tags={section.tags} />}
    </section>
  );
}

function RichTextBlock({ section }: { section: RichTextSection }) {
  return (
    <Shell section={section}>
      <div className="grid gap-5 md:grid-cols-12 md:gap-10" data-reveal="">
        <div className="md:col-span-5">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          {section.heading && (
            <h2 id={`s-${section.id}`} className="mt-3 font-display text-[1.6rem] md:text-[2.1rem]">
              {section.heading}
            </h2>
          )}
        </div>
        <RichText html={section.body} className="rich-lg md:col-span-7" />
      </div>
    </Shell>
  );
}

function ImageText({ section }: { section: ImageTextSection }) {
  const left = section.image_position === "left";
  return (
    <Shell section={section}>
      <div className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
        {section.image && (
          <div className={cx("md:col-span-6", left ? "md:order-first" : "md:order-last md:col-start-7")} data-reveal="">
            <div className="lift overflow-hidden rounded-2xl border border-line bg-card">
              <CmsImage media={section.image} className="w-full object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          </div>
        )}
        <div className={cx("md:col-span-6", left ? "md:col-start-7 md:pl-4" : "md:col-start-1 md:row-start-1 md:pr-4")} data-reveal="">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <SectionHeading section={section} className="mt-3" />
          <RichText html={section.body} className="mt-4" />
          {section.primary && (
            <ButtonLink button={section.primary} variant={section.tone === "ink" ? "onInk" : "secondary"} className="mt-6" />
          )}
        </div>
      </div>
    </Shell>
  );
}

function FeatureGrid({ section }: { section: FeatureGridSection }) {
  const count = section.items.length;
  const cols = count === 3 || count >= 5 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  const onInk = section.tone === "ink";
  return (
    <Shell section={section}>
      <SplitIntro section={section} />
      <ol className={cx("mt-8 grid gap-4 sm:grid-cols-2", cols)} data-reveal-stagger="">
        {section.items.map((item, i) => (
          <li
            key={i}
            className={cx(
              "lift rounded-2xl border p-5 md:p-6",
              onInk ? "border-on-ink/15 bg-on-ink/5" : "border-line bg-card",
            )}
          >
            <span
              aria-hidden="true"
              className={cx(
                "inline-flex size-8 items-center justify-center rounded-full font-mono text-xs",
                onInk ? "bg-lime text-ink" : "bg-accent-soft text-accent",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-display text-[1.05rem] font-bold">{item.title}</h3>
            {item.text && <p className={cx("mt-2 text-[0.97rem]", onInk ? "text-on-ink-muted" : "text-ink-soft")}>{item.text}</p>}
            {item.link && <ButtonLink button={item.link} variant="secondary" className="mt-4 min-h-10 px-4 py-2 text-sm" />}
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function Gallery({ section }: { section: GallerySection }) {
  return (
    <Shell section={section}>
      <SplitIntro section={section} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2" data-reveal-stagger="">
        {section.items.map((item, i) => (
          <figure key={i} className={cx(i % 3 === 0 && "sm:col-span-2")}>
            <div className="overflow-hidden rounded-2xl border border-line bg-card">
              <CmsImage media={item.image} className="w-full object-cover" sizes="(min-width: 640px) 50vw, 100vw" />
            </div>
            {(item.caption || item.image.caption) && (
              <figcaption className="mt-2 text-sm text-muted">{item.caption || item.image.caption}</figcaption>
            )}
          </figure>
        ))}
      </div>
    </Shell>
  );
}

function FaqBlock({ section }: { section: FaqSection }) {
  return (
    <Shell section={section}>
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4" data-reveal="">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <SectionHeading section={section} className="mt-3" />
          <RichText html={section.body} className="mt-4" />
        </div>
        <div className="md:col-span-8" data-reveal="">
          <Faqs faqs={section.entries} />
        </div>
      </div>
    </Shell>
  );
}

function Featured({ section }: { section: FeaturedSection }) {
  const action = section.primary ? (
    <ButtonLink button={section.primary} variant={section.tone === "ink" ? "onInkSecondary" : "secondary"} className="self-start" />
  ) : null;
  if (section.kind === "featured_services") {
    return (
      <Shell section={section}>
        <SplitIntro section={section} action={action} />
        <ol className="mt-6 border-b border-line" data-reveal-stagger="">
          {section.entries.map((card, i) => (
            <ServiceRow key={card.id} card={card} index={i} />
          ))}
        </ol>
      </Shell>
    );
  }
  if (section.kind === "featured_work") {
    return (
      <Shell section={section}>
        <SplitIntro section={section} action={action} />
        <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2" data-reveal-stagger="">
          {section.entries.map((card, i) => (
            <WorkCard key={card.id} card={card} large={i === 0 && section.entries.length % 2 === 1} />
          ))}
        </div>
      </Shell>
    );
  }
  return (
    <Shell section={section}>
      <SplitIntro section={section} action={action} />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger="">
        {section.entries.map((card) => (
          <ProductCard key={card.id} card={card} />
        ))}
      </div>
    </Shell>
  );
}

function Team({ section }: { section: TeamSection }) {
  return (
    <Shell section={section}>
      <SplitIntro section={section} />
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3" data-reveal-stagger="">
        {section.entries.map((member) => (
          <li key={member.id}>
            {member.photo && (
              <div className="overflow-hidden rounded-2xl border border-line bg-card">
                <CmsImage media={member.photo} className="aspect-[4/5] w-full object-cover" sizes="(min-width: 1024px) 33vw, 50vw" />
              </div>
            )}
            <h3 className="mt-4 font-display text-lg font-bold">{member.name}</h3>
            <p className="font-mono text-xs tracking-wide text-muted uppercase">{member.role}</p>
            {member.bio && <p className="mt-2 text-ink-soft">{member.bio}</p>}
            {member.profile_url && (
              <a href={member.profile_url} target="_blank" rel="noopener noreferrer" className="link-arrow mt-2 text-accent">
                Profile<span className="sr-only"> of {member.name} (opens in a new tab)</span> <span aria-hidden="true">↗</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Shell>
  );
}

export function TestimonialList({ entries }: { entries: TestimonialsSection["entries"] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2" data-reveal-stagger="">
      {entries.map((t) => (
        <figure key={t.id} className="rounded-2xl border border-line bg-card p-6 md:p-7">
          <blockquote className="font-display text-[1.15rem] leading-snug font-semibold text-ink">“{t.quote}”</blockquote>
          <figcaption className="mt-5 text-sm text-ink-soft">
            <span className="font-semibold text-ink">{t.author}</span>
            {(t.title || t.company) && <span>, {[t.title, t.company].filter(Boolean).join(", ")}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Testimonials({ section }: { section: TestimonialsSection }) {
  return (
    <Shell section={section}>
      <SplitIntro section={section} />
      <div className="mt-8">
        <TestimonialList entries={section.entries} />
      </div>
    </Shell>
  );
}

export function Cta({ section }: { section: Pick<CtaSection, "id" | "eyebrow" | "heading" | "body" | "primary" | "secondary" | "tone"> }) {
  const onInk = section.tone === "ink";
  return (
    <section aria-labelledby={`s-${section.id}`} className={cx(toneClass[section.tone] ?? "", "relative isolate overflow-hidden", SECTION_Y)}>
      {onInk && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="aura -right-24 -bottom-40 size-[24rem] bg-accent opacity-60" />
          <div className="aura -top-40 left-1/4 size-[18rem] bg-[#5a7a12] opacity-40 [animation-delay:-8s]" />
        </div>
      )}
      <div className="container-x grid gap-6 md:grid-cols-12 md:items-end" data-reveal="">
        <div className="md:col-span-8">
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 id={`s-${section.id}`} className="mt-3 font-display text-[1.9rem] font-extrabold sm:text-[2.5rem] md:text-[3rem]">
            {section.heading}
          </h2>
          <RichText html={section.body} className="rich-lg mt-4" />
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Buttons primary={section.primary} secondary={section.secondary} onInk={onInk} />
        </div>
      </div>
    </section>
  );
}

export function SectionView({ section, isFirst }: { section: Section; isFirst: boolean }) {
  switch (section.kind) {
    case "hero":
      return <Hero section={section} isFirst={isFirst} />;
    case "rich_text":
      return <RichTextBlock section={section} />;
    case "image_text":
      return <ImageText section={section} />;
    case "feature_grid":
      return <FeatureGrid section={section} />;
    case "gallery":
      return <Gallery section={section} />;
    case "faq":
      return <FaqBlock section={section} />;
    case "featured_services":
    case "featured_work":
    case "featured_products":
      return <Featured section={section} />;
    case "team":
      return <Team section={section} />;
    case "testimonials":
      return <Testimonials section={section} />;
    case "cta":
      return <Cta section={section} />;
    default:
      return null;
  }
}

/**
 * Renders a CMS page. Built-in pages (services, work, products, contact)
 * pass their module (listing or form), which is placed after the first section.
 */
export function PageSections({ page, module }: { page: Page; module?: ReactNode }) {
  const sections = page.sections;
  const firstIsHero = sections[0]?.kind === "hero";
  return (
    <>
      {!firstIsHero && <h1 className="sr-only">{page.title}</h1>}
      {sections.length === 0 && module}
      {sections.map((section, i) => (
        <div key={section.id}>
          <SectionView section={section} isFirst={i === 0} />
          {i === 0 && module}
        </div>
      ))}
    </>
  );
}
