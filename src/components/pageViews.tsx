import Link from "next/link";

import type { Card, Page, Product, Project, Service, Site } from "@/lib/types";

import { ServiceRow, WorkCard } from "./cards";
import { ClosingCta } from "./ClosingCta";
import { ContactFormWithUrlService } from "./ContactForm";
import { Faqs } from "./Faqs";
import { PageSections, TestimonialList } from "./Sections";
import { Badge, ButtonLink, CmsImage, cx, Eyebrow, RichText } from "./ui";

/* ---------------------------------------------------------------- modules */

export function ServiceCatalog({ services }: { services: Card[] }) {
  if (!services.length) return null;
  return (
    <section aria-label="Services" className="pb-12 md:pb-16">
      <div className="container-x">
        <ol className="border-b border-line" data-reveal-stagger="">
          {services.map((card, i) => (
            <ServiceRow key={card.id} card={card} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export { ProductGrid, WorkGrid } from "./grids";

export function ContactModule({ site }: { site: Site }) {
  const { email, phone, location } = site.contact;
  return (
    <section aria-labelledby="contact-form-title" className="pb-12 md:pb-16">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="contact-form-title" className="sr-only">
            Contact form
          </h2>
          <div className="rounded-3xl border border-line bg-card p-6 sm:p-8 md:p-10">
            <ContactFormWithUrlService
              services={site.contact_form.services}
              budgets={site.contact_form.budgets}
              contactEmail={email}
              successText={site.contact_form.success_message}
            />
          </div>
        </div>
        {(email || phone || location || site.social.length > 0) && (
          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Other ways to reach us">
            <Eyebrow>Other ways to reach us</Eyebrow>
            <dl className="mt-6 space-y-6">
              {email && (
                <div>
                  <dt className="text-sm text-muted">Email</dt>
                  <dd>
                    <a href={`mailto:${email}`} className="font-display text-xl font-bold break-all hover:text-accent">
                      {email}
                    </a>
                  </dd>
                </div>
              )}
              {phone && (
                <div>
                  <dt className="text-sm text-muted">Phone</dt>
                  <dd>
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="font-display text-xl font-bold hover:text-accent">
                      {phone}
                    </a>
                  </dd>
                </div>
              )}
              {location && (
                <div>
                  <dt className="text-sm text-muted">Based in</dt>
                  <dd className="font-display text-xl font-bold">{location}</dd>
                </div>
              )}
              {site.social.length > 0 && (
                <div>
                  <dt className="text-sm text-muted">Elsewhere</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                    {site.social.map((s) => (
                      <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline-offset-4 hover:underline">
                        {s.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- shared detail parts */

function DetailAura() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="aura -top-32 right-[-6rem] size-[24rem] bg-[#d9cdfb]" />
      <div className="aura -bottom-40 left-[-4rem] size-[18rem] bg-[#e6f7b5] [animation-delay:-7s]" />
    </div>
  );
}

function DetailHeader({
  eyebrow,
  title,
  summary,
  badges,
  children,
}: {
  eyebrow: string;
  title: string;
  summary: string;
  badges?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden pt-10 pb-8 md:pt-14 md:pb-10">
      <DetailAura />
      <div className="container-x">
        <div className="flex flex-wrap items-center gap-3">
          <Eyebrow>{eyebrow}</Eyebrow>
          {badges}
        </div>
        <h1 className="mt-4 max-w-4xl font-display text-[2rem] font-extrabold motion-safe:animate-rise sm:text-[2.6rem] md:text-[3.2rem]">
          {title}
        </h1>
        <div className="mt-5 grid gap-6 md:grid-cols-12">
          <p className="text-lg leading-relaxed text-ink-soft md:col-span-8">{summary}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

function Block({ label, children, id }: { label: string; children: React.ReactNode; id: string }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-8 md:py-10" data-reveal="">
      <div className="grid gap-4 md:grid-cols-12 md:gap-10">
        <h2 id={id} className="font-display text-[1.3rem] font-bold md:col-span-4">
          {label}
        </h2>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function ListItems({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2" data-reveal-stagger="">
      {items.map((item) => (
        <li key={item.title} className="lift rounded-2xl border border-line bg-card p-5">
          <h3 className="font-display text-[1rem] font-bold">{item.title}</h3>
          {item.text && <p className="mt-2 text-ink-soft">{item.text}</p>}
        </li>
      ))}
    </ul>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-ink/15 bg-card px-3.5 py-1.5 text-sm font-medium text-ink-soft">
          {t}
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- detail pages */

export function ServiceDetail({ service, site }: { service: Service; site: Site }) {
  const contactHref = `/contact?service=${encodeURIComponent(service.slug)}`;
  return (
    <>
      <DetailHeader eyebrow="Service" title={service.title} summary={service.summary}>
        <div className="mt-6">
          <div>
            <ButtonLink button={{ label: "Discuss your project", href: contactHref }} />
          </div>
        </div>
      </DetailHeader>
      {service.image && (
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <CmsImage media={service.image} priority className="aspect-[16/7] w-full object-cover" sizes="100vw" />
          </div>
        </div>
      )}
      <div className="container-x mt-8">
        {service.capabilities.length > 0 && (
          <Block label="What we build" id="capabilities">
            <ListItems items={service.capabilities} />
          </Block>
        )}
        {service.overview && (
          <Block label="Overview" id="overview">
            <RichText html={service.overview} className="rich-lg" />
          </Block>
        )}
        {service.approach && (
          <Block label="How we work" id="approach">
            <RichText html={service.approach} className="rich-lg" />
          </Block>
        )}
        {service.technologies.length > 0 && (
          <Block label="Typical tools" id="tools">
            <Chips items={service.technologies} />
          </Block>
        )}
      </div>
      {service.related_work.length > 0 && (
        <section aria-labelledby="related-work" className="bg-paper-deep py-12 md:py-16">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-work" className="font-display text-[1.6rem] font-bold md:text-[2rem]">
                Related work
              </h2>
              <Link href="/work" className="link-arrow text-accent">
                All work <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-3" data-reveal-stagger="">
              {service.related_work.map((card) => (
                <WorkCard key={card.id} card={card} />
              ))}
            </div>
          </div>
        </section>
      )}
      {service.faqs.length > 0 && (
        <section aria-labelledby="service-faqs" className="py-12 md:py-16">
          <div className="container-x grid gap-10 md:grid-cols-12">
            <h2 id="service-faqs" className="font-display text-[1.6rem] font-bold md:col-span-4">
              Common questions
            </h2>
            <div className="md:col-span-7 md:col-start-6">
              <Faqs faqs={service.faqs} />
            </div>
          </div>
        </section>
      )}
      <ClosingCta site={site} button={{ label: "Discuss your project", href: contactHref }} />
    </>
  );
}

export function ProjectDetail({ project, site }: { project: Project; site: Site }) {
  const meta: [string, React.ReactNode][] = [];
  if (project.client) meta.push(["Client", project.client]);
  if (project.year) meta.push(["Year", project.year]);
  if (project.platforms.length) meta.push(["Platforms", project.platforms.join(", ")]);
  if (project.services.length)
    meta.push([
      "Services",
      <span key="s" className="flex flex-wrap gap-x-3">
        {project.services.map((s) => (
          <Link key={s.slug} href={s.path} className="underline decoration-ink/30 underline-offset-4 hover:decoration-accent">
            {s.title}
          </Link>
        ))}
      </span>,
    ]);
  return (
    <>
      <DetailHeader
        eyebrow="Case study"
        title={project.title}
        summary={project.summary}
        badges={
          <>
            {project.is_concept && <Badge tone="concept">Concept work</Badge>}
            {project.categories.map((c) => (
              <Link key={c.slug} href={`/work?category=${c.slug}`} className="rounded-full">
                <Badge>{c.name}</Badge>
              </Link>
            ))}
          </>
        }
      >
        {meta.length > 0 && (
          <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {meta.map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-xs tracking-wide text-muted uppercase">{label}</dt>
                <dd className="mt-1 font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </DetailHeader>
      {project.image && (
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <CmsImage media={project.image} priority className="aspect-[16/9] w-full object-cover" sizes="100vw" />
          </div>
        </div>
      )}
      <div className="container-x mt-8">
        {project.is_concept && (
          <p className="mb-6 rounded-2xl border border-[#b9d66a] bg-[#eef9d2] px-5 py-4 text-[#2f400c]">
            <strong>Concept work.</strong> A self-initiated exploration rather than a delivered client project.
          </p>
        )}
        <Block label="The problem" id="problem">
          <RichText html={project.problem} className="rich-lg" />
        </Block>
        <Block label="Our approach" id="approach">
          <RichText html={project.approach} className="rich-lg" />
        </Block>
        {project.deliverables.length > 0 && (
          <Block label="Deliverables" id="deliverables">
            <ListItems items={project.deliverables} />
          </Block>
        )}
        {project.outcome && (
          <Block label="Outcome" id="outcome">
            <RichText html={project.outcome} className="rich-lg" />
          </Block>
        )}
        {project.technologies.length > 0 && (
          <Block label="Technology" id="technology">
            <Chips items={project.technologies} />
          </Block>
        )}
        {project.live_url && (
          <Block label="See it live" id="live">
            <ButtonLink button={{ label: "Visit the project", href: project.live_url }} variant="secondary" />
          </Block>
        )}
      </div>
      {project.gallery.length > 0 && (
        <section aria-labelledby="gallery" className="py-10 md:py-12">
          <div className="container-x">
            <h2 id="gallery" className="font-display text-[1.3rem] font-bold">
              Gallery
            </h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2" data-reveal-stagger="">
              {project.gallery.map((item, i) => (
                <figure key={i} className={cx(i === 0 && "md:col-span-2")}>
                  <div className="overflow-hidden rounded-2xl border border-line bg-card">
                    <CmsImage media={item.image} className="w-full object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                  </div>
                  {(item.caption || item.image.caption) && (
                    <figcaption className="mt-3 text-sm text-muted">{item.caption || item.image.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {project.testimonials.length > 0 && (
        <section aria-label="Testimonials" className="pb-16">
          <div className="container-x">
            <TestimonialList entries={project.testimonials} />
          </div>
        </section>
      )}
      {project.more_work && project.more_work.length > 0 && (
        <section aria-labelledby="more-work" className="bg-paper-deep py-12 md:py-16">
          <div className="container-x">
            <h2 id="more-work" className="font-display text-[1.6rem] font-bold md:text-[2rem]">
              More work
            </h2>
            <div className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-3" data-reveal-stagger="">
              {project.more_work.map((card) => (
                <WorkCard key={card.id} card={card} />
              ))}
            </div>
          </div>
        </section>
      )}
      <ClosingCta site={site} button={{ label: "Start a similar project", href: "/contact" }} />
    </>
  );
}

const STORE_KINDS = new Set(["google_play", "app_store", "chrome_web_store", "firefox_addons", "edge_addons", "download", "demo", "website", "other"]);

export function ProductDetail({ product, site }: { product: Product; site: Site }) {
  const links = product.links.filter((l) => STORE_KINDS.has(l.kind));
  const ask = { label: `Ask about ${product.title}`, href: "/contact" };
  return (
    <>
      <section className="relative isolate overflow-hidden pt-10 pb-8 md:pt-14 md:pb-10">
        <DetailAura />
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Eyebrow>Product</Eyebrow>
              {product.is_concept && <Badge tone="concept">Concept</Badge>}
              {product.status !== "concept" && <Badge tone="accent">{product.status_label}</Badge>}
            </div>
            <div className="mt-5 flex items-center gap-4">
              {product.icon && (
                <CmsImage media={product.icon} priority className="float-slow size-16 rounded-2xl border border-line bg-card object-cover shadow-[0_16px_30px_-18px_rgba(23,19,31,0.5)] md:size-20" />
              )}
              <h1 className="font-display text-[2rem] font-extrabold motion-safe:animate-rise sm:text-[2.6rem] md:text-[3.2rem]">
                {product.title}
              </h1>
            </div>
            {product.tagline && <p className="mt-4 font-display text-lg font-semibold text-ink">{product.tagline}</p>}
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">{product.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {links.length ? (
                links.map((l, i) => <ButtonLink key={l.href} button={{ label: l.label, href: l.href }} variant={i === 0 ? "primary" : "secondary"} />)
              ) : (
                <ButtonLink button={ask} />
              )}
            </div>
            {product.pricing_note && <p className="mt-4 text-sm text-muted">{product.pricing_note}</p>}
          </div>
          {product.platforms.length > 0 && (
            <dl className="self-end lg:col-span-4 lg:col-start-9">
              <dt className="font-mono text-xs tracking-wide text-muted uppercase">Platforms</dt>
              <dd className="mt-3">
                <Chips items={product.platforms} />
              </dd>
            </dl>
          )}
        </div>
      </section>
      {product.image && (
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <CmsImage media={product.image} priority className="aspect-[16/10] w-full object-cover" sizes="100vw" />
          </div>
        </div>
      )}
      <div className="container-x mt-8">
        {product.features.length > 0 && (
          <Block label="Features" id="features">
            <ListItems items={product.features} />
          </Block>
        )}
        {product.description && (
          <Block label="About the product" id="about-product">
            <RichText html={product.description} className="rich-lg" />
          </Block>
        )}
      </div>
      {product.screenshots.length > 0 && (
        <section aria-labelledby="screenshots" className="py-10 md:py-12">
          <div className="container-x">
            <h2 id="screenshots" className="font-display text-[1.3rem] font-bold">
              Screenshots
            </h2>
          </div>
          <ul
            className="container-x mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
            tabIndex={0}
            aria-label="Screenshots, scroll horizontally"
          >
            {product.screenshots.map((s, i) => (
              <li key={i} className="shrink-0 snap-start">
                <figure>
                  <div className="overflow-hidden rounded-2xl border border-line bg-card">
                    <CmsImage media={s.image} className="h-[26rem] w-auto object-contain md:h-[32rem]" sizes="320px" />
                  </div>
                  {(s.caption || s.image.caption) && <figcaption className="mt-3 text-sm text-muted">{s.caption || s.image.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}
      <ClosingCta site={site} button={links.length ? ask : undefined} />
    </>
  );
}

export function CmsPage({ page, module }: { page: Page; module?: React.ReactNode }) {
  return <PageSections page={page} module={module} />;
}
