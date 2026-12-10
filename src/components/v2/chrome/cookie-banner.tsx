"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes";
import { STORAGE_KEYS } from "@/lib/constants/storage";

type BannerState = "hidden" | "shown" | "closing";

/**
 * Cookie notice in the v2 style (dark card, lime button). Same storage key and text as the
 * legacy banner, so a choice made on any page is remembered everywhere. Sits bottom left,
 * clear of the floating chat button.
 */
export function CookieBanner() {
  const [state, setState] = useState<BannerState>("hidden");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEYS.cookieConsent);
    } catch {
      stored = null;
    }
    if (stored) return;
    const timer = setTimeout(() => setState("shown"), 800);
    return () => clearTimeout(timer);
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEYS.cookieConsent, "accepted");
    } catch {
      // Storage blocked: the banner still closes for this visit.
    }
    setState("closing");
  };

  if (state === "hidden") return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      data-state={state}
      onAnimationEnd={() => {
        if (state === "closing") setState("hidden");
      }}
      className="v2-cookie fixed bottom-[84px] left-4 right-4 z-[90] rounded-[22px] bg-[var(--hv2-dark)] p-5 text-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)] ring-1 ring-white/10 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-[420px] min-[2200px]:max-w-[520px]"
    >
      <div className="flex items-start gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[var(--hv2-lime)]">
          <Cookie size={17} aria-hidden="true" />
        </span>
        <div className="flex-1">
          <p className="text-[14px] leading-relaxed text-white/70 min-[2200px]:text-[16px]">
            We use cookies to improve your experience on this site. See our{" "}
            <Link href={ROUTES.privacy} className="font-medium text-white underline underline-offset-2 hover:text-[var(--hv2-lime)]">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href={ROUTES.terms} className="font-medium text-white underline underline-offset-2 hover:text-[var(--hv2-lime)]">
              Terms &amp; Conditions
            </Link>{" "}
            for details.
          </p>
          <button
            type="button"
            onClick={accept}
            className="mt-4 inline-flex h-10 items-center rounded-full bg-[var(--hv2-lime)] px-5 text-[14px] font-medium text-[var(--hv2-ink)] shadow-[inset_0_-2px_0_rgba(0,0,0,0.08)] transition-colors hover:bg-[var(--hv2-lime-2)]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
