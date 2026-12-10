"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { ChipGroup, FormField } from "@/components/v2/form-field";
import { LimeButton } from "@/components/v2/lime-cta";
import { CONTACT_FORM } from "../data";
import { useContactPrefill } from "./prefill-context";

type Budget = (typeof CONTACT_FORM.budgets)[number];
type Service = (typeof CONTACT_FORM.services)[number] | typeof CONTACT_FORM.planService;

interface ContactFormProps {
  /** Agency plan picked on /agency (?plan=...). Adds a plan option and a note. */
  requestedPlan?: string;
}

/**
 * Project brief form. Posts to /api/contact (validated there with Zod, rate limited,
 * honeypot field "website"). Same fields and behaviour as before the redesign; the email
 * also picks up what was typed in the hero.
 */
export function ContactForm({ requestedPlan }: ContactFormProps) {
  const { email: prefillEmail } = useContactPrefill();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [budget, setBudget] = useState<Budget | "">(requestedPlan ? "" : CONTACT_FORM.budgets[0]);
  const [service, setService] = useState<Service>(requestedPlan ? CONTACT_FORM.planService : CONTACT_FORM.services[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(prefillEmail);
  const [seenPrefill, setSeenPrefill] = useState(prefillEmail);
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  // A new email from the hero form replaces what is in the field.
  if (prefillEmail !== seenPrefill) {
    setSeenPrefill(prefillEmail);
    setEmail(prefillEmail);
  }

  const serviceOptions: readonly Service[] = requestedPlan
    ? [CONTACT_FORM.planService, ...CONTACT_FORM.services]
    : CONTACT_FORM.services;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          budget,
          service,
          message: requestedPlan ? `Agency plan: ${requestedPlan}\n\n${message}` : message,
          website,
        }),
      });
      const data: unknown = await res.json().catch(() => null);

      if (!res.ok) {
        const apiError =
          data && typeof data === "object" && "error" in data && typeof data.error === "string" ? data.error : null;
        setErrorMessage(apiError ?? CONTACT_FORM.errors.generic);
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage(CONTACT_FORM.errors.network);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div role="status" className="v2-enter flex flex-col items-center rounded-[var(--v2-radius-md)] bg-[var(--hv2-bg)] px-6 py-16 text-center md:py-20">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--hv2-lime)] text-[var(--hv2-ink)] shadow-[0_10px_28px_-10px_rgba(190,230,30,0.95)]">
          <CheckCircle2 size={26} aria-hidden="true" />
        </span>
        <h3 className="v2-h3 mt-6">{CONTACT_FORM.successTitle}</h3>
        <p className="v2-small mt-3 max-w-sm">{CONTACT_FORM.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative space-y-7">
      {requestedPlan && (
        <p className="v2-note">
          Selected plan: <strong className="font-medium text-[var(--hv2-ink)]">{requestedPlan}</strong>. Tell us about
          your project to get a private quote.
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField label={CONTACT_FORM.labels.name} required>
          <input
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={CONTACT_FORM.placeholders.name}
            className="v2-input"
          />
        </FormField>
        <FormField label={CONTACT_FORM.labels.email} required>
          <input
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={CONTACT_FORM.placeholders.email}
            className="v2-input"
          />
        </FormField>
      </div>

      {/* Honeypot: hidden from real users, bots that autofill every field trip it. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      <FormField label={CONTACT_FORM.labels.company}>
        <input
          type="text"
          maxLength={120}
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder={CONTACT_FORM.placeholders.company}
          className="v2-input"
        />
      </FormField>

      <ChipGroup legend={CONTACT_FORM.labels.budget} options={CONTACT_FORM.budgets} value={budget} onChange={setBudget} />

      <ChipGroup
        legend={CONTACT_FORM.labels.service}
        options={serviceOptions}
        value={service}
        onChange={setService}
        tone="lime"
      />

      <FormField label={CONTACT_FORM.labels.message} required>
        <textarea
          required
          rows={5}
          maxLength={5000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={CONTACT_FORM.placeholders.message}
          className="v2-input"
        />
      </FormField>

      {errorMessage && (
        <p className="v2-error" role="alert">
          {errorMessage}
        </p>
      )}

      <LimeButton
        type="submit"
        disabled={submitting}
        label={submitting ? CONTACT_FORM.sending : CONTACT_FORM.submit}
        icon={submitting ? <Loader2 size={18} className="animate-spin" /> : undefined}
      />
    </form>
  );
}
