"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, FileText, House, Menu } from "lucide-react";
import { NAV_CTA, NAV_ITEMS } from "@/lib/constants/navigation";
import { ROUTES, isActiveRoute } from "@/lib/constants/routes";
import { LogoMark } from "../icons";
import { MobileMenu } from "./mobile-menu";

/**
 * Floating pill navbar from the reference: logo circle, link capsule, resume capsule and
 * lime call-to-action joined by concave necks. Work and Services open a mega panel.
 * It stays mounted across page navigations (site chrome), so open panels are closed
 * whenever the path changes.
 */
export function PillNavbar() {
  const pathname = usePathname();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shownPath, setShownPath] = useState(pathname);
  const navRef = useRef<HTMLElement>(null);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const resumeActive = isActiveRoute(pathname, ROUTES.resume);

  // Adjust state while rendering (not in an effect) when the route changes.
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setOpenKey(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenKey(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openKey]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 lg:top-5">
        {/* Desktop */}
        <nav
          ref={navRef}
          aria-label="Main"
          className="pointer-events-auto relative mx-auto hidden w-max items-center lg:flex"
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpenKey(null);
          }}
        >
          <Link
            href={ROUTES.home}
            aria-label="Vikash Choudhary, home"
            className="hv2-nav-shell relative z-10 flex h-[58px] w-[58px] items-center justify-center rounded-full text-white"
          >
            <LogoMark size={28} />
          </Link>
          <span className="hv2-neck" aria-hidden="true" />

          <ul className="hv2-nav-shell flex h-[50px] items-center gap-0.5 rounded-full px-[5px]">
            {NAV_ITEMS.map((item) => {
              const isHome = item.href === ROUTES.home;
              const active = isActiveRoute(pathname, item.href, item.match);
              const open = openKey === item.label;
              return (
                <li
                  key={item.label}
                  onMouseEnter={() => item.mega && setOpenKey(item.label)}
                  onMouseLeave={() => item.mega && setOpenKey(null)}
                  onFocus={() => item.mega && setOpenKey(item.label)}
                >
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={item.mega ? open : undefined}
                    aria-controls={item.mega ? `mega-${item.label}` : undefined}
                    className={`flex h-10 items-center gap-1.5 rounded-full px-4 text-[14px] transition-colors duration-300 ${
                      active
                        ? "bg-[#f1f2ee] font-medium text-[var(--hv2-ink)] shadow-[inset_0_-2px_0_rgba(0,0,0,0.08)]"
                        : open
                          ? "bg-white/10 text-white"
                          : "text-white/75 hover:text-white"
                    }`}
                  >
                    {isHome && <House size={15} strokeWidth={2} aria-hidden="true" />}
                    {item.label}
                  </Link>

                  {item.mega && (
                    <div
                      id={`mega-${item.label}`}
                      data-open={open}
                      className="absolute left-1/2 top-full w-[min(880px,calc(100vw-48px))] -translate-x-1/2 pt-3 opacity-0 invisible translate-y-2 transition-all duration-300 data-[open=true]:visible data-[open=true]:translate-y-0 data-[open=true]:opacity-100"
                    >
                      <div className="grid grid-cols-[1.35fr_1fr] gap-5 rounded-[28px] bg-[var(--hv2-dark)] p-5 text-white shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)]">
                        <div>
                          <p className="hv2-mono px-3 pb-3 pt-1 text-[11px] text-white/45">{item.mega.title}</p>
                          <ul className="grid grid-cols-2 gap-1">
                            {item.mega.links.map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={() => setOpenKey(null)}
                                  className="group/link flex items-start justify-between gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-white/[0.06]"
                                >
                                  <span>
                                    <span className="block text-[15px] font-medium">{link.label}</span>
                                    <span className="block text-[13px] text-white/50">{link.hint}</span>
                                  </span>
                                  <ArrowUpRight
                                    size={16}
                                    aria-hidden="true"
                                    className="mt-1 text-white/30 transition-colors group-hover/link:text-[var(--hv2-lime)]"
                                  />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          href={item.mega.feature.href}
                          onClick={() => setOpenKey(null)}
                          className="group/feat relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[20px] p-5"
                        >
                          <Image
                            src={item.mega.feature.image}
                            alt=""
                            fill
                            sizes="340px"
                            className="object-cover transition-transform duration-700 group-hover/feat:scale-105"
                          />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                          <span className="relative">
                            <span className="block text-[18px] font-medium">{item.mega.feature.title}</span>
                            <span className="mt-1 block text-[13px] text-white/70">{item.mega.feature.text}</span>
                            <span className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--hv2-lime)] px-4 text-[13px] font-medium text-[var(--hv2-ink)]">
                              Open
                              <ArrowRight size={14} aria-hidden="true" />
                            </span>
                          </span>
                        </Link>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <span className="hv2-neck" aria-hidden="true" />
          <Link
            href={ROUTES.resume}
            aria-current={resumeActive ? "page" : undefined}
            className={`hv2-nav-shell flex h-[44px] items-center gap-2 rounded-full px-4 text-[14px] transition-colors ${
              resumeActive ? "font-medium text-[var(--hv2-lime)]" : "text-white/75 hover:text-white"
            }`}
          >
            <FileText size={15} aria-hidden="true" />
            Resume
          </Link>
          <span className="hv2-neck" aria-hidden="true" />

          <div className="hv2-nav-shell flex h-[54px] items-center rounded-full p-[5px]">
            <Link href={NAV_CTA.href} className="hv2-cta hv2-cta--sm">
              <span className="hv2-cta__label !h-[44px] !px-5">{NAV_CTA.label}</span>
              <span className="hv2-cta__icon !h-[44px] !w-[44px]" aria-hidden="true">
                <ArrowRight size={17} strokeWidth={2.2} />
              </span>
            </Link>
          </div>
        </nav>

        {/* Mobile and tablet */}
        <div className="pointer-events-auto flex items-center justify-between lg:hidden">
          <div className="flex items-center">
            <Link
              href={ROUTES.home}
              aria-label="Vikash Choudhary, home"
              className="hv2-nav-shell relative z-10 flex h-[50px] w-[50px] items-center justify-center rounded-full text-white"
            >
              <LogoMark size={24} />
            </Link>
            <span className="hv2-neck" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="hv2-mobile-menu"
              className="hv2-nav-shell flex h-[44px] items-center gap-2 rounded-full pl-4 pr-5 text-[14px] font-medium text-white"
            >
              <Menu size={17} aria-hidden="true" />
              Menu
            </button>
          </div>
          <div className="hv2-nav-shell flex h-[50px] items-center rounded-full p-[4px]">
            <Link href={NAV_CTA.href} className="hv2-cta hv2-cta--sm">
              <span className="hv2-cta__label !h-[42px] !px-4">Let&apos;s talk</span>
              <span className="hv2-cta__icon !h-[42px] !w-[42px]" aria-hidden="true">
                <ArrowRight size={16} strokeWidth={2.2} />
              </span>
            </Link>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobile} pathname={pathname} />
    </>
  );
}
