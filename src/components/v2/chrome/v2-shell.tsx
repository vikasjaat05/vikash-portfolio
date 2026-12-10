import type { ReactNode } from "react";
import "@/styles/v2.css";
import { monoFont, sansFont, serifFont } from "../fonts";
import { CookieBanner } from "./cookie-banner";
import { FloatingChat } from "./floating-chat";
import { LegacyThemeGuard } from "./legacy-theme-guard";
import { PillNavbar } from "./pill-navbar";

interface V2ShellProps {
  children: ReactNode;
  /** The dark dot-wordmark footer, rendered on the server by the root layout. */
  footer: ReactNode;
}

/**
 * Site chrome of every v2 route (see isV2Route): pill navbar, the rounded page sheet that
 * slides over the sticky footer, floating chat and cookie banner. It stays mounted across
 * navigations between v2 routes; only the page inside <main> changes (and fades in through
 * app/template.tsx). Pages render their sections only: no <main>, navbar or footer.
 */
export function V2Shell({ children, footer }: V2ShellProps) {
  return (
    <div
      data-v2=""
      id="top"
      className={`${sansFont.variable} ${monoFont.variable} ${serifFont.variable} flex w-full flex-1 flex-col`}
    >
      <LegacyThemeGuard />
      <PillNavbar />
      <main
        id="main"
        className="relative z-10 flex-1 overflow-x-clip rounded-b-[32px] bg-[var(--hv2-bg)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] md:rounded-b-[48px]"
      >
        {children}
      </main>
      {footer}
      <FloatingChat />
      <CookieBanner />
    </div>
  );
}
