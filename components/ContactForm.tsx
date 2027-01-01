"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Button from "@/components/Button";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;

const MIN_FILL_MS = 2500; // Bots submit instantly; humans need a few seconds.

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 20) errors.message = "Please share a little more detail (at least 20 characters).";
  if (data.get("consent") !== "on") errors.consent = "Please confirm you are happy to be contacted.";
  return errors;
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const startedAt = useRef<number>(0);
  const id = useId();
  const summaryRef = useRef<HTMLDivElement>(null);

  const fieldId = (name: string) => `${id}-${name}`;

  function onFocus() {
    if (!startedAt.current) startedAt.current = Date.now();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      summaryRef.current?.focus();
      const firstKey = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      // Honeypot: real users leave "website" empty. Timing: bots fill too fast.
      data.set("elapsed", String(Date.now() - (startedAt.current || Date.now())));
      const response = await fetch("/api/contact", { method: "POST", body: data });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || "Request failed");
      form.reset();
      startedAt.current = 0;
      setErrors({});
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form noValidate onSubmit={onSubmit} onFocus={onFocus} aria-labelledby={`${id}-title`} className="card p-5 xs:p-6 md:p-10 3xl:p-12">
      <h2 id={`${id}-title`} className="sr-only">
        Contact form
      </h2>

      {errorCount > 0 ? (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 rounded-xl border border-error/40 bg-background p-4 text-sm text-error"
        >
          Please fix {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`} below.
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id={fieldId("name")}
          name="name"
          label="Name"
          autoComplete="name"
          error={errors.name}
          required
        />
        <Field
          id={fieldId("email")}
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          error={errors.email}
          required
        />
        <div className="sm:col-span-2">
          <Field
            id={fieldId("company")}
            name="company"
            label="Company (optional)"
            autoComplete="organization"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={fieldId("message")} className="mb-2 block text-sm font-semibold">
            Project details <span className="text-error" aria-hidden="true">*</span>
          </label>
          <textarea
            id={fieldId("message")}
            name="message"
            rows={6}
            required
            aria-required="true"
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? `${fieldId("message")}-error` : `${fieldId("message")}-hint`}
            className="field min-h-40 resize-y"
            placeholder="What are you trying to grow, and what has been getting in the way?"
          />
          <p id={`${fieldId("message")}-hint`} className="mt-2 text-xs text-muted">
            At least 20 characters.
          </p>
          {errors.message ? <FieldError id={`${fieldId("message")}-error`} message={errors.message} /> : null}
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div hidden>
          <label htmlFor={fieldId("website")}>Website (leave blank)</label>
          <input id={fieldId("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id={fieldId("consent")}
              name="consent"
              type="checkbox"
              required
              aria-invalid={errors.consent ? "true" : "false"}
              aria-describedby={errors.consent ? `${fieldId("consent")}-error` : undefined}
              className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent)]"
            />
            <label htmlFor={fieldId("consent")} className="text-sm text-muted">
              I agree to be contacted about my enquiry. I have read the{" "}
              <a href="/privacy" className="link-underline">
                privacy policy
              </a>
              .
            </label>
          </div>
          {errors.consent ? <FieldError id={`${fieldId("consent")}-error`} message={errors.consent} /> : null}
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </Button>
        <p className="text-xs text-muted">Placeholder: messages are not delivered until an endpoint is configured.</p>
      </div>

      <div aria-live="polite" className="mt-6">
        {status === "success" ? (
          <p className="rounded-xl border border-accent/30 bg-accent-soft p-4 text-sm text-foreground">
            Thanks — your enquiry has been received. I will reply within two working days.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="rounded-xl border border-error/40 bg-background p-4 text-sm text-error">
            Something went wrong and your message was not sent. Please try again, or email{" "}
            <span className="font-semibold">[email — placeholder]</span>.
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  error,
  required,
  type = "text",
  autoComplete,
}: {
  id: string;
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label}
        {required ? <span className="text-error" aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-required={required ? "true" : undefined}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field"
      />
      {error ? <FieldError id={`${id}-error`} message={error} /> : null}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-2 text-sm text-error">
      {message}
    </p>
  );
}
