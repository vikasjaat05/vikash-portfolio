"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import CustomCursor from "./CustomCursor";
import SmoothScroll from "./SmoothScroll";
import ScrollRestoration from "./ScrollRestoration";
import DevToolsGuard from "./DevToolsGuard";
import CookieConsent from "./CookieConsent";
import AppInstallPrompt from "./AppInstallPrompt";
import LocalAgencyThemeSync from "./LocalAgencyThemeSync";
import { BackgroundAudioProvider } from "./BackgroundAudioContext";
import { V2Shell } from "./v2/chrome/v2-shell";
import { isV2Route } from "@/lib/constants/routes";

interface SiteChromeProps {
  children: ReactNode;
  /** v2 footer, rendered on the server by the root layout and only placed on v2 routes. */
  v2Footer: ReactNode;
}

/**
 * Global chrome. v2 routes (isV2Route) get the v2 shell: pill navbar, dark dot-wordmark footer,
 * floating chat and the v2 cookie banner, with the native cursor and their own palette.
 * Every other route (the demo sites and the 404 page) keeps exactly the legacy setup:
 * custom cursor, local theme recolouring, legacy cookie banner, and the pages' own navbars.
 */
export default function SiteChrome({ children, v2Footer }: SiteChromeProps) {
  const isV2 = isV2Route(usePathname());

  return (
    <BackgroundAudioProvider>
      {!isV2 && <LocalAgencyThemeSync />}
      <DevToolsGuard />
      <SmoothScroll ready={true} />
      <ScrollRestoration />
      {!isV2 && <CustomCursor />}
      {!isV2 && <CookieConsent />}
      <AppInstallPrompt />
      {isV2 ? <V2Shell footer={v2Footer}>{children}</V2Shell> : children}
    </BackgroundAudioProvider>
  );
}
