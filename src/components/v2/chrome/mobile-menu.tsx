"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { NAV_CTA, NAV_ITEMS } from "@/lib/constants/navigation";
import { ROUTES, isActiveRoute } from "@/lib/constants/routes";
import { CONTACT, SOCIALS } from "@/lib/constants/site";
import { LogoMark, SocialIcon } from "../icons";
import { LimeCta } from "../lime-cta";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  /** Current path, for the active marker. */
  pathname: string | null;
}

function ActiveDot() {
  return <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--hv2-lime)]" />;
}

/** Full-screen menu panel for phones and tablets, with accordions for Work and Services. */
export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      id="hv2-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-open={open}
      data-lenis-prevent
      className="invisible fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[var(--hv2-dark)] text-white opacity-0 transition-[opacity,visibility] duration-300 data-[open=true]:visible data-[open=true]:opacity-100 lg:hidden"
    >
      <div className="flex items-center justify-between px-4 pt-3">
        <Link
          href={ROUTES.home}
          onClick={onClose}
          aria-label="Vikash Choudhary, home"
          className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white/[0.06]"
        >
          <LogoMark size={24} />
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex h-[44px] items-center gap-2 rounded-full bg-white/[0.08] pl-4 pr-5 text-[14px] font-medium"
        >
          <X size={17} aria-hidden="true" />
          Close
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 px-6 pt-10">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {NAV_ITEMS.map((item) => {
            const isOpen = expanded === item.label;
            const active = isActiveRoute(pathname, item.href, item.match);
            return (
              <li key={item.label}>
                {item.mega ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setExpanded(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left text-[34px] font-medium tracking-[-0.04em]"
                    >
                      <span className="flex items-center gap-3">
                        {item.label}
                        {active && <ActiveDot />}
                      </span>
                      <ChevronDown
                        size={24}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-[var(--hv2-lime)]" : "text-white/40"}`}
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <ul className="overflow-hidden">
                        {item.mega.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              onClick={onClose}
                              tabIndex={isOpen ? 0 : -1}
                              className="flex items-center justify-between py-2.5 pl-1"
                            >
                              <span>
                                <span className="block text-[17px]">{link.label}</span>
                                <span className="block text-[13px] text-white/45">{link.hint}</span>
                              </span>
                              <ArrowUpRight size={16} aria-hidden="true" className="text-white/40" />
                            </Link>
                          </li>
                        ))}
                        <li className="h-4" aria-hidden="true" />
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between py-4 text-[34px] font-medium tracking-[-0.04em]"
                  >
                    {item.label}
                    {active && <ActiveDot />}
                  </Link>
                )}
              </li>
            );
          })}
          <li>
            <Link
              href={ROUTES.resume}
              onClick={onClose}
              aria-current={isActiveRoute(pathname, ROUTES.resume) ? "page" : undefined}
              className="flex items-center justify-between py-4 text-[34px] font-medium tracking-[-0.04em]"
            >
              Resume
              {isActiveRoute(pathname, ROUTES.resume) && <ActiveDot />}
            </Link>
          </li>
        </ul>
      </nav>

      <div className="space-y-6 px-6 pb-10 pt-8">
        <LimeCta href={NAV_CTA.href} label={NAV_CTA.label} />
        <a href={`mailto:${CONTACT.email}`} className="block text-[15px] text-white/70">
          {CONTACT.email}
        </a>
        <ul className="flex gap-2">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.07] text-white/80"
              >
                <SocialIcon icon={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
