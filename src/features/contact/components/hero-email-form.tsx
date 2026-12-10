"use client";

import { useState, type FormEvent } from "react";
import { LimeButton } from "@/components/v2/lime-cta";
import { getLenisInstance } from "@/components/lenisInstance";
import { CONTACT_HERO } from "../data";
import { useContactPrefill } from "./prefill-context";

export const CONTACT_FORM_ANCHOR = "contact-form";

/** Hero email capture: hands the email to the brief form and scrolls down to it. */
export function HeroEmailForm() {
  const [value, setValue] = useState("");
  const { setEmail } = useContactPrefill();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEmail(value);
    const target = document.getElementById(CONTACT_FORM_ANCHOR);
    if (!target) return;
    const lenis = getLenisInstance();
    if (lenis) lenis.scrollTo(target, { offset: -96, duration: 1.2 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-[480px] items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] ring-1 ring-[var(--hv2-line)] transition-shadow focus-within:ring-2 focus-within:ring-[var(--hv2-green-ink)] min-[2200px]:max-w-[600px]"
    >
      <label htmlFor="contact-hero-email" className="sr-only">
        {CONTACT_HERO.emailLabel}
      </label>
      <input
        id="contact-hero-email"
        type="email"
        required
        autoComplete="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={CONTACT_HERO.emailPlaceholder}
        className="h-11 min-w-0 flex-1 bg-transparent px-4 text-[15px] text-[var(--hv2-ink)] outline-none placeholder:text-[var(--hv2-ink-faint)] focus-visible:outline-none min-[2200px]:text-[18px]"
      />
      <LimeButton type="submit" label={CONTACT_HERO.submitLabel} size="sm" />
    </form>
  );
}
