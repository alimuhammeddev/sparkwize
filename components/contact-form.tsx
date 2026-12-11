"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, MessageCircle, Phone } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { serviceOptions, urgencyOptions, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { site } from "@/lib/site";

type Status = { state: "idle" } | { state: "submitting" } | { state: "success" } | { state: "error"; message: string };

const ease = [0.16, 1, 0.3, 1] as const;

function readForm(form: HTMLFormElement) {
  const fd = new FormData(form);
  return {
    name: fd.get("name"),
    phone: fd.get("phone"),
    email: fd.get("email"),
    postcode: fd.get("postcode"),
    service: fd.get("service"),
    urgency: fd.get("urgency"),
    message: fd.get("message"),
    consent: fd.get("consent") === "on",
    company: fd.get("company"),
  };
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Enquiry, boolean>>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const revalidate = (field?: keyof Enquiry) => {
    if (!formRef.current) return;
    const { errors: next } = validateEnquiry(readForm(formRef.current));
    if (field) setTouched((t) => ({ ...t, [field]: true }));
    setErrors(next);
  };

  const shown = (field: keyof Enquiry) => (touched[field] ? errors[field] : undefined);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = readForm(form);
    const { errors: next } = validateEnquiry(values);
    setErrors(next);
    setTouched({ name: true, phone: true, email: true, postcode: true, service: true, urgency: true, message: true, consent: true });
    const firstInvalid = Object.keys(next)[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: EnquiryErrors };
      if (res.ok && json.ok) {
        setStatus({ state: "success" });
        form.reset();
        setTouched({});
        setErrors({});
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus({ state: "error", message: json.message ?? "Something went wrong. Please try again, or call us." });
      }
    } catch {
      setStatus({ state: "error", message: "We couldn't reach the server. Please check your connection, or call us." });
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status.state === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.6, ease }}
            role="status"
            className="flex min-h-[32rem] flex-col justify-center rounded-[22px] border border-white/10 bg-ink-2 p-8 text-bone sm:p-12"
          >
            <span className="grid size-14 place-items-center rounded-full bg-spark text-ink">
              <CircleCheck className="size-7" aria-hidden="true" />
            </span>
            <h2 className="display mt-8 text-4xl sm:text-5xl">Thank you. We&apos;ve got it.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
              Your enquiry has been sent. A member of the team will be in touch. If it&apos;s an emergency, please
              don&apos;t wait: call us now.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.phone.href}
                className="inline-flex items-center gap-2.5 rounded-full bg-spark px-6 py-3.5 font-medium text-ink transition-colors hover:bg-[#ffc24d]"
              >
                <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
              </a>
              <button
                type="button"
                onClick={() => setStatus({ state: "idle" })}
                className="rounded-full border border-white/20 px-6 py-3.5 font-medium transition-colors hover:border-white/60"
              >
                Send another enquiry
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            noValidate
            onSubmit={onSubmit}
            aria-describedby="form-note"
            className="rounded-[22px] border border-white/10 bg-ink-2 p-6 text-bone sm:p-10"
          >
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Send an enquiry</h2>
            <p id="form-note" className="mt-2 text-mist">
              For non-urgent work and quotes. Fields marked <span aria-hidden="true">*</span>
              <span className="sr-only">with an asterisk</span> are required.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" required error={shown("name")} onBlur={() => revalidate("name")}>
                <input id="name" required name="name" type="text" autoComplete="name" className={inputCls(shown("name"))} {...aria("name", shown("name"))} />
              </Field>
              <Field label="Phone number" name="phone" required error={shown("phone")} onBlur={() => revalidate("phone")}>
                <input id="phone" required name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputCls(shown("phone"))} {...aria("phone", shown("phone"))} />
              </Field>
              <Field label="Email" name="email" hint="Optional" error={shown("email")} onBlur={() => revalidate("email")}>
                <input id="email" name="email" type="email" autoComplete="email" className={inputCls(shown("email"))} {...aria("email", shown("email"))} />
              </Field>
              <Field label="Postcode" name="postcode" hint="Optional" error={shown("postcode")} onBlur={() => revalidate("postcode")}>
                <input id="postcode" name="postcode" type="text" autoComplete="postal-code" className={`${inputCls(shown("postcode"))} uppercase`} {...aria("postcode", shown("postcode"))} />
              </Field>
              <Field label="Service" name="service" required error={shown("service")} onBlur={() => revalidate("service")}>
                <select id="service" required name="service" defaultValue="" className={inputCls(shown("service"))} {...aria("service", shown("service"))}>
                  <option value="" disabled>
                    Choose a service
                  </option>
                  {serviceOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <Field label="How urgent is it?" name="urgency" required error={shown("urgency")} onBlur={() => revalidate("urgency")}>
                <select id="urgency" required name="urgency" defaultValue="" className={inputCls(shown("urgency"))} {...aria("urgency", shown("urgency"))}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {urgencyOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Tell us about the problem" name="message" required error={shown("message")} onBlur={() => revalidate("message")}>
                  <textarea id="message" required name="message" rows={5} className={`${inputCls(shown("message"))} resize-y`} {...aria("message", shown("message"))} />
                </Field>
              </div>
            </div>

            {/* Honeypot */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="mt-6">
              <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] text-mist">
                <input
                  type="checkbox"
                  name="consent"
                  onChange={() => revalidate("consent")}
                  className="mt-1 size-4 shrink-0 accent-[#ffb21e]"
                  aria-invalid={shown("consent") ? true : undefined}
                  aria-describedby={shown("consent") ? "consent-error" : undefined}
                />
                <span>
                  I agree that Sparkwize can use these details to respond to my enquiry, as described in the{" "}
                  <Link href="/privacy" className="font-medium text-bone underline decoration-spark underline-offset-4">
                    privacy policy
                  </Link>
                  . <span aria-hidden="true">*</span>
                </span>
              </label>
              {shown("consent") ? (
                <p id="consent-error" className="mt-2 flex items-center gap-1.5 text-sm text-[#ff8a7a]">
                  <CircleAlert className="size-4" aria-hidden="true" />
                  {shown("consent")}
                </p>
              ) : null}
            </div>

            <AnimatePresence>
              {status.state === "error" ? (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-6 flex gap-3 rounded-2xl border border-[#ff8a7a]/25 bg-[#ff8a7a]/8 p-4 text-[#ffc4ba]">
                    <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium">{status.message}</p>
                      <p className="mt-1 text-sm">
                        <a href={site.phone.href} className="underline underline-offset-4">
                          Call {site.phone.display}
                        </a>{" "}
                        or{" "}
                        <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                          message us on WhatsApp
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status.state === "submitting"}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-spark px-7 py-4 font-medium text-ink transition-[background-color,transform] duration-300 hover:bg-[#ffc24d] active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
              >
                {status.state === "submitting" ? (
                  <>
                    <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending…
                  </>
                ) : (
                  <>
                    Send enquiry
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </>
                )}
              </button>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-sm font-medium text-mist transition-colors hover:text-bone"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Prefer WhatsApp?
              </a>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function inputCls(error?: string) {
  return `mt-2 block w-full rounded-xl border bg-ink px-4 py-3.5 text-base text-bone placeholder:text-mist/50 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 ${
    error ? "border-[#ff8a7a] focus:ring-[#ff8a7a]/15" : "border-white/12 hover:border-white/30 focus:border-spark focus:ring-spark/15"
  }`;
}

function aria(name: string, error?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
  } as const;
}

function Field({
  label,
  name,
  required,
  hint,
  error,
  onBlur,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  error?: string;
  onBlur: () => void;
  children: React.ReactNode;
}) {
  return (
    <div onBlur={onBlur}>
      <label htmlFor={name} className="flex items-baseline justify-between text-sm font-medium text-bone/90">
        <span>
          {label}
          {required ? <span aria-hidden="true"> *</span> : null}
        </span>
        {hint ? <span className="font-normal text-mist">{hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-[#ff8a7a]">
          <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
