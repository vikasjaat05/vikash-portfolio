import { Inter_Tight, IBM_Plex_Mono, Instrument_Serif } from "next/font/google";

/** Grotesk used for every heading and body line on the redesigned homepage. */
export const sansFont = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--hv2-sans",
  display: "swap",
});

/** Small uppercase mono labels (section labels, footer meta). Not needed above the fold. */
export const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--hv2-mono",
  display: "swap",
  preload: false,
});

/** Serif used only for a few client wordmarks in the brand strip. */
export const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--hv2-serif",
  display: "swap",
  preload: false,
});
