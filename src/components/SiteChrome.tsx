"use client";

import { usePathname } from "next/navigation";
import CustomCursor from "./CustomCursor";
import SmoothScroll from "./SmoothScroll";
import ScrollRestoration from "./ScrollRestoration";
import DevToolsGuard from "./DevToolsGuard";
import CookieConsent from "./CookieConsent";
import AppInstallPrompt from "./AppInstallPrompt";
import LocalAgencyThemeSync from "./LocalAgencyThemeSync";
import { BackgroundAudioProvider } from "./BackgroundAudioContext";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  // The redesigned homepage brings its own cursor treatment and colour palette,
  // so the legacy custom cursor and the local theme recolouring are skipped there only.
  const isNewHome = usePathname() === "/";

  return (
    <BackgroundAudioProvider>
      {!isNewHome && <LocalAgencyThemeSync />}
      <DevToolsGuard />
      <SmoothScroll ready={true} />
      <ScrollRestoration />
      {!isNewHome && <CustomCursor />}
      <CookieConsent />
      <AppInstallPrompt />
      {children}
    </BackgroundAudioProvider>
  );
}
