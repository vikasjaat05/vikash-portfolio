import { Bot, Code2, Globe, Laptop, Monitor, Palette, ShoppingBag, Smartphone, Sparkles, Terminal, type LucideIcon } from "lucide-react";
import { ROUTES } from "@/lib/constants/routes";
import { CONTACT } from "@/lib/constants/site";

/**
 * Content of /about and /about/[slug]. Copy is the existing page copy (old AboutVideoHero,
 * TrustBar, WorkspaceGear, HOW_WE_WORK, CTA), moved here unchanged apart from long dashes
 * replaced by commas or plain hyphens (site-wide rule). Eyebrow labels were dropped (rule 1).
 */

export const ABOUT_HERO = {
  title: "The developer behind every pixel & line of code.",
  /** Lead paragraph; the name is set in bold by the component. */
  leadBefore: "Hi, I'm ",
  leadName: "Vikash Choudhary",
  leadAfter:
    ", an independent Web & Shopify Developer from Alwar, Rajasthan. I specialize in building high-speed e-commerce stores, custom Liquid themes, and scalable Next.js web applications that convert visitors into revenue.",
  primary: { label: "View Resume (CV)", href: ROUTES.resume },
  secondary: { label: "Explore Work (14)", href: ROUTES.work },
  video: {
    poster: "/images/about/about-hero-poster.webp",
    /** Re-encodes of the original 4K clip (no audio, faststart): 720p for phones, 1080p for larger screens. */
    mobile: "/videos/about-hero-720.mp4",
    desktop: "/videos/about-hero-1080.mp4",
  },
} as const;

export interface ExpertiseLink {
  label: string;
  icon: LucideIcon;
  href: string;
}

/** Same list as src/data/expertise.ts (old TrustBar), with paths from ROUTES. */
export const EXPERTISE_STRIP = {
  /** Was the "What We Do" eyebrow; now the accessible name of the strip. */
  label: "What We Do",
  items: [
    { label: "Shopify Plus & Liquid", icon: ShoppingBag, href: ROUTES.workCategory("web") },
    { label: "Web Applications", icon: Globe, href: ROUTES.workCategory("app") },
    { label: "AI Prompting & LLMs", icon: Bot, href: ROUTES.about },
    { label: "Next.js & React", icon: Code2, href: ROUTES.workCategory("web") },
    { label: "UI / UX & Frontend", icon: Palette, href: ROUTES.workCategory("web") },
    { label: "Speed Optimization", icon: Sparkles, href: ROUTES.workCategory("web") },
  ] satisfies ExpertiseLink[],
};

export const PROFILE = {
  title: "The developer behind every pixel.",
  text: "Direct communication, high-end engineering, and fast turnaround, built to perform from day one.",
  highlightsTitle: "Key Highlights",
  skillsTitle: "Core Skills & Tools",
  resumeCta: { label: "View & Download Resume", href: ROUTES.resume },
  profileCta: "View Dedicated Profile",
  viewProfile: "View Profile",
} as const;

export const PRINCIPLES = {
  title: "How I operate.",
  items: [
    { title: "Discovery call", desc: "We learn your goals, constraints, and what success actually looks like." },
    { title: "Scope & quote", desc: "A clear proposal with timeline and price, no vague retainers." },
    { title: "Build in the open", desc: "Weekly check-ins with the actual people building your project." },
    { title: "Ship & support", desc: "We launch, monitor, and stay on for the fixes that come after." },
  ],
} as const;

export const ABOUT_STATS = [
  { value: 1, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
] as const;

export interface GearItem {
  title: string;
  category: string;
  icon: LucideIcon;
  description: string;
  badge: string;
}

export const WORKSPACE = {
  title: "Hardware, Accessories & AI Tools.",
  text: "The everyday gear, Apple hardware, responsive testing devices, and AI-accelerated workflows I use to build world-class storefronts and web apps.",
  groups: [
    {
      id: "hardware",
      title: "Hardware & Devices",
      icon: Laptop,
      items: [
        {
          title: "MacBook Pro (Latest Apple Silicon)",
          category: "Primary Workstation",
          icon: Laptop,
          description:
            "My primary development powerhouse for compiling Next.js applications, local Shopify CLI theme serving, and high-performance frontend workflows.",
          badge: "Hardware",
        },
        {
          title: "Mobile Testing Devices",
          category: "Responsive QA & Testing",
          icon: Smartphone,
          description:
            "Real device testing (iOS & Android) to ensure sub-second touch responsiveness, frictionless mobile cart drawers, and cross-browser perfection.",
          badge: "Mobile Testing",
        },
        {
          title: "Ultra-Wide 4K Display Setup",
          category: "Workspace Visuals",
          icon: Monitor,
          description:
            "Dual-pane workspace for simultaneous live coding, responsive viewport emulation, and Figma/Canva design inspection.",
          badge: "Display",
        },
      ] satisfies GearItem[],
    },
    {
      id: "ai",
      title: "AI Engineering & Software",
      icon: Sparkles,
      items: [
        {
          title: "AI Prompt Engineering & LLM Workflows",
          category: "Generative AI",
          icon: Bot,
          description:
            "Advanced prompt engineering using Claude, GPT-4o, and Gemini to rapidly prototype architectures, automate boilerplate, and debug complex UI logic.",
          badge: "AI Workflow",
        },
        {
          title: "Cursor & VS Code Dev Environment",
          category: "Code Editor & Terminal",
          icon: Terminal,
          description:
            "Equipped with custom zsh configs, Turbopack, TypeScript linting, and Shopify CLI integrations for ultra-fast deployment cycles.",
          badge: "IDE",
        },
        {
          title: "Canva & UI Prototyping Tools",
          category: "Design & Assets",
          icon: Palette,
          description:
            "Crafting marketing banners, social assets, UI wireframes, and vector components that elevate storefront branding.",
          badge: "Design",
        },
      ] satisfies GearItem[],
    },
  ],
};

/** Closing call to action (old red CTA block). */
export const TALK_CTA = {
  title: ["Got a project in mind?", "Let's talk."],
  text: "Let's build something great",
  primary: { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
} as const;

/** /about/[slug] labels (first name is filled in by the page). */
export const MEMBER = {
  breadcrumbParent: { label: "About", href: ROUTES.about },
  aboutTitle: (firstName: string) => `About ${firstName}`,
  highlightsTitle: "Highlights",
  back: { label: "Back to portfolio", href: ROUTES.home },
  skillsTitle: "Skills & tools.",
  workTitle: (categoryLabel: string) => `${categoryLabel} projects.`,
  statsLabel: "By the numbers",
  project: {
    wip: "In Active Development",
    password: "Password:",
    caseStudy: "Case Study Details",
    live: "Live Website",
  },
} as const;
