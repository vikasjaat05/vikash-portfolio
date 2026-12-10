import { CONTACT } from "@/lib/constants/site";
import { ROUTES } from "@/lib/constants/routes";
import type { HeroClipSource } from "@/features/company/components/hero-clip";

/**
 * Content of the pricing page (PricingVideoHero, Testimonials, FAQ). Copy is the existing
 * copy, unchanged apart from long dashes replaced by commas or plain hyphens.
 * Reviews come from src/data/testimonials.ts (shared).
 */

export const PRICING_HERO = {
  title: "Answers, and proof it works",
  lead: "Everything clients usually ask before starting a project, plus what they had to say once it shipped.",
  action: { label: "See Reviews", href: "#testimonials" },
  clip: {
    poster: "/images/pricing/pricing-hero-poster.webp",
    mobile: "/videos/pricing-hero-720.mp4",
    desktop: "/videos/pricing-hero-1080.mp4",
  } satisfies HeroClipSource,
} as const;

export const REVIEWS_INTRO = {
  title: "Trusted by founders across global markets.",
} as const;

export const FAQ_INTRO = {
  title: "Got questions? Here are answers.",
} as const;

/** From src/data/faq.ts (en dashes in the timeline answer replaced by hyphens). */
export const PRICING_FAQS = [
  {
    question: "What core services do you provide?",
    answer:
      "I specialize in custom Shopify theme development, Shopify Liquid coding, headless commerce setups, Next.js & React web applications, conversion rate optimization (CRO), and Core Web Vitals speed optimization.",
    category: "Services",
  },
  {
    question: "Do you work with international clients across different time zones?",
    answer:
      "Yes. Most of my client projects are based in the United States, United Kingdom, and Europe (such as UNIQ Motors, The One Pill, EV Buying Co., New York Cafe). I ensure smooth asynchronous communication with daily updates via Slack, WhatsApp, and email.",
    category: "Collaboration",
  },
  {
    question: "Can you build custom Shopify Liquid sections without slow apps?",
    answer:
      "Absolutely. I believe in clean, bespoke Liquid coding with minimal third-party apps to keep stores lightweight, fast-loading, and secure. Everything from custom bundle builders and color swatches to interactive cart drawers can be coded natively.",
    category: "Shopify",
  },
  {
    question: "How fast can you deliver a typical project?",
    answer:
      "A tailored Shopify theme or landing page build typically takes 2-3 weeks. Larger custom platforms or multi-feature web apps usually take 4-6 weeks. I provide a clear milestone breakdown before starting.",
    category: "Timeline",
  },
  {
    question: "Do you offer post-launch support and ongoing optimization?",
    answer:
      "Yes. After launching, I provide continuous support retainers covering new promotional sections, conversion improvements, speed maintenance, and catalog management.",
    category: "Support",
  },
  {
    question: "What is your process to start a new project?",
    answer:
      "You can send an inquiry via the Contact page or email me directly at vikkijaat800@gmail.com (or WhatsApp at +91 8000165311). We'll review your goals and wireframes, agree on scope, and begin development with real-time preview links.",
    category: "Getting Started",
  },
] as const;

/** "Still have questions" box under the FAQ. */
export const FAQ_HELP = {
  title: "Have a specific question in mind?",
  text: "Feel free to reach out directly, response within 2-4 hours.",
  email: { label: "Email Me", href: `mailto:${CONTACT.email}` },
  contact: { label: "Contact Page", href: ROUTES.contact },
} as const;
