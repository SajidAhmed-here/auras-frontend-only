import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import type { LinkButton, Media } from "@/lib/types";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const isExternal = (href: string) => /^(https?:|mailto:|tel:)/i.test(href);

/** Internal links use client-side navigation; external ones open safely. */
export function SmartLink({
  href,
  children,
  newTab,
  ...rest
}: { href: string; children: ReactNode; newTab?: boolean } & Omit<ComponentProps<"a">, "href">) {
  if (isExternal(href)) {
    const opensNewTab = newTab ?? /^https?:/i.test(href);
    return (
      <a href={href} {...rest} {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
        {opensNewTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}

type Variant = "primary" | "secondary" | "onInk" | "onInkSecondary";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-accent",
  secondary: "border border-ink/25 text-ink hover:border-ink hover:bg-ink/5",
  onInk: "bg-lime text-ink hover:bg-paper",
  onInkSecondary: "border border-on-ink/35 text-on-ink hover:border-on-ink hover:bg-on-ink/10",
};

export function ButtonLink({
  button,
  variant = "primary",
  className,
  arrow = true,
}: {
  button: LinkButton;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <SmartLink
      href={button.href}
      className={cx(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[0.95rem] font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97]",
        variants[variant],
        className,
      )}
    >
      {button.label}
      {arrow && (
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      )}
    </SmartLink>
  );
}

export function Buttons({
  primary,
  secondary,
  onInk = false,
  className,
}: {
  primary?: LinkButton | null;
  secondary?: LinkButton | null;
  onInk?: boolean;
  className?: string;
}) {
  if (!primary && !secondary) return null;
  return (
    <div className={cx("flex flex-wrap items-center gap-3", className)}>
      {primary && <ButtonLink button={primary} variant={onInk ? "onInk" : "primary"} />}
      {secondary && <ButtonLink button={secondary} variant={onInk ? "onInkSecondary" : "secondary"} arrow={false} />}
    </div>
  );
}

export function RichText({ html, className }: { html?: string | null; className?: string }) {
  if (!html) return null;
  // HTML is sanitised by the CMS (nh3 allow-list) on save and on publish.
  return <div className={cx("rich", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function CmsImage({
  media,
  className,
  priority,
  sizes,
}: {
  media: Media | null | undefined;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (!media?.url) return null;
  return (
    <Image
      src={media.url}
      alt={media.alt || ""}
      width={media.width || 1600}
      height={media.height || 1000}
      className={className}
      priority={priority}
      sizes={sizes}
    />
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "concept" | "accent" }) {
  const tones = {
    neutral: "border-ink/15 bg-card text-ink-soft",
    concept: "border-[#b9d66a] bg-[#eef9d2] text-[#2f400c]",
    accent: "border-accent/25 bg-accent-soft text-accent",
  };
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[0.72rem] font-medium tracking-wide uppercase",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Eyebrow({ children, className }: { children?: ReactNode; className?: string }) {
  if (!children) return null;
  return <p className={cx("eyebrow", className)}>{children}</p>;
}
