/**
 * Single source of truth for internal paths used by new code.
 * Older components still hardcode their own paths; migrate them here over time.
 */
export const ROUTES = {
  home: "/",
  work: "/work",
  services: "/services",
  about: "/about",
  contact: "/contact",
  resume: "/resume",
  journal: "/journal",
  agency: "/agency",
  shop: "/buy-portfolio",
  privacy: "/privacy",
  terms: "/terms",
  workCategory: (category: string) => `/work/${category}`,
  caseStudy: (category: string, project: string) => `/work/${category}/${project}`,
} as const;
