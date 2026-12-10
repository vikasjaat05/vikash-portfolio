import { ROUTES } from "@/lib/constants/routes";
import { IMAGES } from "@/lib/constants/media";
import { CONTACT } from "@/lib/constants/site";
import { WORK_CATEGORIES } from "@/data/portfolio";

/**
 * Content for the redesigned homepage (home-v2).
 * Facts (projects, clients, skills, contact) come from src/data/* and the founder profile.
 * Lines marked "COPY: new" are new marketing copy written for this layout and should be
 * reviewed by Vikash before launch (see docs/PRODUCTION_CHECKLIST.md).
 * Shared chrome content (navigation, footer, contact, socials) lives in src/lib/constants/.
 */

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const HERO = {
  lineOne: "From Idea",
  lineTwoPrefix: "to",
  rotatingWords: ["Launch.", "Store.", "Website.", "App."],
  // COPY: new (rewritten from the existing service list)
  text: "I design and build Shopify stores, Next.js web apps and WordPress sites, from idea to launch. Built to load fast, rank on Google and bring you customers.",
  primaryCta: { label: "Book a free call", href: ROUTES.contact },
  secondaryCta: { label: "View my work", href: ROUTES.work },
};

/**
 * Ambient hero background (desktop only, from 1024px): morning leaf shadows drifting over a
 * pale plaster wall. Stills by Codex image generation, looped with ffmpeg (16s, seamless, no
 * audio, faststart). The poster paints first; the video is attached after the page is idle.
 */
export const HERO_BACKDROP = {
  poster: "/images/home/home-hero-poster.webp",
  video: "/videos/home-hero-1080.mp4",
  /** 2560x1440 encode for wide (2K and 4K) screens. */
  videoWide: "/videos/home-hero-1440.mp4",
  /** CSS px viewport width from which the wide encode is used. */
  wideFrom: 1921,
};

export interface CarouselImage {
  src: string;
  alt: string;
  /** object-position so a wide mockup can show its laptop, tablet or phone */
  position: string;
}

export const HERO_CAROUSEL: CarouselImage[] = [
  { src: IMAGES.uniqMotors, alt: "UNIQ Motors auto repair website on laptop and phone", position: "30% 50%" },
  { src: IMAGES.flaneur, alt: "Flâneur Global jewellery store mockup", position: "50% 50%" },
  { src: IMAGES.rigx, alt: "RigX 3D product website on laptop and phone", position: "45% 50%" },
  { src: IMAGES.avara, alt: "Avara music web app interface", position: "20% 50%" },
  { src: IMAGES.evBuyingCo, alt: "EV Buying Co. website on laptop and phone", position: "40% 50%" },
  { src: IMAGES.onePill, alt: "The One Pill supplement store mockup", position: "60% 50%" },
  { src: IMAGES.neope, alt: "Neope payments website on laptop and phone", position: "88% 50%" },
  { src: IMAGES.newYorkCafe, alt: "New York Cafe restaurant website on laptop and phone", position: "35% 50%" },
  { src: IMAGES.sagHarbor, alt: "Sag Harbor Decor furniture store mockup", position: "45% 50%" },
  { src: IMAGES.kelpie, alt: "Kelpie Landscape & Build website on laptop and phone", position: "30% 50%" },
];

export interface BrandMark {
  name: string;
  style: "serif" | "wide" | "bold" | "mono" | "light";
}

export const BRANDS_LABEL = "Brands I've built for";

export const BRANDS: BrandMark[] = [
  { name: "UNIQ Motors", style: "wide" },
  { name: "Flâneur", style: "serif" },
  { name: "RigX", style: "bold" },
  { name: "The One Pill", style: "bold" },
  { name: "EV Buying Co.", style: "mono" },
  { name: "New York Cafe", style: "serif" },
  { name: "Neope", style: "light" },
  { name: "American Bullion", style: "bold" },
  { name: "KELPIE", style: "wide" },
  { name: "Sag Harbor Decor", style: "serif" },
  { name: "Arlo Fulfilment", style: "light" },
  { name: "Qudrat", style: "light" },
];

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

export interface FeaturedProject {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  href: string;
  /** Project mockup. Missing for projects without a screenshot yet (the card then shows tinted sheets). */
  image?: string;
  /** Three crops of the same mockup fan out of the folder card. */
  crops: [string, string, string];
  tint: string;
}

export const WORK_INTRO = {
  label: "Selected work",
  headingLines: ["Real stores", "for real brands."],
  // COPY: new
  text: "Shopify stores, web apps and sites for brands in the US, UK, Europe and India. Every card opens a full case study.",
  link: { label: "View all projects", href: ROUTES.work },
};

interface ProjectCardMeta {
  /** Short card title when the portfolio title is long. */
  title?: string;
  // COPY: short card lines written from src/data/portfolio.ts descriptions
  subtitle: string;
  crops?: [string, string, string];
  tint: string;
}

const DEFAULT_CROPS: [string, string, string] = ["10% 50%", "48% 50%", "90% 50%"];

/** Card copy and colours per project slug. Order here is the order in the work slider. */
const PROJECT_CARD_META: Record<string, ProjectCardMeta> = {
  "uniq-motors": { subtitle: "Auto repair site with service inquiry", crops: ["10% 50%", "45% 50%", "88% 50%"], tint: "rgba(225, 60, 70, 0.45)" },
  "flaneur-global": { subtitle: "Fine silver, gold and colour configurator", crops: ["12% 50%", "45% 50%", "88% 50%"], tint: "rgba(226, 170, 190, 0.5)" },
  rigx: { subtitle: "3D character tech with a live WebGL hero", crops: ["10% 50%", "45% 50%", "88% 50%"], tint: "rgba(70, 170, 240, 0.45)" },
  "ev-buying-co": { title: "EV Buying Co.", subtitle: "EV buyer lead site in Next.js", tint: "rgba(170, 220, 80, 0.45)" },
  "the-one-pill": { subtitle: "DTC supplement subscriptions", crops: ["10% 50%", "50% 50%", "90% 50%"], tint: "rgba(150, 175, 200, 0.5)" },
  neope: { subtitle: "Payments platform site in Next.js", tint: "rgba(140, 90, 230, 0.5)" },
  "new-york-cafe": { subtitle: "Cafe site with booking and order and collect", tint: "rgba(170, 50, 60, 0.45)" },
  "avara-sound-of-emotion": { title: "Avara", subtitle: "Spatial audio music web app", crops: ["5% 40%", "50% 40%", "95% 40%"], tint: "rgba(160, 120, 230, 0.5)" },
  "kelpie-build": { title: "Kelpie", subtitle: "Landscaping and groundworks site", tint: "rgba(200, 160, 80, 0.45)" },
  thrillpay: { subtitle: "Payments, deals and local discovery app", tint: "rgba(190, 110, 240, 0.45)" },
  "arlo-fulfilment": { subtitle: "Family-run 3PL warehouse site", tint: "rgba(200, 90, 50, 0.45)" },
  "flaneur-kara-gold": { title: "Flâneur Kara Gold", subtitle: "Luxury silk bedding collection", tint: "rgba(222, 196, 140, 0.5)" },
  "fishhawk-insurance": { title: "FishHawk Insurance", subtitle: "Florida insurance broker with address-first quotes", tint: "rgba(70, 120, 190, 0.45)" },
  "sag-harbor-decor": { subtitle: "Coastal home decor catalogue", tint: "rgba(130, 180, 210, 0.5)" },
  "eagle-electrolysis": { subtitle: "Clinic site with booking and patient guide", tint: "rgba(200, 162, 122, 0.5)" },
  "american-bullion-brokers": { title: "American Bullion", subtitle: "Precious metals platform with live prices", tint: "rgba(200, 170, 110, 0.5)" },
  "khushbu-choudhary": { title: "Khushbu Choudhary", subtitle: "Creator media kit and rate card", tint: "rgba(230, 150, 190, 0.5)" },
  qudrat: { subtitle: "Sustainable tableware brand site", tint: "rgba(140, 190, 120, 0.5)" },
  "qudrat-studio": { subtitle: "Creative studio with motion type", tint: "rgba(120, 120, 120, 0.45)" },
};

/** Cloudinary original from the portfolio data, capped like the other homepage images. */
const capCloudinary = (url: string) =>
  url.includes("/image/upload/") ? url.replace("/image/upload/", "/image/upload/c_limit,w_1400,q_auto,f_jpg/") : url;

/** Drops a " - subtitle" tail (hyphen, en or em dash) from long portfolio titles. */
const shortTitle = (title: string) => title.split(/\s[-\u2013\u2014]\s/)[0];

const ORDER = Object.keys(PROJECT_CARD_META);

/** Every project in src/data/portfolio.ts, so a new project shows up in the work slider automatically. */
export const FEATURED_PROJECTS: FeaturedProject[] = WORK_CATEGORIES.flatMap((category) =>
  category.items.map((item): FeaturedProject => {
    const meta = PROJECT_CARD_META[item.slug];
    return {
      slug: item.slug,
      title: meta?.title ?? shortTitle(item.title),
      subtitle: meta?.subtitle ?? item.tags.slice(0, 2).join(", "),
      year: item.year,
      href: ROUTES.caseStudy(category.slug, item.slug),
      image: item.imageUrl ? capCloudinary(item.imageUrl) : undefined,
      crops: meta?.crops ?? DEFAULT_CROPS,
      tint: meta?.tint ?? "rgba(180, 190, 170, 0.45)",
    };
  }),
).sort((a, b) => {
  const ia = ORDER.indexOf(a.slug);
  const ib = ORDER.indexOf(b.slug);
  return (ia === -1 ? ORDER.length : ia) - (ib === -1 ? ORDER.length : ib);
});

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export interface ServiceRow {
  title: string;
  sub: string;
  text: string;
  tags: string[];
  highlight?: string;
  image: string;
}

export const SERVICES_INTRO = {
  label: "Services",
  headingLines: ["One developer. One process.", "From idea to launch."],
  // COPY: new
  text: "Every store and app I build is made to bring results, not just look good.",
  link: { label: "Explore services", href: ROUTES.services },
};

// COPY: rows rewritten from src/data/services.ts and the founder skills list
export const SERVICE_ROWS: ServiceRow[] = [
  {
    title: "Idea & Strategy",
    sub: "Discovery and scope",
    text: "I turn your idea into a clear plan, sitemap and scope before any code is written.",
    tags: ["Research", "Sitemap", "Scope"],
    image: IMAGES.qudratStudio,
  },
  {
    title: "UI & Frontend",
    sub: "Interface and design system",
    text: "Pixel-perfect, responsive UI from Figma that feels easy from the first click.",
    tags: ["Figma to code", "Responsive UI", "Design system"],
    image: IMAGES.khushbu,
  },
  {
    title: "Shopify Development",
    sub: "Liquid themes and Shopify Plus",
    text: "Custom Liquid themes, sections and checkout flows, without slow app bloat.",
    tags: ["Liquid", "Shopify Plus", "Custom sections"],
    highlight: "Headless ready",
    image: IMAGES.flaneur,
  },
  {
    title: "Web Apps",
    sub: "Next.js, React, APIs",
    text: "Fast, reliable full-stack web apps built with Next.js, React and TypeScript.",
    tags: ["Next.js", "React", "TypeScript", "APIs"],
    highlight: "AI features included",
    image: IMAGES.avara,
  },
  {
    title: "WordPress",
    sub: "Business sites and CMS",
    text: "WordPress sites your team can edit, with clean builds and no plugin mess.",
    tags: ["WordPress", "CMS", "Landing pages"],
    image: IMAGES.newYorkCafe,
  },
  {
    title: "Speed & SEO",
    sub: "Core Web Vitals",
    text: "Sub-second loads and 95+ Lighthouse scores, so Google and buyers both stay.",
    tags: ["Core Web Vitals", "Technical SEO", "CRO"],
    image: IMAGES.rigx,
  },
  {
    title: "Launch & Care",
    sub: "Hosting, updates, support",
    text: "I launch your site and stay on for fixes, new sections and speed checks.",
    tags: ["Deploy", "Updates", "Support"],
    image: IMAGES.onePill,
  },
  {
    title: "Marketplaces",
    sub: "Amazon, Flipkart, eBay, Etsy",
    text: "Multi-channel catalogue management so your products stay in sync everywhere.",
    tags: ["Catalogues", "Listings", "Canva visuals"],
    image: IMAGES.karaGold,
  },
];

export const BUILT_TO_SCALE = {
  label: "Built to scale",
  items: ["Shopify stores", "Web apps", "Landing pages", "Dashboards", "E-commerce"],
};

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export type ProcessIcon = "idea" | "ux" | "ui" | "code" | "shield" | "rocket";

export interface ProcessStep {
  title: string;
  text: string;
  icon: ProcessIcon;
}

export const PROCESS_INTRO = {
  label: "Process",
  headingLines: ["From idea to launch,", "step by step."],
  // COPY: new
  text: "One developer from the first call to launch day. Clear steps, no surprises.",
  link: { label: "See how I work", href: ROUTES.services },
};

// COPY: new (based on src/data/howWeWork.ts)
export const PROCESS_STEPS: ProcessStep[] = [
  { title: "Idea", text: "I learn your goals and your buyers.", icon: "idea" },
  { title: "UX", text: "I map the pages and the flows.", icon: "ux" },
  { title: "UI", text: "I design the interface.", icon: "ui" },
  { title: "Development", text: "Built in Shopify, Next.js or WordPress.", icon: "code" },
  { title: "SEO & Speed", text: "Found on Google, fast and safe.", icon: "shield" },
  { title: "Launch", text: "Live, and I stay with you.", icon: "rocket" },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  status: "Available for new projects",
  hello: "Hello,",
  prefix: "I'm",
  rotating: ["Vikash Choudhary", "a Shopify developer", "a Next.js developer"],
  role: "Web & Shopify Developer, Jaipur",
  // Facts from src/data/founders.ts
  text: "1.5+ years building Shopify stores, Next.js apps and WordPress sites for brands in the US, UK, Europe and India. You work directly with me, from the first call to launch day.",
  primaryCta: { label: "Book a free call", href: ROUTES.contact },
  secondaryCta: { label: "More about me", href: ROUTES.about },
  badge: { name: "Vikash Choudhary", role: "Web & Shopify Developer", id: "VC-0001" },
};

export type ToolIcon =
  | "shopify"
  | "liquid"
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "wordpress"
  | "figma"
  | "html5"
  | "css3"
  | "nodejs";

export const TOOLS_LABEL = "Tools I use";

export const TOOLS: { name: string; icon: ToolIcon }[] = [
  { name: "Shopify", icon: "shopify" },
  { name: "Liquid", icon: "liquid" },
  { name: "Next.js", icon: "nextjs" },
  { name: "React", icon: "react" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Tailwind CSS", icon: "tailwind" },
  { name: "WordPress", icon: "wordpress" },
  { name: "Figma", icon: "figma" },
  { name: "HTML5", icon: "html5" },
  { name: "CSS3", icon: "css3" },
  { name: "Node.js", icon: "nodejs" },
];

/* ------------------------------------------------------------------ */
/* Testimonials (from src/data/testimonials.ts)                        */
/* ------------------------------------------------------------------ */

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  color: string;
  /** Case study link; left out when the project is no longer in the portfolio. */
  href?: string;
}

export const TESTIMONIALS_LABEL = "Testimonials";

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "The bespoke editorial theme Vikash built for Maison Nagi loads in under 0.6 seconds. His mastery of Shopify Liquid and speed optimization is world-class.",
    name: "Elena Rostova",
    role: "Creative Director",
    company: "Maison Nagi",
    initials: "ER",
    color: "#c9a46a",
  },
  {
    quote:
      "Vikash transformed our Shopify storefront and custom colour shade visualizer. Our mobile conversion rate jumped by 45%.",
    name: "Alexandre Laurent",
    role: "Brand Director",
    company: "Flâneur Global",
    initials: "AL",
    color: "#d48aa0",
    href: ROUTES.caseStudy("web", "flaneur-global"),
  },
  {
    quote:
      "Our clean-tech platform needed multilingual routing and solar calculators. Vikash delivered flawlessly, with a 99/100 Lighthouse score.",
    name: "Markus Gruber",
    role: "Technical Operations",
    company: "Solax24 Energy",
    initials: "MG",
    color: "#6fb58c",
  },
  {
    quote:
      "Our subscription funnel converted 42% in launch week. Vikash integrated Recharge subscriptions and custom cart upsells seamlessly.",
    name: "Oliver Sterling",
    role: "Co-Founder & CEO",
    company: "The One Pill UK",
    initials: "OS",
    color: "#7d9bc4",
    href: ROUTES.caseStudy("web", "the-one-pill"),
  },
];

/* ------------------------------------------------------------------ */
/* Support / care                                                      */
/* ------------------------------------------------------------------ */

export const SUPPORT = {
  // COPY: new. Words wrapped in [] are highlighted in green.
  statement:
    "Launch is just the beginning. I stay with you [after launch], keep your store fast, safe and up to date, and help you grow it with a plan built for your business.",
  care: {
    label: "Vikash care",
    headingLines: ["I don't disappear", "after launch."],
    text: "Hosting, updates and support handled by the same developer who built your site.",
    tags: ["Hosting", "Maintenance", "Updates", "Security", "Support"],
    statusRows: [
      { label: "Support request", value: "Done" },
      { label: "Hosting", value: "Online" },
      { label: "Security", value: "Protected" },
      { label: "Backup", value: "Completed" },
      { label: "Speed check", value: "98 / 100" },
      { label: "Theme update", value: "Shipped" },
    ],
  },
  growth: {
    label: "Optional · Custom",
    title: "Conversion & Growth",
    text: "A plan built for your store, goals and budget. No templates.",
    note: "Ask about it during your call",
  },
};

/* ------------------------------------------------------------------ */
/* FAQ (from src/data/faq.ts, shortened)                               */
/* ------------------------------------------------------------------ */

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_INTRO = {
  label: "FAQ",
  headingLines: ["Questions", "clients ask."],
  text: "Still have a question? Message me on WhatsApp or send an email.",
};

export const FAQS: FaqItem[] = [
  {
    question: "What do you build?",
    answer:
      "Custom Shopify themes and Liquid sections, headless stores, Next.js and React web apps, WordPress sites, plus speed and conversion work on existing stores.",
  },
  {
    question: "How long does it take?",
    answer:
      "A Shopify theme or landing page usually takes 2-3 weeks. Larger platforms or multi-feature web apps take 4-6 weeks. You get a clear milestone plan before I start.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. Most of my clients are in the US, UK and Europe. I keep things smooth across time zones with daily updates on Slack, WhatsApp and email.",
  },
  {
    question: "Can you build Shopify sections without slow apps?",
    answer:
      "Yes. I write clean, custom Liquid with as few third-party apps as possible, so bundle builders, swatches and cart drawers stay fast and secure.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Yes. After launch I offer ongoing support for new sections, conversion improvements, speed maintenance and catalogue updates.",
  },
  {
    question: "How do we start?",
    answer:
      "Send a message on the contact page, email or WhatsApp. We review your goals, agree on scope, and I start building with live preview links.",
  },
];

/* ------------------------------------------------------------------ */
/* Studio wordmark + CTA                                               */
/* ------------------------------------------------------------------ */

export const STUDIO = {
  left: "Vikash",
  right: "Studio",
  captionLeft: "Web & Shopify developer",
  captionRight: "From idea to launch",
};

export const CTA = {
  pill: "Brands I've built for",
  pillInitials: ["UM", "RX", "FG", "OP"],
  lineOne: "Have an idea?",
  lineTwoPrefix: "Let's",
  rotating: ["build it.", "launch it.", "ship it.", "grow it."],
  // COPY: new
  text: "Book a free discovery call. No commitment. I reply within 24 hours.",
  primary: { label: "Book a free call", href: ROUTES.contact },
  secondary: { label: "Send a message", href: CONTACT.whatsapp },
};

export interface StripTile {
  src: string;
  alt: string;
  size: "wide" | "square" | "stack";
  second?: { src: string; alt: string };
}

export const PROJECT_STRIP: StripTile[] = [
  { src: IMAGES.uniqMotors, alt: "UNIQ Motors website mockup", size: "wide" },
  { src: IMAGES.neope, alt: "Neope website mockup", size: "stack", second: { src: IMAGES.kelpie, alt: "Kelpie Landscape & Build website mockup" } },
  { src: IMAGES.rigx, alt: "RigX website mockup", size: "square" },
  { src: IMAGES.flaneur, alt: "Flâneur Global store mockup", size: "wide" },
  { src: IMAGES.evBuyingCo, alt: "EV Buying Co. website mockup", size: "stack", second: { src: IMAGES.sagHarbor, alt: "Sag Harbor Decor store mockup" } },
  { src: IMAGES.onePill, alt: "The One Pill store mockup", size: "square" },
  { src: IMAGES.newYorkCafe, alt: "New York Cafe website mockup", size: "wide" },
  { src: IMAGES.arlo, alt: "Arlo Fulfilment website mockup", size: "square" },
];
