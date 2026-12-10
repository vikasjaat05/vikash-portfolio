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
  pricing: "/pricing",
  careers: "/careers",
  whoWeAre: "/who-we-are",
  verify: "/verify",
  privacy: "/privacy",
  terms: "/terms",
  workCategory: (category: string) => `/work/${category}`,
  caseStudy: (category: string, project: string) => `/work/${category}/${project}`,
  aboutMember: (slug: string) => `/about/${slug}`,
  journalPost: (slug: string) => `/journal/${slug}`,
  /** In-page anchor of the contact form. */
  contactForm: "/contact#contact-form",
} as const;

/**
 * Routes that use the v2 design (pill navbar, dark dot-wordmark footer, floating chat).
 * A prefix also covers everything below it (`/work` covers `/work/web/maison-nagi`).
 * Everything else keeps the legacy chrome: the demo sites (/fashion, /lgpsm, /vanguard)
 * and the standalone 404 page.
 */
export const V2_ROUTE_PREFIXES = [
  ROUTES.work,
  ROUTES.services,
  ROUTES.about,
  ROUTES.contact,
  ROUTES.resume,
  ROUTES.journal,
  ROUTES.pricing,
  ROUTES.careers,
  ROUTES.whoWeAre,
  ROUTES.shop,
  ROUTES.agency,
  ROUTES.verify,
  ROUTES.privacy,
  ROUTES.terms,
] as const;

/** True when the path renders inside the v2 site chrome. */
export function isV2Route(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  if (pathname === ROUTES.home) return true;
  return V2_ROUTE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/** True when `pathname` is the page `href` points to, or sits under one of the `match` prefixes. */
export function isActiveRoute(pathname: string | null | undefined, href: string, match: readonly string[] = []): boolean {
  if (!pathname) return false;
  if (href === ROUTES.home) return pathname === ROUTES.home;
  return [href, ...match].some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}
