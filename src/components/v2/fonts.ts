import { Inter_Tight, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";

/* Fonts of the v2 design. The site chrome (v2-shell.tsx) puts the three CSS variables on its
   wrapper, so every v2 page can use var(--hv2-sans), var(--hv2-mono) and var(--hv2-serif). */

/** Grotesk used for every heading and body line. */
export const sansFont = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--hv2-sans",
  display: "swap",
});

/** Small uppercase mono text (form labels, footer meta). Not needed above the fold. */
export const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--hv2-mono",
  display: "swap",
  preload: false,
});

/** Serif used only for a few client wordmarks on the homepage. */
export const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--hv2-serif",
  display: "swap",
  preload: false,
});
