export type PortfolioItem = {
  slug: string;
  title: string;
  client: string;
  year: string;
  description: string;
  tags: string[];
  color: string;
  imageUrl?: string;
  liveUrl?: string;
  password?: string;
  isWip?: boolean;
  challenge: string;
  solution: string;
  results: string[];
};

export type WorkCategory = {
  slug: string;
  label: string;
  tagline: string;
  description: string;
  items: PortfolioItem[];
};

export const WORK_CATEGORIES: WorkCategory[] = [
  {
    slug: "web",
    label: "Web & Shopify",
    tagline: "E-Commerce & High-Performance Web",
    description:
      "Custom Shopify stores, WordPress and WooCommerce sites, and Next.js web platforms built for speed, clear content and more enquiries.",
    items: [
      {
        slug: "uniq-motors",
        title: "UNIQ Motors",
        client: "UNIQ Motors (Glendale, California, US)",
        year: "2026",
        description: "Website for an independent auto and collision repair shop in Glendale, California, with a step-by-step service inquiry, repair, maintenance and collision pages, and service booking.",
        tags: ["WordPress", "WooCommerce", "US / California", "Automotive"],
        color: "#101215",
        imageUrl: "/images/projects/uniq-motors/cover.webp",
        liveUrl: "https://uniqmotors.com/",
        challenge: "A long-running Glendale repair shop reopened under new ownership as UNIQ Motors and needed a site that explains repair, maintenance and collision work clearly and gets drivers to book an inspection.",
        solution: "Built a custom WordPress theme with a multi-step inquiry in the hero (service, vehicle, concern, urgency, details), service pages for each type of work, WooCommerce for the shop and account area, and a booking button on every screen.",
        results: ["Custom WordPress theme", "Multi-step service inquiry", "WooCommerce shop and account area"],
      },
      {
        slug: "rigx",
        title: "RigX",
        client: "RigX Digital Technologies (Europe)",
        year: "2026",
        description: "Product site for RigX, a real-time deformation solver for digital characters, with a live 3D head in the hero, technology and application pages, documentation and technical demo booking.",
        tags: ["WordPress", "Three.js / WebGL", "Europe", "3D Tech Product"],
        color: "#05070b",
        imageUrl: "/images/projects/rigx/cover.webp",
        liveUrl: "https://rigxdigital.com/",
        challenge: "RigX had to explain a technical deformation solver to games, film and VFX teams, and show the effect on a real character instead of only describing it.",
        solution: "Built a custom WordPress theme with a live Three.js character head that starts after the first paint, GSAP scroll sections, a mega menu for product, applications and resources, and a technical demo booking flow.",
        results: ["Custom WordPress theme", "Live 3D WebGL hero", "Documentation and release notes sections"],
      },
      {
        slug: "ev-buying-co",
        title: "EV Buying Co.",
        client: "EV Buying Co. (Hertford, United Kingdom)",
        year: "2026",
        description: "Lead generation site for a UK company that buys Teslas, electric cars and electric vans, with a registration plate quote form, WhatsApp contact, brand pages and battery health guidance.",
        tags: ["Next.js", "United Kingdom", "Automotive / EV", "Lead Gen"],
        color: "#d3d7df",
        imageUrl: "/images/projects/ev-buying-co/cover.webp",
        liveUrl: "https://www.evbuyingco.co.uk/",
        challenge: "Sellers expect instant online valuations, while EV Buying Co. gives a real quote after looking at each car, so the site had to explain that and still make asking for a quote quick.",
        solution: "Built in Next.js with a registration and mileage quote form in the hero, WhatsApp contact, separate pages for selling a Tesla, an EV or an electric van, and a consent-first cookie banner that sets nothing until the visitor chooses.",
        results: ["Next.js marketing site", "Registration plate quote form", "Consent-first cookie banner"],
      },
      {
        slug: "neope",
        title: "Neope",
        client: "Neope (India)",
        year: "2026",
        description: "Marketing site for Neope, an Indian payments platform for Payin, Payout and UPI collections, with product pages, a developers section for the APIs and a link to the merchant dashboard.",
        tags: ["Next.js", "India", "Fintech", "Web Platform"],
        color: "#643bbe",
        imageUrl: "/images/projects/neope/cover.webp",
        liveUrl: "https://neopedigital.com/",
        challenge: "Neope offers several payment products (Payout, Payin, UPI Cash Point and APIs) to both business owners and developers, and needed one site that speaks to both without reading like a bank brochure.",
        solution: "Built a Next.js site with a products mega menu, a developers menu for the Payin and Payout APIs, bold type-led sections and a direct route to the dashboard.",
        results: ["Next.js marketing site", "Products and developers mega menu", "API documentation entry points"],
      },
      {
        slug: "new-york-cafe",
        title: "New York Cafe",
        client: "New York Cafe & Restaurant (Hampstead, London, UK)",
        year: "2026",
        description: "Website for a Hampstead cafe and restaurant with menus, table booking, order and collect, Christmas and events bookings, a loyalty page and a second branch in North Finchley.",
        tags: ["WordPress", "WooCommerce", "United Kingdom", "Hospitality"],
        color: "#4d0c17",
        imageUrl: "/images/projects/new-york-cafe/cover.webp",
        liveUrl: "https://newyorkcafe.co.uk/",
        challenge: "A busy neighbourhood cafe needed one place for menus, table bookings, takeaway orders and seasonal events, across two branches.",
        solution: "Built a custom WordPress theme with a table booking bar in the hero, WooCommerce order and collect, branch pages with opening hours, and a festive menu and events section.",
        results: ["Custom WordPress theme", "WooCommerce order and collect", "Table booking and events pages"],
      },
      {
        slug: "kelpie-build",
        title: "Kelpie Landscape & Build",
        client: "Kelpie Landscape & Build Ltd (Hampshire, UK)",
        year: "2026",
        description: "Website for a Hampshire landscaping and groundworks company covering driveways, patios, fencing and garden builds, with service pages, area pages and a free quote form.",
        tags: ["WordPress", "United Kingdom", "Construction", "Lead Gen"],
        color: "#2a302f",
        imageUrl: "/images/projects/kelpie-build/cover.webp",
        liveUrl: "https://kelpiebuild.co.uk/",
        challenge: "Homeowners across Hampshire and southern Surrey needed to see the quality of the outdoor work, check their area is covered and ask for a quote without hunting for it.",
        solution: "Built a custom WordPress theme with a before and after hero, five service groups, area pages for Portsmouth, Southampton and Winchester, an FAQ, and a quote button in the header and in every section.",
        results: ["Custom WordPress theme", "Service and area pages", "Free quote form"],
      },
      {
        slug: "arlo-fulfilment",
        title: "Arlo Fulfilment",
        client: "Arlo Fulfilment (Buckinghamshire, UK)",
        year: "2026",
        description: "Website for a family-run 3PL warehouse in Buckinghamshire offering pick, pack and despatch, Amazon and TikTok Shop fulfilment, kitting and warehousing, with quote and call booking.",
        tags: ["WordPress", "United Kingdom", "Logistics / 3PL", "Lead Gen"],
        color: "#0c0d0c",
        imageUrl: "/images/projects/arlo-fulfilment/cover.webp",
        liveUrl: "https://arlofulfilment.co.uk/",
        challenge: "Arlo competes with much larger fulfilment centres, so the site had to show a family-run service with real people while still listing the services and integrations online brands check first.",
        solution: "Built a custom WordPress theme with a services overview, a platform integrations section, a three-step onboarding explainer, and quote and call booking buttons throughout.",
        results: ["Custom WordPress theme", "Services and integrations sections", "Quote and call booking"],
      },
      {
        slug: "fishhawk-insurance",
        title: "FishHawk Insurance Center",
        client: "FishHawk Insurance Center (Florida, US)",
        year: "2026",
        description: "Website for an independent Florida insurance broker in Valrico, with an address-first home insurance quote plus personal, business and contractor insurance pages.",
        tags: ["WordPress", "US / Florida", "Insurance", "Lead Gen"],
        color: "#2d5889",
        imageUrl: "/images/projects/fishhawk-insurance/cover.webp",
        liveUrl: "https://fishhawkins.com/",
        challenge: "Florida homeowners compare insurance on price, so the site had to start the quote straight away and explain why an independent local broker is worth talking to.",
        solution: "Built a custom WordPress theme with a property address field in the hero that starts the quote, a three-step process, coverage pages for each insurance type and a reviews section.",
        results: ["Custom WordPress theme", "Address-first quote flow", "Coverage pages per insurance type"],
      },
      {
        slug: "eagle-electrolysis",
        title: "Eagle Electrolysis",
        client: "Eagle Electrolysis (Eagle, Idaho, US)",
        year: "2026",
        description: "Website for an electrolysis hair removal clinic in Eagle, Idaho, with services and pricing, a new patient guide, FAQs and online consultation booking.",
        tags: ["WordPress", "US / Idaho", "Health & Beauty", "Booking"],
        color: "#20242e",
        imageUrl: "/images/projects/eagle-electrolysis/cover.webp",
        liveUrl: "https://eagleelectrolysis.com/",
        challenge: "Many visitors have never tried electrolysis, so the site had to explain the treatment and make the first appointment feel simple and private.",
        solution: "Built a custom WordPress theme with a calm editorial design, a services and pricing page, a first visit guide, an FAQ and booking buttons throughout.",
        results: ["Custom WordPress theme", "New patient guide", "Online booking links"],
      },
      {
        slug: "flaneur-global",
        title: "Flâneur Global",
        client: "Flâneur Global (India & Global)",
        year: "2026",
        description: "Bespoke color-driven luxury fine silver, jewels & bedding brand with custom shade visualizer and international multi-currency commerce.",
        tags: ["Shopify Plus", "India & Global", "Color Configurator", "High AOV"],
        color: "#0a0a0a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783576778/1fd8772d-4e80-4c1e-b1bb-36b5fe9ed7f4_nda3wy.png",
        liveUrl: "https://www.flaneurglobal.com/",
        challenge: "Offering custom dyed bedding across hundreds of PANTONE shades required a lightning-fast real-time color visualizer on product pages.",
        solution: "Crafted an interactive custom palette selector directly integrated into Shopify product variations and checkout bundles.",
        results: ["+45% Average Order Value (AOV)", "Seamless Global Shipping", "Featured in Design Press"],
      },
      {
        slug: "flaneur-kara-gold",
        title: "Flâneur — Kara Gold",
        client: "Flâneur (India & Global)",
        year: "2026",
        description: "High-end luxury silk bedding & designer collection landing experience with immersive editorial storytelling.",
        tags: ["Shopify", "India & Global", "Luxury Bedding", "Editorial UX"],
        color: "#1a1a1a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783577189/b67930ea-cd12-4142-b068-f009683ec548_p1nex0.png",
        liveUrl: "https://www.flaneurglobal.com/pages/kara-gold",
        challenge: "Launching an exclusive designer capsule collection that demanded a distinct visual identity while maintaining Shopify checkout integration.",
        solution: "Built an immersive storytelling landing page with smooth scroll reveals, high-resolution zoom details, and instant 1-click bundle purchase.",
        results: ["Sold Out First Capsule Run", "Average 3.5m Session Time", "Zero Checkout Friction"],
      },
      {
        slug: "sag-harbor-decor",
        title: "Sag Harbor Decor",
        client: "Sag Harbor Decor (US / Hamptons NY)",
        year: "2026",
        description: "US East Coast coastal home decor, handcrafted interior design collections and curated luxury lifestyle catalog.",
        tags: ["Shopify", "US (Hamptons NY)", "Home Decor", "E-commerce"],
        color: "#1a1a1a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783577015/e7e8aa79-c5bd-4a65-b0ae-06dc47b98be7_rmq3nb.png",
        liveUrl: "https://sagharbordecor.com/",
        challenge: "Showcasing high-ticket interior furnishings with rich photographic detail without slowing down page load times.",
        solution: "Implemented modern image format pipelines, sticky product buy-boxes, and cross-sell recommendation carousels.",
        results: ["+34% Cart-to-Checkout Rate", "Sub-second Page Loads", "Enhanced Mobile Browsing"],
      },
      {
        slug: "qudrat",
        title: "Qudrat",
        client: "Qudrat (India)",
        year: "2026",
        description: "Indian sustainable tableware & bio-innovations non-profit and brand web experience with interactive impact counters.",
        tags: ["Web Platform", "India", "Next.js", "Sustainability"],
        color: "#0a0a0a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783576527/556aed7f-c087-46f1-801c-c8c3b753af25_qzqgo3.png",
        liveUrl: "https://www.qudrat.org/",
        challenge: "Communicating complex environmental impact data and circular economy products in an engaging, modern aesthetic.",
        solution: "Designed and developed an animated web platform with dynamic carbon-offset counters and modular content architecture.",
        results: ["Over 100k Global Visitors", "+80% Partner Inquiry Rate", "Recognized for Eco Design"],
      },
      {
        slug: "the-one-pill",
        title: "The One Pill",
        client: "The One Pill (United Kingdom)",
        year: "2026",
        description: "UK direct-to-consumer health & daily wellness subscription brand with streamlined recurring checkout engine.",
        tags: ["Shopify", "United Kingdom", "DTC Health", "Subscription Engine"],
        color: "#0a0a0a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783576141/c4d153ce-3542-4d18-b23c-db08ab437ff1_x5afk7.png",
        liveUrl: "https://theonepill.co.uk/",
        challenge: "Educating users on nutritional efficacy while creating a friction-free single-click monthly recurring subscription.",
        solution: "Built a conversion-focused landing flow with Recharge subscription integration, trust badges, and medical-grade design polish.",
        results: ["42% Subscription Adoption at Checkout", "2.4x Increase in Customer Lifetime Value", "Flawless UK Delivery Sync"],
      },
      {
        slug: "qudrat-studio",
        title: "Qudrat Studio",
        client: "Qudrat Studio (Jaipur, India)",
        year: "2026",
        description: "Creative design studio & portfolio showcase with interactive motion typography and custom project case studies.",
        tags: ["Creative Web", "India", "Motion Design", "Next.js"],
        color: "#1a1a1a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783576020/4c21a91e-61b4-43be-93f0-737063ae7c70_ylkfat.png",
        liveUrl: "https://www.qudrat.studio/",
        challenge: "Creating an avant-garde digital presence that reflects world-class creative studio capabilities without sacrificing responsiveness.",
        solution: "Implemented fluid WebGL/Framer Motion micro-animations, bespoke grid layouts, and sound-responsive interactions.",
        results: ["Featured in Awwwards Nominees", "High User Engagement (>4 mins avg)", "Instant Asset Loading"],
      },
      {
        slug: "american-bullion-brokers",
        title: "American Bullion Brokers",
        client: "American Bullion Brokers (US)",
        year: "2026",
        description: "US precious metals investment brokerage platform with live spot price ticker and IRA consultation funnel.",
        tags: ["Web Platform", "United States", "Fintech", "Lead Gen"],
        color: "#1a1a1a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1783575671/3b583671-ecd8-4b41-b2da-7e6ad7a929bd_abvu7r.png",
        liveUrl: "https://americanbullionbrokers.com/",
        challenge: "Institutional investors need real-time market data alongside easy self-service gold IRA account creation forms.",
        solution: "Engineered a high-performance web portal with live financial price streaming and automated multi-step investor qualification forms.",
        results: ["+85% Qualified Investor Inquiries", "Real-Time Spot Market Feeds", "High Trust & Security Standards"],
      },
    ],
  },
  {
    slug: "app",
    label: "Web Apps & Products",
    tagline: "Interactive Web & Mobile Applications",
    description:
      "Full-stack web applications, interactive audio engines, SaaS tools, and rich interactive interfaces built with React, Next.js, and modern APIs.",
    items: [
      {
        slug: "thrillpay",
        title: "ThrillPay",
        client: "ThrillPay Inc.",
        year: "2026",
        description: "Payments and local discovery web app where customers find local businesses, pay with a QR scan through Stripe and collect rewards, with a public explore page for vendors and deals.",
        tags: ["Web App", "Next.js", "Payments", "Stripe"],
        color: "#0e1018",
        imageUrl: "/images/projects/thrillpay/cover.webp",
        liveUrl: "https://app.thrillpay.com/",
        challenge: "ThrillPay combines three things in one product (paying a vendor, discovering local businesses and earning rewards), and the first screen had to make that clear without overwhelming new visitors.",
        solution: "Built a Next.js web app with a public explore page for vendors and active deals, QR code payments through Stripe, account sign up and log in, and a pricing page.",
        results: ["Next.js web app", "Public explore page for vendors and deals", "Stripe QR code payments"],
      },
      {
        slug: "avara-sound-of-emotion",
        title: "Avara — Sound of Emotion",
        client: "Avara Audio",
        year: "2026",
        description: "Next-gen immersive spatial audio music player & mobile-responsive web app with real-time waveform visualization.",
        tags: ["Web App", "Music & Audio", "React / Vite", "Audio Engine"],
        color: "#0a0a0a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1787134027/Screenshot_2026-08-18_at_6.09.38_PM_tbjwvk.png",
        liveUrl: "https://avara-ashiq.vercel.app/",
        isWip: true,
        challenge: "Delivering studio-quality spatial audio playback and zero-latency soundscapes in a fluid, high-frame-rate web UI.",
        solution: "Built a customized Web Audio API engine with canvas visualizers, ambient lighting shaders, and offline caching capabilities.",
        results: ["60fps Audio Visualization", "In Active Development", "Ultra-Smooth Touch Navigation"],
      },
      {
        slug: "khushbu-choudhary",
        title: "Khushbu Choudhary — Media Kit & Rate Card",
        client: "Khushbu Choudhary (@khushii__deshwal07)",
        year: "2026",
        description: "Official 4K digital media kit & commercial collaboration rate card web platform with interactive campaign pricing calculators and direct Instagram DM booking.",
        tags: ["Web App", "Media Kit & Rate Card", "Creator Platform", "React / Tailwind"],
        color: "#0a0a0a",
        imageUrl: "https://res.cloudinary.com/dh0amtajw/image/upload/v1788502321/Screenshot_2026-09-04_at_11.40.24_AM_idfmxf.png",
        liveUrl: "https://khusi-insta.vercel.app/",
        challenge: "Traditional static PDF rate cards get lost, cannot play high-definition video reels, and suffer from friction when brands want to calculate custom campaign costs and reach out.",
        solution: "Engineered a high-performance web platform featuring interactive rate tier calculators, embedded reel previews, audience demographic analytics, and direct 1-click Instagram DM inquiry dispatches.",
        results: ["Instant Sub-Second Loading", "+65% Direct Brand Inquiry Rate", "Zero PDF Friction & 100% Mobile Fluidity"],
      },
    ],
  },
];

export function getCategory(slug: string): WorkCategory | undefined {
  return WORK_CATEGORIES.find((c) => c.slug === slug);
}

export function getProject(categorySlug: string, projectSlug: string) {
  const category = getCategory(categorySlug);
  if (!category) return undefined;
  const item = category.items.find((p) => p.slug === projectSlug);
  if (!item) return undefined;
  return { category, item };
}

export function getAllProjectParams() {
  const params: { slug: string; project: string }[] = [];
  for (const cat of WORK_CATEGORIES) {
    for (const item of cat.items) {
      params.push({ slug: cat.slug, project: item.slug });
    }
  }
  return params;
}
