"use client";

import { useEffect } from "react";

const LEGACY_CLASS = "theme-agency-local";

/**
 * The rest of the site adds a dev-only colour theme class to <body> that force-recolours
 * every heading. The new homepage has its own palette, so remove the class while it is
 * mounted and put it back when the visitor navigates to another page.
 */
export function LegacyThemeGuard() {
  useEffect(() => {
    const body = document.body;
    const had = body.classList.contains(LEGACY_CLASS);
    body.classList.remove(LEGACY_CLASS);
    return () => {
      if (had) body.classList.add(LEGACY_CLASS);
    };
  }, []);

  return null;
}
