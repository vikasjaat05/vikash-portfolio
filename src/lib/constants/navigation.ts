import { IMAGES } from "./media";
import { ROUTES } from "./routes";

/**
 * Navigation and footer content for the v2 site chrome (pill navbar, mobile menu, footer,
 * floating chat). Every in-scope page shares these.
 */

export interface MegaLink {
  label: string;
  hint: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  /**
   * Route prefixes that mark this item as the current page (besides `href` itself).
   * Home only matches "/" exactly.
   */
  match?: string[];
  /** When present the item opens a mega panel on desktop and an accordion on mobile. */
  mega?: {
    title: string;
    links: MegaLink[];
    feature: { title: string; text: string; href: string; image: string };
  };
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: ROUTES.home },
  {
    label: "Work",
    href: ROUTES.work,
    match: [ROUTES.work],
    mega: {
      title: "Selected work",
      links: [
        { label: "UNIQ Motors", hint: "WordPress, auto repair and booking", href: ROUTES.caseStudy("web", "uniq-motors") },
        { label: "RigX", hint: "WordPress, live 3D WebGL hero", href: ROUTES.caseStudy("web", "rigx") },
        { label: "Flâneur Global", hint: "Shopify Plus, colour configurator", href: ROUTES.caseStudy("web", "flaneur-global") },
        { label: "EV Buying Co.", hint: "Next.js, EV buyer lead site", href: ROUTES.caseStudy("web", "ev-buying-co") },
        { label: "Avara", hint: "React spatial audio app", href: ROUTES.caseStudy("app", "avara-sound-of-emotion") },
        { label: "All projects", hint: "Every store and web app", href: ROUTES.work },
      ],
      feature: {
        title: "UNIQ Motors",
        text: "Custom WordPress site for a Glendale repair shop, with a multi-step service inquiry.",
        href: ROUTES.caseStudy("web", "uniq-motors"),
        image: IMAGES.uniqMotors,
      },
    },
  },
  {
    label: "Services",
    href: ROUTES.services,
    match: [ROUTES.services, ROUTES.pricing],
    mega: {
      title: "What I build",
      links: [
        { label: "Shopify stores", hint: "Liquid themes, Shopify Plus", href: ROUTES.services },
        { label: "Web apps", hint: "Next.js, React, TypeScript", href: ROUTES.services },
        { label: "WordPress sites", hint: "Editable business sites", href: ROUTES.services },
        { label: "Speed & SEO", hint: "Core Web Vitals, CRO", href: ROUTES.services },
        { label: "UI & frontend", hint: "Figma to pixel-perfect code", href: ROUTES.services },
        { label: "Launch & care", hint: "Updates, fixes, support", href: ROUTES.services },
      ],
      feature: {
        title: "Book a free call",
        text: "Tell me about your store or app. I reply within 24 hours.",
        href: ROUTES.contact,
        image: IMAGES.rigx,
      },
    },
  },
  { label: "About", href: ROUTES.about, match: [ROUTES.about, ROUTES.whoWeAre, ROUTES.careers, ROUTES.agency] },
  { label: "Contact", href: ROUTES.contact, match: [ROUTES.contact] },
];

/** Primary call to action in the navbar. */
export const NAV_CTA = { label: "Book a free call", href: ROUTES.contact } as const;

/** Footer content: pages, legal links and the dot-matrix wordmark. */
export const FOOTER = {
  tagline: "Vikash · Web & Shopify developer",
  base: "Based in Jaipur, India · Worldwide",
  pages: [
    { label: "Work", href: ROUTES.work },
    { label: "Services", href: ROUTES.services },
    { label: "About", href: ROUTES.about },
    { label: "Resume", href: ROUTES.resume },
    { label: "Journal", href: ROUTES.journal },
    { label: "Contact", href: ROUTES.contact },
  ],
  legal: [
    { label: "Privacy", href: ROUTES.privacy },
    { label: "Terms", href: ROUTES.terms },
  ],
  wordmark: "vikash",
};

/** Greeting shown briefly next to the floating chat button. */
export const CHAT_BUBBLE = "Hi! Got a project? Message me on WhatsApp.";
