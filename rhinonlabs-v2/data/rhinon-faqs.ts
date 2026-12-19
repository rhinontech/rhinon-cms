export interface FaqItem {
  id: string;
  question: string;
  lead: string;
  details: string[];
}

export interface FaqCategory {
  id: string;
  title: string;
  items: FaqItem[];
}

export const RHINON_BRIEF = [
  { label: "Who we are", value: "AI automation & product engineering studio (Rhinon Tech Pvt. Ltd.)" },
  { label: "What we ship", value: "AI agents, mobile apps, web platforms & internal tools" },
  { label: "Markets", value: "Startups & growing teams in the US, UK, UAE & India" },
  { label: "Delivery model", value: "2–4 week fixed sprints & dedicated engineering pods" },
  { label: "Ownership & NDA", value: "Mutual NDA upfront · 100% code & IP ownership" },
  { label: "Response SLA", value: "Senior architect replies within 12 hours" },
];

export const RHINON_FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "about-rhinon-labs",
    title: "About Rhinon Labs",
    items: [
      {
        id: "what-is-rhinon-labs",
        question: "What is Rhinon Labs?",
        lead: "Rhinon Labs is an AI automation and custom software studio founded in June 2024, operated by Rhinon Tech Private Limited.",
        details: [
          "We design, build, and run autonomous AI agents, mobile apps, web platforms, and internal tools for startups and growing businesses across the US, UK, UAE, and India.",
        ],
      },
      {
        id: "who-is-it-for",
        question: "Who do you typically work with?",
        lead: "We partner with founders, product leaders, and operations teams who need production software shipped in weeks rather than quarters.",
        details: [
          "Whether you are launching an MVP from scratch or replacing spreadsheets and manual approvals with a custom platform, you work directly with senior engineers from day one.",
        ],
      },
    ],
  },
  {
    id: "ai-and-engineering",
    title: "Engineering and AI capabilities",
    items: [
      {
        id: "rag-and-agents",
        question: "How do you build reliable AI agents and RAG workflows?",
        lead: "We combine private RAG pipelines, tool-calling agents, and human-in-the-loop approval gates so every critical write is reviewed before it executes.",
        details: [
          "Agents connect directly to your CRM, ERP, and documents with full activity logging, audit trails, and deployment inside your own cloud account—zero vendor lock-in.",
        ],
      },
      {
        id: "security-and-compliance",
        question: "How do you handle security, privacy, and compliance?",
        lead: "Security is built in from the first release: encryption at rest and in transit, role-based access, audit logs, and data residency controls.",
        details: [
          "When a project involves GDPR, DPDP, HIPAA, or PCI DSS requirements, we agree the compliance scope in writing before development begins.",
        ],
      },
    ],
  },
  {
    id: "delivery-and-process",
    title: "Delivery, team and process",
    items: [
      {
        id: "sprint-cadence",
        question: "How does your delivery process work?",
        lead: "We start with a 30-minute call with a senior engineer, followed by a written scope, fixed price, and target launch date.",
        details: [
          "Builds run in 2–4 week fixed sprints with weekly staging demos, direct repository access, and CI/CD from week one so you judge progress by working software.",
        ],
      },
      {
        id: "scope-changes",
        question: "What happens if requirements change mid-project?",
        lead: "Any scope addition is documented with its exact effort, cost, and timeline impact before we write a single line of code.",
        details: [
          "Small refinements inside an active sprint are handled smoothly, while larger new features are slotted into the next sprint so your launch date stays predictable.",
        ],
      },
    ],
  },
  {
    id: "engagement-and-legal",
    title: "Engagement, pricing and legal",
    items: [
      {
        id: "nda-and-ip",
        question: "Do you sign an NDA and give 100% IP ownership?",
        lead: "Yes—we sign a mutual NDA before reviewing any proprietary details, and you own 100% of the code, repositories, cloud accounts, and IP.",
        details: [
          "Everything is built inside your own repositories and cloud tenancy with clean documentation for seamless handoff or ongoing support.",
        ],
      },
      {
        id: "pricing-models",
        question: "How are projects priced?",
        lead: "Every project starts with a clear, fixed-price estimate agreed before development begins—no surprise invoices or open-ended retainers.",
        details: [
          "Choose fixed-scope development for a defined release, or dedicated developers starting from $23/hr when you want extra senior capacity inside your team.",
        ],
      },
    ],
  },
];
