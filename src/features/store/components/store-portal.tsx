"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const subscribe = () => () => undefined;

/**
 * Renders the store overlays (cart drawer, checkout, certificate, previews, toast) outside
 * <main>. The v2 <main> is its own stacking context (z-10), so a fixed overlay inside it
 * would sit under the pill navbar and the floating chat button. The overlays go into the v2
 * shell wrapper ([data-v2]) so they keep the v2 fonts and tokens; React context (the cart)
 * still flows through the portal. data-lenis-prevent lets their scroll areas scroll natively.
 */
export function StorePortal({ children }: { children: ReactNode }) {
  const target = useSyncExternalStore(
    subscribe,
    () => document.querySelector<HTMLElement>("[data-v2]") ?? document.body,
    () => null,
  );
  if (!target) return null;
  return createPortal(<div data-store-overlays="" data-lenis-prevent="">{children}</div>, target);
}
