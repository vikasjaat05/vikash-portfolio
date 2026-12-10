import { CONTACT } from "@/lib/constants/site";

/**
 * Content of the contact page. Copy is the existing page copy, unchanged apart from long
 * dashes replaced by commas or plain hyphens (site-wide rule).
 */

export const CONTACT_HERO = {
  title: "Let's start something.",
  lead: "Tell us where you're headed. We'll reply within one business day with next steps, no sales runaround.",
  emailPlaceholder: "Your email address",
  emailLabel: "Your email address",
  submitLabel: "Get Started",
  features: ["Web & Shopify", "App Development", "Digital Marketing"],
  video: {
    poster: "/images/contact/contact-hero-poster.webp",
    /** Portrait crops of the original 4K clip: 720px for phones, 1080px for larger screens. */
    mobile: "/videos/contact-hero-720.mp4",
    desktop: "/videos/contact-hero-1080.mp4",
  },
} as const;

export const CONTACT_INTRO = {
  title: "Let's build something exceptional.",
  text: "Reach out directly via Email, WhatsApp, or submit your project details below. I typically respond within 2-4 hours.",
} as const;

export type ChannelIcon = "mail" | "whatsapp" | "phone" | "location";

export interface ContactChannel {
  icon: ChannelIcon;
  label: string;
  value: string;
  subtext: string;
  href: string | null;
  actionLabel: string | null;
}

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    icon: "mail",
    label: "Direct Email",
    value: CONTACT.email,
    subtext: "Best for project briefs & inquiries",
    href: `mailto:${CONTACT.email}`,
    actionLabel: "Send Email",
  },
  {
    icon: "whatsapp",
    label: "WhatsApp Chat",
    value: "+91 8000165311",
    subtext: "Instant quick chat & consultations",
    href: CONTACT.whatsapp,
    actionLabel: "Chat on WhatsApp",
  },
  {
    icon: "phone",
    label: "Phone Call",
    value: "+91 8000165311",
    subtext: "Direct voice line (10 AM - 8 PM IST)",
    href: CONTACT.phoneHref,
    actionLabel: "Call Directly",
  },
  {
    icon: "location",
    label: "Location",
    value: "Alwar, Rajasthan, India",
    subtext: "Available for global remote client work",
    href: null,
    actionLabel: null,
  },
];

export const CONTACT_FORM = {
  title: "Send a Project Brief",
  text: "Fill in your project requirements for an instant consultation.",
  budgets: ["Under $5k", "$5k - $15k", "$15k - $50k", "$50k+"],
  services: [
    "Shopify Store / Theme",
    "Web Application (Next.js)",
    "AI Prompting & Automation",
    "Speed & CRO Optimization",
  ],
  planService: "Agency plan enquiry",
  labels: {
    name: "Full name",
    email: "Email",
    company: "Company",
    budget: "Budget",
    service: "What do you need help with?",
    message: "Project details",
  },
  placeholders: {
    name: "Jane Doe",
    email: "jane@company.com",
    company: "Company name (optional)",
    message: "Tell us a bit about your project, timeline, and goals...",
  },
  submit: "Send Message",
  sending: "Sending...",
  successTitle: "Message sent.",
  successText: "Thanks for reaching out, we'll get back to you within one business day.",
  errors: {
    generic: "Something went wrong. Please try again.",
    network: "Network error, please check your connection and try again.",
  },
} as const;
