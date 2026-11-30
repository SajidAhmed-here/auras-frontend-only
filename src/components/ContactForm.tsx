"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState } from "react";

type Option = { slug: string; title: string };
type Fields = { name: string; email: string; company: string; service: string; budget: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

/**
 * Where the form posts on a static site. Set NEXT_PUBLIC_CONTACT_FORM_ENDPOINT
 * to a form service URL that accepts JSON (for example a Formspree form,
 * https://formspree.io/f/<id>). When it is empty, submitting opens the
 * visitor's email app with the message filled in.
 */
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LABELS: Record<keyof Fields, string> = {
  name: "Your name",
  email: "Email address",
  company: "Company",
  service: "What do you need help with?",
  budget: "Budget range",
  message: "Tell us about your project",
};

function validate(field: keyof Fields, value: string): string | undefined {
  const v = value.trim();
  switch (field) {
    case "name":
      return v.length < 2 ? "Enter your name." : undefined;
    case "email":
      if (!v) return "Enter your email address so we can reply.";
      return EMAIL.test(v) ? undefined : "Enter an email address like name@example.com.";
    case "service":
      return v ? undefined : "Choose the service you are interested in.";
    case "message":
      if (!v) return "Tell us a little about your project.";
      if (v.length < 20) return `Add a little more detail — at least 20 characters (${v.length} so far).`;
      return v.length > 5000 ? "Keep the message under 5,000 characters." : undefined;
    default:
      return undefined;
  }
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex gap-1.5 text-sm font-medium text-[#b3261e]">
      <span aria-hidden="true">!</span>
      {message}
    </p>
  );
}

type ContactFormProps = Parameters<typeof ContactForm>[0];

function ContactFormFromUrl(props: ContactFormProps) {
  const service = useSearchParams().get("service") ?? undefined;
  return <ContactForm key={service ?? ""} {...props} initialService={service} />;
}

/**
 * Static site: ?service=<slug> is read in the browser. The plain form is part
 * of the pre-rendered HTML and is swapped for the pre-selected one on load.
 */
export function ContactFormWithUrlService(props: ContactFormProps) {
  return (
    <Suspense fallback={<ContactForm {...props} />}>
      <ContactFormFromUrl {...props} />
    </Suspense>
  );
}

export function ContactForm({
  services,
  budgets,
  initialService,
  contactEmail,
  successText,
}: {
  services: Option[];
  budgets: string[];
  initialService?: string;
  contactEmail?: string;
  successText?: string;
}) {
  const id = useId();
  const [values, setValues] = useState<Fields>({
    name: "",
    email: "",
    company: "",
    service: services.some((s) => s.slug === initialService) ? initialService! : "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "emailed" | "error">("idle");
  const [successMessage, setSuccessMessage] = useState("");
  const [serverError, setServerError] = useState("");
  const startedAt = useRef<number>(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success" || status === "emailed") successRef.current?.focus();
  }, [status]);

  const fieldId = (name: keyof Fields) => `${id}-${name}`;

  function update(name: keyof Fields, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear an error as soon as the input becomes valid.
    if (errors[name] && !validate(name, value)) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function onBlur(name: keyof Fields) {
    const value = values[name];
    if (!value.trim() && !errors[name]) return; // don't nag on empty fields until submit
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    (Object.keys(values) as (keyof Fields)[]).forEach((name) => {
      const message = validate(name, values[name]);
      if (message) next[name] = message;
    });
    setErrors(next);
    setServerError("");
    if (Object.keys(next).length) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const serviceTitle = services.find((s) => s.slug === values.service)?.title || values.service;

    // No form service configured: hand the message to the visitor's email app.
    if (!FORM_ENDPOINT) {
      if (!contactEmail) {
        setServerError("The contact form is not set up yet. Please try again later.");
        setStatus("error");
        return;
      }
      const body = [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        values.company && `Company: ${values.company}`,
        `Service: ${serviceTitle}`,
        values.budget && `Budget: ${values.budget}`,
        "",
        values.message,
      ]
        .filter((line) => line !== "" && line !== undefined)
        .join("\n");
      const subject = `Project inquiry: ${serviceTitle}`;
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("emailed");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...values,
          service: serviceTitle,
          _subject: `Project inquiry: ${serviceTitle}`,
          _replyto: values.email,
          _gotcha: honeypot.current?.value ?? "",
          source_path: window.location.pathname,
        }),
      });
      if (res.ok) {
        setSuccessMessage(successText || "Thanks — your message is in.");
        setStatus("success");
        return;
      }
      setServerError(
        res.status === 429
          ? "We have received several messages from your connection in a short time. Please wait a little and try again."
          : "Your message could not be sent because of a problem on our side. Your text is still here — please try again in a moment.",
      );
      setStatus("error");
    } catch {
      setServerError("We could not reach the server. Check your connection and try again — your text is still here.");
      setStatus("error");
    }
  }

  if (status === "emailed") {
    return (
      <div className="rounded-2xl border border-line bg-card p-8 md:p-10" role="status">
        <h2 ref={successRef} tabIndex={-1} className="font-display text-[2rem] font-bold outline-none">
          Finish sending in your email app
        </h2>
        <p className="mt-3 text-lg text-ink-soft">
          Your message is ready in a new email to {contactEmail}. Press send there to reach us. If no email app opened, write
          to us at{" "}
          <a href={`mailto:${contactEmail}`} className="underline underline-offset-4">
            {contactEmail}
          </a>
          .
        </p>
        <button
          type="button"
          className="mt-8 inline-flex min-h-12 items-center rounded-full border border-ink/25 px-6 font-semibold hover:border-ink"
          onClick={() => setStatus("idle")}
        >
          Back to the form
        </button>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-card p-8 md:p-10" role="status">
        <h2 ref={successRef} tabIndex={-1} className="font-display text-[2rem] font-bold outline-none">
          Message sent
        </h2>
        <p className="mt-3 text-lg text-ink-soft">{successMessage}</p>
        <button
          type="button"
          className="mt-8 inline-flex min-h-12 items-center rounded-full border border-ink/25 px-6 font-semibold hover:border-ink"
          onClick={() => {
            setValues({ name: "", email: "", company: "", service: "", budget: "", message: "" });
            startedAt.current = Date.now();
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  const errorList = (Object.entries(errors) as [keyof Fields, string | undefined][]).filter(([, m]) => m);
  const inputClass = (name: keyof Fields) =>
    `mt-2 block w-full rounded-xl border bg-card px-4 py-3 text-base text-ink placeholder:text-muted/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
      errors[name] ? "border-[#b3261e]" : "border-ink/20 hover:border-ink/40"
    }`;
  const describedBy = (name: keyof Fields, hint?: boolean) =>
    [hint ? `${fieldId(name)}-hint` : "", errors[name] ? `${fieldId(name)}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6" aria-describedby={`${id}-required-note`}>
      <p id={`${id}-required-note`} className="text-sm text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">as required</span> are required.
      </p>

      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-xl border border-[#b3261e]/40 bg-[#fdecea] p-5 outline-none">
          <h2 className="font-display text-lg font-bold text-[#7a1712]">Please check {errorList.length === 1 ? "one field" : `${errorList.length} fields`}</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[#7a1712]">
            {errorList.map(([name, message]) => (
              <li key={name}>
                <a href={`#${fieldId(name)}`} className="underline underline-offset-2">
                  {LABELS[name]}: {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId("name")} className="font-semibold">
            {LABELS.name} <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            id={fieldId("name")}
            name="name"
            autoComplete="name"
            required
            maxLength={120}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => onBlur("name")}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={inputClass("name")}
          />
          <FieldError id={`${fieldId("name")}-error`} message={errors.name} />
        </div>
        <div>
          <label htmlFor={fieldId("email")} className="font-semibold">
            {LABELS.email} <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => onBlur("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={inputClass("email")}
          />
          <FieldError id={`${fieldId("email")}-error`} message={errors.email} />
        </div>
      </div>

      <div>
        <label htmlFor={fieldId("company")} className="font-semibold">
          {LABELS.company} <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id={fieldId("company")}
          name="company"
          autoComplete="organization"
          maxLength={160}
          value={values.company}
          onChange={(e) => update("company", e.target.value)}
          className={inputClass("company")}
        />
      </div>

      <div className={budgets.length ? "grid gap-6 sm:grid-cols-2" : ""}>
        <div>
          <label htmlFor={fieldId("service")} className="font-semibold">
            {LABELS.service} <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <select
            id={fieldId("service")}
            name="service"
            required
            value={values.service}
            onChange={(e) => update("service", e.target.value)}
            onBlur={() => onBlur("service")}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy("service")}
            className={inputClass("service")}
          >
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="other">Something else</option>
          </select>
          <FieldError id={`${fieldId("service")}-error`} message={errors.service} />
        </div>
        {budgets.length > 0 && (
          <div>
            <label htmlFor={fieldId("budget")} className="font-semibold">
              {LABELS.budget} <span className="font-normal text-muted">(optional)</span>
            </label>
            <select
              id={fieldId("budget")}
              name="budget"
              value={values.budget}
              onChange={(e) => update("budget", e.target.value)}
              aria-invalid={Boolean(errors.budget)}
              aria-describedby={describedBy("budget")}
              className={inputClass("budget")}
            >
              <option value="">Prefer not to say</option>
              {budgets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <FieldError id={`${fieldId("budget")}-error`} message={errors.budget} />
          </div>
        )}
      </div>

      <div>
        <label htmlFor={fieldId("message")} className="font-semibold">
          {LABELS.message} <span aria-hidden="true" className="text-accent">*</span>
        </label>
        <p id={`${fieldId("message")}-hint`} className="mt-1 text-sm text-muted">
          What are you building, who is it for, and is there a deadline?
        </p>
        <textarea
          id={fieldId("message")}
          name="message"
          required
          rows={7}
          maxLength={5000}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => onBlur("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message", true)}
          className={inputClass("message")}
        />
        <FieldError id={`${fieldId("message")}-error`} message={errors.message} />
      </div>

      {/* Spam trap: hidden from people and assistive tech, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} ref={honeypot} name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-[#b3261e]/40 bg-[#fdecea] p-5 text-[#7a1712]">
          <p className="font-semibold">Message not sent</p>
          <p className="mt-1">{serverError}</p>
          {contactEmail && (
            <p className="mt-2">
              You can also email us at{" "}
              <a href={`mailto:${contactEmail}`} className="font-semibold underline">
                {contactEmail}
              </a>
              .
            </p>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-ink px-8 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-accent disabled:cursor-progress disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        {status !== "sending" && <span aria-hidden="true">→</span>}
      </button>
      <p aria-live="polite" className="sr-only">
        {status === "sending" ? "Sending your message" : ""}
      </p>
    </form>
  );
}
