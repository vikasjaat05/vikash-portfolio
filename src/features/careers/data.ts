import { OPENINGS, PERKS, VALUES } from "@/data/careers";
import { ROUTES } from "@/lib/constants/routes";

/**
 * Content of the careers page. Openings and perks stay in src/data/careers.ts; copy is
 * unchanged apart from long dashes replaced by commas.
 */

export const CAREERS_HERO = {
  title: "Build your best work with us.",
  lead: "We're a small, senior team, every hire gets real ownership and direct client access from day one.",
} as const;

export const CAREERS_VALUES_TITLE = "What we believe in.";
export const CAREERS_VALUES = VALUES.map((v) => ({ ...v, desc: v.desc.replace(/\s*[—–]\s*/g, ", ") }));

export const PERKS_TITLE = "Perks & benefits.";
export const CAREERS_PERKS = PERKS;

export const OPENINGS_TITLE = "Open positions.";
export const CAREERS_OPENINGS = OPENINGS;
/** Every opening links to the contact page, as before. */
export const APPLY_HREF = ROUTES.contact;
