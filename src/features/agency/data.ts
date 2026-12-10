import { Code2, Gauge, Layers3, ShoppingBag, type LucideIcon } from "lucide-react";
import { AGENCY_PLANS, type AgencyPlan } from "@/data/agencyPlans";
import { WORK_CATEGORIES } from "@/data/portfolio";
import { cld } from "@/lib/constants/media";
import { ROUTES } from "@/lib/constants/routes";
import { cldPath, plainTitle } from "@/features/company/data";

/**
 * Content of the agency (Vikash Studio) page. Copy is the existing page copy, moved out of the
 * JSX; long dashes in project titles become commas. Plans stay in src/data/agencyPlans.ts
 * (shared with the contact form, which reads ?plan=).
 */

export const AGENCY_HERO = {
  title: ["Digital that makes", "people look twice."],
  leadStrong: "Design, Shopify and web engineering",
  leadRest: " for ambitious brands. Every detail made to earn a second look.",
  primary: { label: "Start a project", href: ROUTES.contact },
  secondary: { label: "Explore the work", href: "#selected-work" },
} as const;

export const DISCIPLINES = ["Creative direction", "Digital design", "Shopify commerce", "Web development"] as const;

export const STUDIO = {
  title: ["Small studio.", "Strong point of view."],
  statement: "The best digital work happens when the thinking and the making stay close.",
  paragraphs: [
    "Vikash Studio is an independent practice led by Vikash Choudhary. You work directly with the person shaping and building your project.",
    "We bring clarity to the brief, personality to the design, and care to every interaction, from the first screen to the final detail.",
  ],
  link: { label: "Meet the founder", href: ROUTES.about },
} as const;

export interface StudioService {
  title: string;
  detail: string;
  tags: string;
  icon: LucideIcon;
}

export const WHAT_WE_DO = {
  title: ["One vision.", "Many ways to make it real."],
  links: [
    { label: "All services", href: ROUTES.services },
    { label: "View plans", href: "#agency-plans" },
  ],
  services: [
    {
      title: "Direction & design",
      detail: "A clear point of view, intuitive journeys, and an identity that belongs to your brand.",
      tags: "Strategy / Art direction / UX",
      icon: Layers3,
    },
    {
      title: "Web experiences",
      detail: "Memorable websites and web applications with the engineering to back them up.",
      tags: "Websites / Next.js / Applications",
      icon: Code2,
    },
    {
      title: "Shopify commerce",
      detail: "Thoughtful storefronts that make exploring, choosing, and buying feel effortless.",
      tags: "Shopify / Custom themes / Commerce",
      icon: ShoppingBag,
    },
    {
      title: "Better, every day",
      detail: "Speed, usability, and practical refinements that keep your experience moving forward.",
      tags: "Performance / Optimization / Support",
      icon: Gauge,
    },
  ] satisfies StudioService[],
  serviceHref: ROUTES.services,
} as const;

export interface StudioProject {
  slug: string;
  title: string;
  /** Width-capped Cloudinary URL, or a local /images/projects path. */
  image: string;
  /** Larger version for the wide first card / hero frame. */
  imageLarge: string;
  tag: string;
  href: string;
}

const webProjects = WORK_CATEGORIES[0].items;

function toProject(item: (typeof webProjects)[number]): StudioProject | null {
  if (!item.imageUrl) return null;
  // Local mockups (/images/projects/...) are served as-is; next/image resizes them.
  const local = item.imageUrl.startsWith("/");
  const path = cldPath(item.imageUrl);
  return {
    slug: item.slug,
    title: plainTitle(item.title),
    image: local ? item.imageUrl : cld(path, 700),
    imageLarge: local ? item.imageUrl : cld(path, 1800),
    tag: item.tags[0] ?? "",
    href: ROUTES.caseStudy("web", item.slug),
  };
}

const isProject = (p: StudioProject | null): p is StudioProject => p !== null;

/** Cards on the orbit ring in the hero (first 12 web projects with an image). */
export const ORBIT_PROJECTS: StudioProject[] = webProjects.map(toProject).filter(isProject).slice(0, 12);

export const ORBIT_COPY = {
  cardLabel: "Vikash Studio",
  addressPrefix: "vikash.website / work / ",
  caption: "Selected experience",
  view: (title: string) => `View ${title} project`,
  previewAlt: (title: string) => `${title} website preview`,
} as const;

export const SELECTED_WORK = {
  title: ["Proof is in", "the pixels."],
  link: { label: "See all projects", href: ROUTES.work },
  caption: "Selected project",
  projects: ["uniq-motors", "rigx", "flaneur-global"]
    .map((slug) => webProjects.find((item) => item.slug === slug))
    .map((item) => (item ? toProject(item) : null))
    .filter(isProject),
  alt: (title: string) => `${title} website preview`,
} as const;

export const PROCESS = {
  title: ["Good work", "is made together."],
  text: "A collaborative process that stays clear from first conversation through launch. You see the work as it takes shape and have a voice in the details.",
  steps: [
    { number: "01", title: "Listen", description: "We understand your business, audience, and what needs to change." },
    { number: "02", title: "Shape", description: "A clear creative and technical direction takes form before we build." },
    { number: "03", title: "Make", description: "Design and engineering come together with direct, useful feedback." },
    { number: "04", title: "Refine", description: "We polish the details, launch carefully, and learn from real use." },
  ],
} as const;

export const PLANS = {
  title: ["Find your", "starting point."],
  text: "Choose the closest fit. We'll shape the final scope together and share a private quote after your brief.",
  plans: AGENCY_PLANS,
  quote: "Quote shared privately",
  focus: "Typical focus",
  discuss: (name: string) => `Discuss ${name}`,
  /** Exact query values read by the contact form (?plan=basic|pro|advanced|custom). */
  href: (slug: AgencyPlan["slug"]) => `${ROUTES.contact}?plan=${slug}#contact-form`,
  audience: (slug: AgencyPlan["slug"]) => (slug === "pro" ? "Growing brands" : slug === "custom" ? "Your way" : "Studio plan"),
  helpBefore: "Not sure which fits? ",
  helpLink: { label: "Tell me about your idea", href: ROUTES.contactForm },
  helpAfter: " and we'll find the right scope.",
} as const;

export const AGENCY_CTA = {
  title: ["Have a good feeling", "about this?"],
  primary: { label: "Tell me your idea", href: ROUTES.contact },
} as const;
