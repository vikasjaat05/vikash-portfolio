import { ROUTES } from "@/lib/constants/routes";
import { WORK_CATEGORIES } from "@/data/portfolio";

/**
 * Content for the redesigned homepage (home-v2).
 * Facts (projects, clients, skills, contact) come from src/data/* and the founder profile.
 * Lines marked "COPY: new" are new marketing copy written for this layout and should be
 * reviewed by Vikash before launch (see docs/PRODUCTION_CHECKLIST.md).
 */

const CLD = "https://res.cloudinary.com/dh0amtajw/image/upload";

/** Cloudinary delivery URL capped at a sensible width, so the image optimizer never pulls multi-MB PNG originals. */
const cld = (path: string, width = 1400) => `${CLD}/c_limit,w_${width},q_auto,f_jpg/${path}`;

export const IMAGES = {
  maisonNagi: cld("v1783577413/eda9108d-48f3-4060-878a-234360ddd785_toe3tv.png"),
  solax: cld("v1783577279/25b3c37a-add8-4e2e-920a-fa6239df736b_jyz3ni.png"),
  flaneur: cld("v1783576778/1fd8772d-4e80-4c1e-b1bb-36b5fe9ed7f4_nda3wy.png"),
  karaGold: cld("v1783577189/b67930ea-cd12-4142-b068-f009683ec548_p1nex0.png"),
  unphltered: cld("v1783577098/e8164b24-b97f-42ef-a48f-e5dfb63aded4_w5xeyx.png"),
  sagHarbor: cld("v1783577015/e7e8aa79-c5bd-4a65-b0ae-06dc47b98be7_rmq3nb.png"),
  qudrat: cld("v1783576527/556aed7f-c087-46f1-801c-c8c3b753af25_qzqgo3.png"),
  pta: cld("v1783576359/aa6dfd4f-b3ac-4bf6-9fa1-4c5f97cfa778_f1dhyt.png"),
  onePill: cld("v1783576141/c4d153ce-3542-4d18-b23c-db08ab437ff1_x5afk7.png"),
  qudratStudio: cld("v1783576020/4c21a91e-61b4-43be-93f0-737063ae7c70_ylkfat.png"),
  americanBullion: cld("v1783575671/3b583671-ecd8-4b41-b2da-7e6ad7a929bd_abvu7r.png"),
  avara: cld("v1787134027/Screenshot_2026-08-18_at_6.09.38_PM_tbjwvk.png"),
  khushbu: cld("v1788502321/Screenshot_2026-09-04_at_11.40.24_AM_idfmxf.png"),
  /** Portrait used on the hanging ID badge (same image as the founder avatar / OG image). */
  portrait: cld("v1783076813/ChatGPT_Image_Jul_3_2026_12_25_31_PM_t7giml.png", 900),
} as const;

export const CONTACT = {
  email: "vikkijaat800@gmail.com",
  phoneDisplay: "+91 80001 65311",
  phoneHref: "tel:+918000165311",
  whatsapp: "https://wa.me/918000165311?text=Hi%20Vikash,%20I%20would%20like%20to%20discuss%20a%20project.",
  location: "Jaipur, India",
} as const;

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "whatsapp" | "x" | "mail";
}

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/vikasjaat05", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/vikash-choudhary", icon: "linkedin" },
  { label: "WhatsApp", href: CONTACT.whatsapp, icon: "whatsapp" },
  { label: "X", href: "https://x.com/vikasjaat05", icon: "x" },
  { label: "Email", href: `mailto:${CONTACT.email}`, icon: "mail" },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export interface MegaLink {
  label: string;
  hint: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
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
    mega: {
      title: "Selected work",
      links: [
        { label: "Maison Nagi", hint: "Shopify Plus, luxury fashion", href: ROUTES.caseStudy("web", "maison-nagi") },
        { label: "Solax24 Energy", hint: "Next.js, clean-tech platform", href: ROUTES.caseStudy("web", "solax24") },
        { label: "Flâneur Global", hint: "Shopify Plus, colour configurator", href: ROUTES.caseStudy("web", "flaneur-global") },
        { label: "The One Pill", hint: "DTC Shopify subscriptions", href: ROUTES.caseStudy("web", "the-one-pill") },
        { label: "Avara", hint: "React spatial audio app", href: ROUTES.caseStudy("app", "avara-sound-of-emotion") },
        { label: "All projects", hint: "Every store and web app", href: ROUTES.work },
      ],
      feature: {
        title: "Maison Nagi",
        text: "0.6s average page load and +38% mobile conversion.",
        href: ROUTES.caseStudy("web", "maison-nagi"),
        image: IMAGES.maisonNagi,
      },
    },
  },
  {
    label: "Services",
    href: ROUTES.services,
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
        image: IMAGES.solax,
      },
    },
  },
  { label: "About", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
];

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

export interface CarouselImage {
  src: string;
  alt: string;
  /** object-position so a wide mockup can show its laptop, tablet or phone */
  position: string;
}

export const HERO_CAROUSEL: CarouselImage[] = [
  { src: IMAGES.maisonNagi, alt: "Maison Nagi Shopify store on laptop and phone", position: "30% 50%" },
  { src: IMAGES.flaneur, alt: "Flâneur Global jewellery store mockup", position: "50% 50%" },
  { src: IMAGES.avara, alt: "Avara music web app interface", position: "20% 50%" },
  { src: IMAGES.solax, alt: "Solax24 Energy website on several devices", position: "35% 50%" },
  { src: IMAGES.onePill, alt: "The One Pill supplement store mockup", position: "60% 50%" },
  { src: IMAGES.pta, alt: "PTA Custom apparel store mockup", position: "40% 50%" },
  { src: IMAGES.karaGold, alt: "Kara Gold jewellery collection page", position: "70% 50%" },
  { src: IMAGES.qudrat, alt: "Qudrat Foundation website mockup", position: "35% 50%" },
  { src: IMAGES.sagHarbor, alt: "Sag Harbor Decor furniture store mockup", position: "45% 50%" },
  { src: IMAGES.unphltered, alt: "Unphltered streetwear store mockup", position: "30% 50%" },
  { src: IMAGES.americanBullion, alt: "American Bullion Brokers website", position: "55% 50%" },
  { src: IMAGES.khushbu, alt: "Khushbu Choudhary media kit website", position: "60% 50%" },
];

export interface BrandMark {
  name: string;
  style: "serif" | "wide" | "bold" | "mono" | "light";
}

export const BRANDS_LABEL = "Brands I've built for";

export const BRANDS: BrandMark[] = [
  { name: "Maison Nagi", style: "serif" },
  { name: "SOLAX24", style: "wide" },
  { name: "Flâneur", style: "serif" },
  { name: "The One Pill", style: "bold" },
  { name: "PTA Custom", style: "wide" },
  { name: "Qudrat", style: "light" },
  { name: "American Bullion", style: "bold" },
  { name: "Sag Harbor Decor", style: "serif" },
  { name: "Hallmark Gold", style: "mono" },
  { name: "UNPHLTERED", style: "wide" },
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
  "maison-nagi": { subtitle: "Luxury fashion on Shopify Plus", crops: ["8% 50%", "45% 50%", "92% 50%"], tint: "rgba(214, 186, 140, 0.55)" },
  solax24: { subtitle: "Clean-tech platform in Next.js", tint: "rgba(120, 190, 150, 0.5)" },
  "flaneur-global": { subtitle: "Fine silver, gold and colour configurator", crops: ["12% 50%", "45% 50%", "88% 50%"], tint: "rgba(226, 170, 190, 0.5)" },
  "the-one-pill": { subtitle: "DTC supplement subscriptions", crops: ["10% 50%", "50% 50%", "90% 50%"], tint: "rgba(150, 175, 200, 0.5)" },
  ptacustom: { subtitle: "Custom team apparel builder", crops: ["8% 50%", "45% 50%", "92% 50%"], tint: "rgba(220, 120, 110, 0.45)" },
  "avara-sound-of-emotion": { title: "Avara", subtitle: "Spatial audio music web app", crops: ["5% 40%", "50% 40%", "95% 40%"], tint: "rgba(160, 120, 230, 0.5)" },
  "flaneur-kara-gold": { title: "Flâneur Kara Gold", subtitle: "Luxury silk bedding collection", tint: "rgba(222, 196, 140, 0.5)" },
  unphltered: { title: "Unphltered", subtitle: "Streetwear store with drop countdowns", tint: "rgba(140, 140, 140, 0.45)" },
  "sag-harbor-decor": { subtitle: "Coastal home decor catalogue", tint: "rgba(130, 180, 210, 0.5)" },
  qudrat: { subtitle: "Sustainable tableware brand site", tint: "rgba(140, 190, 120, 0.5)" },
  "qudrat-studio": { subtitle: "Creative studio with motion type", tint: "rgba(120, 120, 120, 0.45)" },
  "hallmark-gold": { subtitle: "Fine jewellery with live gold rates", tint: "rgba(220, 180, 90, 0.5)" },
  "american-bullion-brokers": { title: "American Bullion", subtitle: "Precious metals platform with live prices", tint: "rgba(200, 170, 110, 0.5)" },
  "khushbu-choudhary": { title: "Khushbu Choudhary", subtitle: "Creator media kit and rate card", tint: "rgba(230, 150, 190, 0.5)" },
  "zhongpan-client": { title: "Zhongpan", subtitle: "Cross-border multi-currency store", tint: "rgba(210, 110, 100, 0.45)" },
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
    image: IMAGES.maisonNagi,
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
    image: IMAGES.qudrat,
  },
  {
    title: "Speed & SEO",
    sub: "Core Web Vitals",
    text: "Sub-second loads and 95+ Lighthouse scores, so Google and buyers both stay.",
    tags: ["Core Web Vitals", "Technical SEO", "CRO"],
    image: IMAGES.solax,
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
  href: string;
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
    href: ROUTES.caseStudy("web", "maison-nagi"),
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
    href: ROUTES.caseStudy("web", "solax24"),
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
  pillInitials: ["MN", "S24", "FG", "OP"],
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
  { src: IMAGES.solax, alt: "Solax24 Energy website mockup", size: "wide" },
  { src: IMAGES.qudrat, alt: "Qudrat website mockup", size: "stack", second: { src: IMAGES.unphltered, alt: "Unphltered store mockup" } },
  { src: IMAGES.maisonNagi, alt: "Maison Nagi store mockup", size: "square" },
  { src: IMAGES.flaneur, alt: "Flâneur Global store mockup", size: "wide" },
  { src: IMAGES.pta, alt: "PTA Custom store mockup", size: "stack", second: { src: IMAGES.sagHarbor, alt: "Sag Harbor Decor store mockup" } },
  { src: IMAGES.onePill, alt: "The One Pill store mockup", size: "square" },
  { src: IMAGES.americanBullion, alt: "American Bullion Brokers website", size: "wide" },
  { src: IMAGES.karaGold, alt: "Kara Gold collection mockup", size: "square" },
];

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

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

export const CHAT_BUBBLE = "Hi! Got a project? Message me on WhatsApp.";
