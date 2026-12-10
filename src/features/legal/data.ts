/**
 * Privacy policy and terms. Text is the existing page text word for word, apart from long
 * dashes replaced by a colon or comma (site-wide rule).
 */

export interface LegalSection {
  /** Anchor id for the table of contents. */
  id: string;
  title: string;
  body: string;
}

export interface LegalDocument {
  /** id of the h1. */
  id: string;
  title: string;
  description: string;
  /** Last breadcrumb item (the old page header had Home > this). */
  breadcrumb: string;
  sections: LegalSection[];
}

export const PRIVACY: LegalDocument = {
  id: "privacy-title",
  title: "Privacy Policy.",
  description: "Straightforward, in plain English, no legal jargon you have to decode.",
  breadcrumb: "Privacy Policy",
  sections: [
    {
      id: "what-we-collect",
      title: "What we collect",
      body: "When you fill out our contact form, we collect the name, email, company, budget range, and project details you choose to share. We don't collect anything else about you unless you give it to us directly.",
    },
    {
      id: "cookies",
      title: "Cookies",
      body: "We use a small number of cookies to remember your preferences (like this cookie notice) and to understand, in aggregate, how visitors use this site. We don't sell your data or share it with advertisers.",
    },
    {
      id: "how-we-use-it",
      title: "How we use it",
      body: "Information you submit through our contact form is used only to respond to your inquiry and, if we start working together, to deliver the project. We keep it only as long as we need to.",
    },
    {
      id: "third-parties",
      title: "Third parties",
      body: "We use a small number of trusted services to run this site: for example, sending emails when you submit our contact form, and hosting the videos and images you see here. These providers only see what's necessary to do their job.",
    },
    {
      id: "your-choices",
      title: "Your choices",
      body: "You can ask me to delete any information you've shared with me at any time by emailing vikkijaat800@gmail.com.",
    },
  ],
};

export const TERMS: LegalDocument = {
  id: "terms-title",
  title: "Terms & Conditions.",
  description: "The plain-English version of how we work together on a project.",
  breadcrumb: "Terms & Conditions",
  sections: [
    {
      id: "about-my-services",
      title: "About my services",
      body: "I work as an independent Web & Shopify Developer. These terms apply whenever you engage my services for client projects.",
    },
    {
      id: "project-scope",
      title: "Project scope",
      body: "Every project starts with an agreed scope: what's included, the timeline, and the price. Work outside that scope (extra pages, new features, additional revision rounds beyond what's agreed) is billed separately and confirmed with you before starting.",
    },
    {
      id: "payment",
      title: "Payment",
      body: "Projects are typically billed with an upfront deposit and a final payment on delivery, or in milestones for larger engagements. Final files, source code, and assets are handed over once payment is complete.",
    },
    {
      id: "ownership",
      title: "Ownership",
      body: "Once a project is paid in full, you own the final deliverables: the website, code, or storefront built for you. I may showcase the finished work in my portfolio unless you request confidentiality.",
    },
    {
      id: "revisions",
      title: "Revisions",
      body: "Each project includes agreed revision rounds. Feedback should be consolidated per round to ensure timely delivery.",
    },
    {
      id: "liability",
      title: "Liability",
      body: "I build and test rigorously before delivery. Any technical bugs introduced by my code will be fixed promptly within a reasonable post-delivery window.",
    },
    {
      id: "questions",
      title: "Questions",
      body: "If anything here is unclear, or you want to talk through terms before starting a project, email me at vikkijaat800@gmail.com.",
    },
  ],
};
