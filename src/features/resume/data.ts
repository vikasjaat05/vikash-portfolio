import { ROUTES } from "@/lib/constants/routes";
import { CONTACT } from "@/lib/constants/site";

/**
 * Resume content: the PDF viewer, the ATS digital CV and the experience / education section
 * that /about, /about/[slug] and /resume share. Copy is the existing copy, moved out of the old
 * components unchanged apart from long dashes replaced by plain hyphens or commas (site rule).
 */

export const RESUME_FILES = {
  /** Original PDF in /public. Keep this path: it is linked from outside the site. */
  pdf: "/Vikash_Chaudhry_Resume.pdf",
  pdfName: "Vikash_Chaudhry_Resume.pdf",
  /** High-res preview of the same sheet. */
  image: "/Vikash_Chaudhry_Resume.png",
  imageName: "Vikash_Chaudhry_Resume.png",
  imageWidth: 1414,
  imageHeight: 2000,
} as const;

export const RESUME_HERO = {
  title: "Vikash Chaudhry Resume.",
  lead: "Shopify Developer & Frontend Developer specializing in custom Liquid themes, e-commerce storefronts, multi-channel marketplace management, and conversion-focused architectures.",
  breadcrumb: "Resume",
} as const;

export const RESUME_VIEWER = {
  title: "Vikash Chaudhry, Official Resume",
  badge: "Updated",
  meta: ["80.9 KB", "A4 Vector Sheet", "Verified 2026"],
  modes: { document: "Document Sheet", ats: "ATS Digital CV" },
  modesLabel: "Resume view",
  copy: "Copy ATS Text",
  copied: "Copied!",
  copyTitle: "Copy formatted resume text",
  print: "Print",
  printTitle: "Print resume or save as PDF",
  viewPdf: "View PDF",
  viewPdfTitle: "Open original PDF in browser",
  download: "Download PDF",
  downloadTitle: "Download original PDF resume",
  imageAlt: "Vikash Chaudhry Resume",
  trouble: "Having trouble viewing? Use the direct PDF link or download the file.",
  openRaw: "Open Raw PDF",
  downloadPng: "Download PNG (2000px)",
} as const;

export const RESUME_NAV = {
  back: { label: "Back to About Me", href: ROUTES.about },
  contact: { label: "Get in Touch", href: ROUTES.contact },
} as const;

export interface Experience {
  role: string;
  company: string;
  duration: string;
  type: string;
  location: string;
  points: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    role: "Frontend & E-commerce Developer",
    company: "Flaneur Global Silver & Gold (Fine Jewellery Brand), Jaipur",
    duration: "Jun 2025 - Present",
    type: "Current Role",
    location: "Jaipur, Rajasthan",
    points: [
      "Built and maintain the brand's fine jewellery e-commerce website on Shopify, keeping site performance and user experience consistent.",
      "Manage multi-channel product listings and catalogues across Amazon, Flipkart, eBay and Etsy.",
      "Improved website layout and functionality with the team to lift conversions and simplify the customer journey.",
      "Create product visuals and social media graphics in Canva for the website and marketing channels.",
    ],
  },
  {
    role: "Shopify Developer (Part-time)",
    company: "Digital Heroes",
    duration: "Mar 2026 - Aug 2026",
    type: "Part-Time",
    location: "Client Projects",
    points: [
      "Developed and customised Shopify e-commerce websites for multiple clients based on their business requirements.",
      "Customised themes, responsive layouts, product pages, collections, navigation and store functionality.",
      "Wrote Shopify Liquid, HTML, CSS and JavaScript to build custom features and UI improvements.",
      "Improved user experience through responsive design, smoother navigation and conversion-focused layouts.",
      "Managed product listings, collections, pricing, images and other store content.",
      "Diagnosed and resolved theme, layout and functionality issues across client stores.",
      "Worked with clients and team members to gather requirements and deliver website updates on deadline.",
    ],
  },
  {
    role: "Web Developer",
    company: "Qudrat Studio, Jaipur",
    duration: "Jan 2025 - Jun 2025",
    type: "Studio Web Platform",
    location: "Jaipur, Rajasthan",
    points: [
      "Designed and launched the studio's informational website on WordPress to establish its professional web presence.",
      "Planned and executed Social Media Optimisation (SMO) strategies to improve the studio's online visibility and engagement.",
    ],
  },
];

export const TECHNICAL_SKILLS = [
  { category: "E-commerce Platforms", skills: "Shopify (Liquid, theme customisation, store setup), WordPress" },
  { category: "Frontend", skills: "HTML5, CSS3, JavaScript (basic), Responsive Web Design, UI/UX Implementation" },
  {
    category: "Store Management",
    skills: "Product pages, collections, navigation, pricing, store content, theme troubleshooting",
  },
  { category: "Marketplaces", skills: "Amazon, Flipkart, eBay, Etsy (product listing and catalogue management)" },
  { category: "Optimisation", skills: "Website performance, conversion-focused layouts, e-commerce website optimisation" },
  {
    category: "Marketing & Design",
    skills: "Social Media Optimisation (SMO), social media content, Canva creatives, promotional banners",
  },
] as const;

export const EDUCATION = [
  {
    degree: "Bachelor of Arts (B.A.)",
    institution: "Raj Rishi Bhartrihari Matsya University, Alwar",
    year: "2021 - 2024",
    status: "Completed",
  },
  {
    degree: "Senior Secondary (Class XII)",
    institution: "Harikishan Sr. Sec. School, Alwar (RBSE, Ajmer)",
    year: "2021",
    status: "Completed",
  },
  {
    degree: "Secondary (Class X)",
    institution: "Harikishan Sr. Sec. School, Alwar (RBSE, Ajmer)",
    year: "2019",
    status: "Completed",
  },
] as const;

export const ADDITIONAL_INFO = {
  title: "Additional Information",
  rows: [
    { label: "Languages", value: "English, Hindi" },
    {
      label: "Core Strengths",
      value: "Adaptability, time management, attention to detail, problem solving, team collaboration",
    },
    { label: "Location", value: "Alwar, Rajasthan, India" },
  ],
} as const;

/** Headings of the shared experience section (eyebrow labels of the old section dropped, rule 1). */
export const EXPERIENCE_SECTION = {
  experienceTitle: "Work Experience.",
  educationTitle: "Education.",
  skillsTitle: "Technical Skills.",
  pdfCard: {
    title: "Looking for the PDF?",
    text: "Download or inspect the official high-resolution resume sheet (Vikash_Chaudhry_Resume.pdf) with verified contact and employment history.",
    cta: "View & Download Resume",
    href: ROUTES.resume,
  },
} as const;

/** ATS digital CV (second tab of the viewer). */
export const ATS = {
  name: "Vikash Chaudhry",
  headline: "Shopify Developer | Frontend Developer | E-commerce",
  phone: { label: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
  email: { label: CONTACT.email, href: `mailto:${CONTACT.email}` },
  location: "Alwar, Rajasthan, India",
  headings: {
    summary: "Professional Summary",
    skills: "Technical Skills",
    experience: "Professional Experience",
    education: "Education",
    additional: "Additional Information",
  },
  summary:
    "Frontend and Shopify Developer with 1.5+ years of hands-on experience building, customising and maintaining e-commerce websites. Skilled in Shopify Liquid, HTML, CSS and JavaScript, with working experience in WordPress, responsive design and conversion-focused store layouts. Manages multi-channel product catalogues across Amazon, Flipkart, eBay and Etsy, and creates marketing visuals in Canva. Seeking to contribute to a product or e-commerce team in a structured, fast-paced organisation.",
  /** The ATS sheet lists the company line without the location suffix used on the cards. */
  additional: [
    { label: "Languages", value: "English, Hindi" },
    {
      label: "Strengths",
      value: "Adaptability, time management, attention to detail, problem solving, team collaboration",
    },
  ],
} as const;

/** Plain-text resume for "Copy ATS Text" (built from the same data, so it never drifts). */
export const PLAIN_TEXT_RESUME = [
  ATS.name.toUpperCase(),
  ATS.headline,
  `${ATS.phone.label} | ${ATS.email.label} | ${ATS.location}`,
  "",
  "PROFESSIONAL SUMMARY",
  ATS.summary,
  "",
  "TECHNICAL SKILLS",
  ...TECHNICAL_SKILLS.map((s) => `${s.category}: ${s.skills}`),
  "",
  "PROFESSIONAL EXPERIENCE",
  ...EXPERIENCES.flatMap((e, i) => [
    ...(i > 0 ? [""] : []),
    `${e.role} | ${e.duration}`,
    e.company,
    ...e.points.map((p) => `- ${p}`),
  ]),
  "",
  "EDUCATION",
  ...EDUCATION.map((e) => `${e.degree}, ${e.institution} (${e.year})`),
  "",
  "ADDITIONAL INFORMATION",
  ...ATS.additional.map((a) => `${a.label}: ${a.value}`),
].join("\n");
