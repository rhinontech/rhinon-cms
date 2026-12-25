// Single source of truth for company facts. Structured data (JSON-LD), llms.txt
// and llms-full.txt all read from here so search engines and AI models are told
// one consistent story — keep it in sync with what the site visibly says.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com").replace(/\/$/, "");

export const COMPANY = {
  name: "Rhinon Labs",
  legalName: "Rhinon Tech Private Limited",
  cin: "U62090OD2025PTC050800",
  foundingDate: "2024-06",
  url: SITE_URL,
  /** The blue logo: search engines show it on white, where the light one would disappear. */
  logo: `${SITE_URL}/images/photos/rhinon-labs-blue-logo.webp`,
  tagline: "AI automation agency for startups and SMBs.",
  /** One-sentence description used for meta, JSON-LD and the llms.txt summary */
  description:
    "AI automation agency for startups and SMBs. We build custom AI agents, workflow automations, and internal tools in fixed-scope 2–4-week sprints so teams scale operations without adding headcount.",
  address: {
    streetAddress:
      "Plot No. 1696, Hanuman Nagar, 1st Lane, Medical Bank Colony, Near Bhabinipur Road",
    locality: "Brahmapur",
    region: "Odisha",
    postalCode: "760004",
    country: "IN",
    countryName: "India",
  },
  founder: {
    name: "Prabhat Patra",
    jobTitle: "Founder & Product Builder",
    linkedin: "https://www.linkedin.com/in/rhinon/",
    /** Same file as founder.jfif, which the host serves as a download rather than an image. */
    image: `${SITE_URL}/images/photos/founder.jpg`,
  },
  // Same number the site shows in the hero, contact page and floating button
  phone: "+91 8249 291 789",
  phoneE164: "+918249291789",
  email: "prabhat@rhinontech.com",
  whatsapp: "https://wa.me/918249291789",
  // Same profiles the footer links to
  sameAs: [
    "https://www.linkedin.com/company/rhinonlabs",
    "https://x.com/RhinonLabs",
    "https://www.instagram.com/rhinonlabs/",
  ],
  areaServed: "Worldwide",
  languages: ["English"],
  /** Facts stated elsewhere on the site — repeated verbatim for AI answers */
  facts: [
    "Most projects are scoped and delivered within 2–4 weeks, with a fixed scope and timeline agreed before work starts.",
    "Clients don't need to be technical — Rhinon Labs handles design, development, deployment and hosting end-to-end.",
    "Clients own their code, designs and infrastructure.",
    "Systems are built around a client's existing tools rather than replacing them.",
    "Optional monthly or quarterly support retainers are available after launch.",
    "Trusted by startups and SMBs across India and worldwide.",
  ],
} as const;

/** Stable JSON-LD node ids, so every page's schema links to the same entities */
export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
} as const;
