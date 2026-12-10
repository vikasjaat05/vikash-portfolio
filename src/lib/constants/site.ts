/** Contact details and social profiles, used by the v2 chrome (navbar, footer, chat) and pages. */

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
