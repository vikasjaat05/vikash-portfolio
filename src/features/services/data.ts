import { EXPERTISE } from "@/data/expertise";
import type { Service } from "@/data/services";
import { cld } from "@/lib/constants/media";
import { ROUTES } from "@/lib/constants/routes";
import type { HeroClipSource } from "@/features/company/components/hero-clip";

/**
 * Content of the services page. Copy is the existing page copy (ServicesVideoHero, TrustBar,
 * ServicesPageRow), unchanged apart from long dashes replaced by plain hyphens.
 * The service list itself stays in src/data/services.ts (shared with legacy components).
 */

export const SERVICES_HERO = {
  title: ["Ideas deserve", "better execution."],
  lead: "From the first sketch to the final line of code, I design and build digital experiences that feel considered and work hard for your business.",
  primary: { label: "Start a project", href: ROUTES.contact },
  secondary: { label: "Explore services", href: "#services-list" },
  clip: {
    poster: "/images/services/services-hero-poster.webp",
    mobile: "/videos/services-hero-720.mp4",
    desktop: "/videos/services-hero-1080.mp4",
  } satisfies HeroClipSource,
} as const;

/** The "What We Do" strip (legacy TrustBar). */
export const EXPERTISE_STRIP = {
  label: "What We Do",
  items: EXPERTISE,
} as const;

/** Where a service title and its arrow link to. */
export const SERVICE_LINKS: Record<string, string> = {
  "Shopify & E-Commerce": ROUTES.workCategory("web"),
  "Web Applications": ROUTES.workCategory("app"),
  "AI Prompting & Workflows": ROUTES.about,
  "UI/UX & Frontend Optimization": ROUTES.workCategory("web"),
  "Web Development": ROUTES.workCategory("web"),
  "App Development": ROUTES.workCategory("app"),
  "Digital Marketing": ROUTES.contact,
  "Graphic Design": ROUTES.contact,
};

export interface ServicePreview {
  title: string;
  client: string;
  tag: string;
  imageUrl: string;
  slug: string;
  metric: string;
  turnaround: string;
  idealFor: string;
}

const SERVICE_PREVIEWS: Record<string, ServicePreview> = {
  "Shopify & E-Commerce": {
    title: "Maison Nagi",
    client: "Maison Nagi (US / Global)",
    tag: "Shopify Plus / Custom Liquid",
    imageUrl: cld("v1783577413/eda9108d-48f3-4060-878a-234360ddd785_toe3tv.png", 900),
    slug: ROUTES.caseStudy("web", "maison-nagi"),
    metric: "0.6s Load Time • +38% Mobile Conversion",
    turnaround: "2-4 Weeks",
    idealFor: "Luxury brands, high-growth DTC stores & global merchants",
  },
  "Web Applications": {
    title: "Solax24 Energy",
    client: "Solax24 GmbH (Austria / Europe)",
    tag: "Next.js 15 / CleanTech Platform",
    imageUrl: cld("v1783577279/25b3c37a-add8-4e2e-920a-fa6239df736b_jyz3ni.png", 900),
    slug: ROUTES.caseStudy("web", "solax24"),
    metric: "99/100 Lighthouse • 3.2x Inquiries",
    turnaround: "3-6 Weeks",
    idealFor: "SaaS startups, enterprise tools, portals & complex web apps",
  },
  "AI Prompting & Workflows": {
    title: "Avara Spatial Audio",
    client: "Avara Audio (Global)",
    tag: "AI & Audio Engineering",
    imageUrl: cld("v1787134027/Screenshot_2026-08-18_at_6.09.38_PM_tbjwvk.png", 900),
    slug: ROUTES.caseStudy("app", "avara-sound-of-emotion"),
    metric: "60 FPS Fluid Waveform • Fast Generation",
    turnaround: "1-2 Weeks",
    idealFor: "Agencies, creators & teams wanting rapid AI automation",
  },
  "UI/UX & Frontend Optimization": {
    title: "Flâneur Global",
    client: "Flâneur Global (India & Global)",
    tag: "High-AOV Luxury Commerce",
    imageUrl: cld("v1783576778/1fd8772d-4e80-4c1e-b1bb-36b5fe9ed7f4_nda3wy.png", 900),
    slug: ROUTES.caseStudy("web", "flaneur-global"),
    metric: "+45% AOV • Bespoke Color Visualizer",
    turnaround: "1-3 Weeks",
    idealFor: "Existing stores & apps with sluggish speed or low conversion",
  },
};

/** Preview for a service, with the same fallback the old row used. */
export function getServicePreview(service: Service): ServicePreview {
  return (
    SERVICE_PREVIEWS[service.title] ?? {
      title: service.title,
      client: "Curated Client Project",
      tag: service.subtitle ?? "Engineered Solution",
      imageUrl: cld("v1783577413/eda9108d-48f3-4060-878a-234360ddd785_toe3tv.png", 900),
      slug: SERVICE_LINKS[service.title] ?? ROUTES.work,
      metric: "Engineered for Speed & Conversion",
      turnaround: "2-4 Weeks",
      idealFor: "Ambitious businesses & forward-thinking teams",
    }
  );
}

export function getServiceLink(service: Service): string {
  return SERVICE_LINKS[service.title] ?? ROUTES.work;
}

/** Category icon per service (same fallback order as before). */
export function getServiceIcon(service: Service): string {
  if (service.primaryIcon) return service.primaryIcon;
  return service.index === "01" ? "shopify" : service.index === "02" ? "web" : service.index === "03" ? "ai" : "uiux";
}

/** Inquiry link with the service preselected, as before. */
export function getInquiryHref(service: Service): string {
  return `${ROUTES.contact}?service=${encodeURIComponent(service.title)}`;
}

/** Labels inside a service row and its scope drawer. */
export const SERVICE_ROW_COPY = {
  scopeOpen: "Scope",
  scopeClose: "Close",
  included: "What's Included In This Service",
  pointNote: "Tailored specification, test-driven execution & production deployment.",
  turnaround: "Turnaround:",
  guarantee: "Guarantee:",
  guaranteeValue: "Sub-1s Speed & Clean Code",
  featured: "Featured Case Study",
  flagship: "Flagship Project",
  idealFor: "Ideal for:",
  inquire: "Inquire About This",
  viewProject: "View Project",
  viewProjects: (title: string) => `View ${title} projects`,
  more: (n: number) => `+${n} more`,
} as const;
