export type JobOpening = {
  title: string;
  department: string;
  type: string;
  location: string;
};

// Vikash is an independent developer — these are freelance collaboration areas, not employee positions.
export const OPENINGS: JobOpening[] = [
  { title: "Shopify / Frontend Developer", department: "Web Development", type: "Freelance, project-based", location: "Remote" },
  { title: "UI / Brand Designer", department: "Design", type: "Freelance, project-based", location: "Remote" },
  { title: "Digital Marketer", department: "Marketing", type: "Freelance, project-based", location: "Remote" },
];

export const VALUES = [
  {
    title: "Craft over shortcuts",
    desc: "I'd rather ship something a week later that I'm proud of than rush something forgettable.",
  },
  {
    title: "Direct communication",
    desc: "You talk to me directly — no account managers or middle layers between us and the client.",
  },
  {
    title: "Clear scope",
    desc: "Every collaboration starts with a written brief, a fixed scope and agreed timelines.",
  },
  {
    title: "Keep learning",
    desc: "I'm early in my career and always improving — I enjoy working with people I can learn from.",
  },
];

export const PERKS = [
  "Project-based freelance work",
  "Fully remote, async-friendly",
  "Written scope before work starts",
  "Direct client context, no middle layers",
];
