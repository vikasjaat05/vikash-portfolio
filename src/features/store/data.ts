import { cld } from "@/lib/constants/media";
import { CONTACT } from "@/lib/constants/site";

/**
 * Content of the portfolio store (/buy-portfolio). Copy is the existing page copy, moved out
 * of the old components unchanged apart from long dashes (site-wide rule). Prices, currency
 * logic, the cart and the order calls stay in CartContext / CheckoutModal (src/components).
 */

/** Store item titles use long dashes ("Victor <long dash> ..."). Shown with a colon on the page; the data and order payloads keep the original title. */
export const displayTitle = (title: string) => title.replace(/\s+[\u2014\u2013]\s+/g, ": ");

const CLD_UPLOAD = "https://res.cloudinary.com/dh0amtajw/image/upload/";

/** Store item images are Cloudinary originals (multi-MB PNGs); serve a capped JPEG through cld() instead. */
export const productImage = (url: string, width = 1600) =>
  url.startsWith(CLD_UPLOAD) ? cld(url.slice(CLD_UPLOAD.length), width) : url;

/** English copy of the hero (TRANSLATIONS.en in CartContext; the store only renders English). */
export const STORE_HERO = {
  titleLines: ["Award-Winning", "Portfolio Themes &", "Digital Craft."],
  lead: "Production-tested Next.js 16 + React 19 source code, luxury Shopify storefronts, and bespoke UI/UX systems. Every purchase includes an official commercial certificate and direct developer setup.",
  exploreCatalog: "Explore Catalog",
  ratedBy: "Rated 4.9/5 by 350+ developers",
  liveShoppers: "28 shoppers live",
  video: {
    poster: "/images/store/store-hero-poster.webp",
    /** Re-encodes of the original clip (no audio, faststart): 720px for phones, 1216px for larger screens. */
    mobile: "/videos/store-hero-720.mp4",
    desktop: "/videos/store-hero-1080.mp4",
    label: "Painted alpine panorama: a lone hiker with a pink backpack faces a snow-capped peak above a sea of clouds",
  },
} as const;

export interface RecentPurchase {
  name: string;
  item: string;
  time: string;
}

export const RECENT_PURCHASES: RecentPurchase[] = [
  { name: "Dev from San Francisco", item: "Cyber Ronin 2026", time: "2m ago" },
  { name: "Founder from Berlin", item: "Maison Luxury Shopify", time: "5m ago" },
  { name: "Agency from London", item: "Figma Cyber UI Kit", time: "11m ago" },
  { name: "Creator from Bangalore", item: "Minimalist Bento Theme", time: "18m ago" },
  { name: "Engineer from Tokyo", item: "Solax CleanTech Platform", time: "24m ago" },
  { name: "Studio from Dubai", item: "Liquid Glass Motion Kit", time: "31m ago" },
];

export const MARQUEE_ITEMS = [
  "NEXT.JS 16 APP ROUTER",
  "REACT 19 CORE",
  "60FPS LIQUID GLASS DOCK",
  "SUPABASE PIN CMS",
  "COMMERCIAL LICENSE INCLUDED",
  "SUB-SECOND 0.4S LOADS",
  "FREE VERCEL & SUPABASE DEPLOY",
  "1-ON-1 WHATSAPP SUPPORT",
];

/** The five preview cards that sat under the old hero. */
export const HERO_HIGHLIGHTS = {
  tech: {
    tags: ["Next.js 16", "React 19", "Tailwind v4", "Supabase", "Lenis 60fps"],
    metricLabel: "Lighthouse",
    metricValue: "99 / 100",
  },
  storefront: {
    image: "v1783577413/eda9108d-48f3-4060-878a-234360ddd785_toe3tv.png",
    alt: "Maison Store",
    stats: [
      { label: "Load Speed", value: "0.6s Avg" },
      { label: "Conversion", value: "+38% Mobile" },
    ],
  },
  cms: {
    label: "Navigation & CMS",
    title: "Site Search + PIN-Protected CMS",
    note: "Draft / Publish Safety",
  },
  certificate: {
    label: "Official Verification",
    title: "Signed Certificate",
    text: "Downloadable PNG/PDF",
    note: "Personalized with your name",
  },
  delivery: {
    label: "Support & Delivery",
    title: "Instant Access",
    items: ["WhatsApp 1-on-1", "GitHub Repo Invite"],
  },
} as const;

export const STORE_VALUE = {
  title: "Engineered for founders & creators who refuse to look ordinary or settle for generic templates.",
  cards: {
    tech: {
      label: "Zero Technical Debt",
      badge: "99 Google Lighthouse",
      title: "Production-Tested Next.js 16 & React 19",
      text: "Every line of code is structured with strict TypeScript, Tailwind CSS v4, and 60fps Lenis physics. No jQuery, no abandoned npm plugins, and zero unnecessary bundle weight.",
      tags: ["TypeScript Strict", "Tailwind v4", "Next.js 16", "React 19 Concurrent", "Supabase PIN CMS", "Lenis 60fps"],
    },
    license: {
      label: "License Guarantee",
      title: "100% Commercial",
      text: "Full perpetual deployment freedom. Build for your personal startup or client contracts with zero royalties and a verifiable signed certificate.",
      points: ["Unlimited Client Builds", "Signed PDF/PNG"],
    },
    setup: {
      label: "Rapid Deployment",
      title: "Turnkey 48-Hour Setup",
      text: "Need it live immediately? Vikash personally configures custom DNS on Vercel/Cloudflare, connects your Supabase environment, and uploads your project assets.",
      noteLabel: "Included with Turnkey Option:",
      note: "DNS • Domain • Vercel • CMS",
    },
    record: {
      label: "Track Record",
      title: "50+ Shipped Brands",
      text: "Engineered for luxury fashion houses, clean technology companies, and venture-backed founders across the United States, Austria, and India.",
      stats: ["Lighthouse Score: 98-100", "Avg Load: 0.4s"],
    },
  },
  clientsTitle: "Verified Production Codebases Built By Vikash:",
  clientsStatus: "All 100% Live In Production",
} as const;

export interface RealClient {
  name: string;
  location: string;
  tag: string;
}

export const REAL_CLIENTS: RealClient[] = [
  { name: "Maison Nagi", location: "New York, USA", tag: "Luxury Fashion" },
  { name: "Solax24 GmbH", location: "Vienna, Austria", tag: "CleanTech SaaS" },
  { name: "Flâneur Global", location: "Global / India", tag: "High-AOV Commerce" },
  { name: "Qudrat Studio", location: "Bangalore, India", tag: "Bio-Innovations" },
  { name: "Sag Harborhamptons", location: "Hamptons, USA", tag: "DTC Lifestyle" },
];

export const STORE_CATALOG = {
  title: "Curated Themes, UI Kits & Storefronts.",
  text: "Acquire battle-tested source code with 100% commercial freedom. Instant GitHub repo invite, signed license certificate, and personal developer setup by Vikash.",
  trust: {
    rating: "4.9/5 Rating",
    ratingNote: "(120+ Founders)",
    delivery: "Instant GitHub & Figma Delivery",
    freedom: "100% Commercial Freedom",
  },
  searchPlaceholder: "Search themes or tech...",
  clearSearch: "Clear search",
  sortLabel: "Sort catalog items",
  sortOptions: [
    { value: "featured", label: "Sort: Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
  ],
  bestseller: "Bestseller",
  livePreview: "Live Preview",
  save: "Save 30%",
  add: "Add",
  added: "Added!",
  addTitle: "Add to Cart",
  buyNow: "Buy Now",
  emptyTitle: "No items found",
  emptyText: "Try choosing another category or clearing your search.",
  browserVersion: "v2.4",
  domainShopify: "storefront.live",
  domainDefault: "app.nextjs16.dev",
} as const;

export type SortKey = "featured" | "price-asc" | "price-desc";

export const BESPOKE = {
  badge: "Bespoke 1-of-1 Build",
  turnaround: "Turnkey Launch in 4 Days",
  title: "Need a Bespoke 1-of-1 Custom Theme?",
  text: "Can't find your exact aesthetic? Let Vikash engineer a custom 1-of-1 portfolio theme, agency showcase, or bespoke Shopify storefront tailored directly to your personal brand and vision.",
  perks: [
    "1-on-1 Architecture Session on WhatsApp",
    "Custom 60fps Framer Motion Animations",
    "Supabase PIN CMS & Private GitHub Handover",
    "Full Perpetual Commercial Ownership Rights",
  ],
  boxLabel: "Direct Developer Access",
  boxTitle: "Personal Project Build",
  boxStatus: "Active & Booking for this month",
  cta: "Consult on WhatsApp",
  href: "https://wa.me/918278670857?text=Hi%20Vikash,%20I%20am%20interested%20in%20a%20bespoke%20custom%20portfolio%20website%20build!",
} as const;

export const STORE_FAQ = {
  title: "Frequently Asked Questions.",
  text: "Everything you need to know about purchasing source code, commercial licensing, turnkey setup, and instant repository delivery.",
  help: {
    status: "Direct WhatsApp Assistance",
    title: "Have a question before buying?",
    text: "Message Vikash directly for instant help with tech compatibility, custom requirements, or corporate invoicing.",
    cta: "Chat with Vikash on WhatsApp",
    href: "https://wa.me/918278670857?text=Hi%20Vikash,%20I%20have%20a%20question%20before%20purchasing%20a%20portfolio%20theme%20or%20design.",
  },
  items: [
    {
      question: "How do I receive the files or source code once I purchase?",
      answer:
        "For codebases (Next.js themes & component libraries), you receive immediate access to the GitHub repository along with a downloadable ZIP archive containing documentation and environment setup guides. For Figma files, you get an instant duplicate link and .fig file. For Shopify themes, you receive the installable theme .zip.",
    },
    {
      question: "Can I use these themes and designs for client commercial projects?",
      answer:
        "Yes, 100%! All items include full commercial rights. You can use them for your personal portfolio, your agency, or customize and deploy them for your paying clients without any royalties or forced attributions.",
    },
    {
      question: "Can Vikash customize and launch the theme for me?",
      answer:
        "Yes! If you want a hands-off experience, select the 'Done-For-You Turnkey Setup' or reach out via WhatsApp. Vikash personally configures your custom domain, connects DNS on Vercel/Cloudflare, uploads your projects and resume, and tailors the colors for a small setup fee.",
    },
    {
      question: "What if I need help or run into setup issues?",
      answer:
        "Every product includes direct developer support from Vikash Choudhary via WhatsApp and email. If you ever hit an issue installing dependencies, configuring Supabase, or connecting your domain, you can reach out directly.",
    },
    {
      question: "Which payment methods are accepted?",
      answer:
        "We accept international payments (Credit/Debit Card, Stripe, PayPal, Wire Transfer) as well as all Indian domestic payments (UPI, GPay, PhonePe, Paytm, and NetBanking).",
    },
    {
      question: "Are updates included with my purchase?",
      answer:
        "Yes. When Next.js, Tailwind CSS, or dependencies receive major version updates, you receive free lifetime repository updates and improvements.",
    },
  ],
} as const;

/** Closing call to action (was the shared CTA component). */
export const STORE_CTA = {
  title: ["Got a project", "in mind? Let's talk."],
  email: CONTACT.email,
  href: `mailto:${CONTACT.email}`,
} as const;

/** Popular regions in the country selector. */
export const POPULAR_COUNTRIES = ["IN", "US", "GB", "AE", "DE", "JP", "CA", "AU"];
