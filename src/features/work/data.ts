import type { StaticImageData } from "next/image";
import { CONTACT } from "@/lib/constants/site";
import heroPoster1 from "./assets/hero-1.jpg";
import heroPoster2 from "./assets/hero-2.jpg";
import heroPoster3 from "./assets/hero-3.jpg";
import heroPoster4 from "./assets/hero-4.jpg";

/**
 * Copy for the /work pages, moved out of the old components unchanged (long dashes removed).
 * Project data stays in src/data/portfolio.ts and src/data/stickyProjects.ts.
 */

/** In-page anchor of the project gallery (the hero button jumps there). */
export const GALLERY_ANCHOR = "gallery";

export const WORK_HERO = {
  title: ["Work that speaks", "for itself."],
  lead: "High-converting Shopify storefronts, full-stack web applications, and custom digital products built for scale and speed.",
  cta: { label: "Explore Projects", href: `#${GALLERY_ANCHOR}` },
  caption: "Senior Engineering, Always",
  reelLabel: "Showreel",
} as const;

/**
 * First frames of the hero clips in src/data/heroVideos.ts (same order), extracted with ffmpeg.
 * They paint first; a clip only downloads once the page is idle and the frame is on screen.
 */
export const HERO_POSTERS: readonly StaticImageData[] = [heroPoster1, heroPoster2, heroPoster3, heroPoster4];

export const EXPERTISE_LABEL = "What We Do";

export const GALLERY = {
  title: ["Crafted with precision."],
  searchLabel: "Search projects",
  searchPlaceholder: "Search by brand, tech (Shopify, WordPress, Next.js)...",
  clear: "Clear",
  filtersLabel: "Filter projects",
  empty: "No projects match your search.",
  reset: "Reset Filters",
  caseStudy: "Read Case Study",
  live: "Visit Live Site",
  wip: "In Dev",
  passwordPrefix: "Pass:",
} as const;

export type GalleryFilterId = "all" | "shopify" | "wordpress" | "web" | "app";

export const GALLERY_FILTERS: readonly { id: GalleryFilterId; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "shopify", label: "Shopify & E-Commerce" },
  { id: "wordpress", label: "WordPress" },
  { id: "web", label: "Web Platforms & Next.js" },
  { id: "app", label: "Web Apps & Audio" },
];

export const SHOWCASE = {
  title: "Project",
  liveLabel: "Live Site",
  noLinkLabel: "Live Project",
} as const;

export const CATEGORY_CARD = {
  caseStudy: "Case Study Details",
  live: "Live Website",
  wip: "In Active Development",
  passwordPrefix: "Password:",
} as const;

export const CASE_STUDY = {
  wip: "In Active Development",
  passwordPrefix: "Storefront Password:",
  liveTitle: "Experience this build live",
  liveText: "Explore the live responsive site, performance & user experience.",
  liveCta: "Visit Live Website",
  challenge: "The Challenge",
  solution: "The Technical Solution",
  results: "Key Deliverables & Impact",
  tagsLabel: "Technologies",
  backPrefix: "Back to",
} as const;

export const BREADCRUMB = {
  label: "Breadcrumb",
  home: "Home",
  work: "Work",
} as const;

/** Closing call to action (the old red CTA block), shared by all three work pages. */
export const WORK_CTA = {
  title: ["Got a project in mind?", "Let's talk."],
  text: "Let's build something great",
  primary: { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
} as const;
