export interface DeveloperRoleItem {
  id: string;
  name: string;
  badgeLabel: string;
  summary: string;
  skills: string[];
  href: string;
}

export interface HiringCategory {
  eyebrow: string;
  title: string;
  description: string;
  links: { label: string; href: string }[];
}

export const HIRE_HERO_METRICS = [
  { value: '48 h', label: 'Candidate shortlist' },
  { value: '$20/hr', label: 'Starting rate' },
  { value: '100%', label: 'Code & IP ownership' },
  { value: 'NDA', label: 'Signed before discovery' },
  { value: '12 h', label: 'Senior architect reply' },
];

export const HIRING_CATEGORIES: HiringCategory[] = [
  {
    eyebrow: 'Dedicated Pods',
    title: 'Full product squad embedded with you',
    description:
      'A senior engineer, frontend lead, and AI specialist working inside your Slack, Jira, and GitHub.',
    links: [
      { label: 'How We Work →', href: '/how-we-work' },
      { label: 'Schedule a Call →', href: '/schedule-call' },
    ],
  },
  {
    eyebrow: 'Staff Augmentation',
    title: 'Plug senior talent into an active sprint',
    description:
      'Fill critical frontend, backend, or AI engineering gaps without a 3-month recruiting cycle.',
    links: [
      { label: 'Services →', href: '/services' },
      { label: 'Contact Us →', href: '/contact-us' },
    ],
  },
  {
    eyebrow: 'MVP & Sprint Build',
    title: 'Fixed-scope delivery in 2–4 weeks',
    description:
      'Clear milestones, staging previews every week, and clean repository handoff from day one.',
    links: [
      { label: 'Case Studies →', href: '/case-studies' },
      { label: 'Solutions →', href: '/solutions' },
    ],
  },
  {
    eyebrow: 'AI & Automation',
    title: 'RAG, agents & workflow specialists',
    description:
      'Engineers experienced in OpenAI, Claude, LangGraph, vector databases, and n8n automation.',
    links: [
      { label: 'AI Platforms →', href: '/ai-platforms' },
      { label: 'AI Cost Calculator →', href: '/ai-cost-calculator' },
    ],
  },
  {
    eyebrow: 'Security First',
    title: 'Vetted engineers under strict NDA',
    description:
      'Least-privilege access, code ownership, and compliance-ready engineering practices.',
    links: [
      { label: 'IP Protection →', href: '/ip-protection' },
      { label: 'Security & Compliance →', href: '/security-and-compliance' },
    ],
  },
  {
    eyebrow: 'Time Zone Overlap',
    title: 'Aligned with US, UK, UAE & India',
    description:
      'Daily async updates plus overlapping standup windows so work never stalls overnight.',
    links: [
      { label: 'About Rhinon Labs →', href: '/about' },
      { label: 'Meet the Team →', href: '/company/team' },
    ],
  },
];

export const AI_ML_ROLES: DeveloperRoleItem[] = [
  {
    id: 'ai-engineer',
    name: 'AI & LLM Engineers',
    badgeLabel: 'Production AI',
    summary:
      'Build RAG pipelines, tool-calling agents, eval harnesses, and structured outputs on OpenAI, Claude, or Gemini.',
    skills: ['OpenAI API', 'Claude', 'LangGraph', 'MCP', 'Python'],
    href: '/schedule-call',
  },
  {
    id: 'rag-engineer',
    name: 'RAG & Vector Engineers',
    badgeLabel: 'Knowledge Systems',
    summary:
      'Design chunking, hybrid search, citation guardrails, and permission-aware indexing over enterprise data.',
    skills: ['pgvector', 'Pinecone', 'Qdrant', 'LlamaIndex', 'Postgres'],
    href: '/schedule-call',
  },
  {
    id: 'automation-engineer',
    name: 'Workflow Automation Engineers',
    badgeLabel: 'n8n & API Ops',
    summary:
      'Automate CRM, ERP, billing, and support workflows with resilient retries, webhooks, and human approvals.',
    skills: ['n8n', 'Make.com', 'Zapier', 'Webhooks', 'Node.js'],
    href: '/schedule-call',
  },
];

export const FULLSTACK_ROLES: DeveloperRoleItem[] = [
  {
    id: 'nextjs-dev',
    name: 'Next.js & React Developers',
    badgeLabel: 'Frontend & SEO',
    summary:
      'Ship fast, responsive web apps, dashboards, and marketing sites tuned for Core Web Vitals and SEO.',
    skills: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    href: '/schedule-call',
  },
  {
    id: 'fullstack-dev',
    name: 'Full-Stack Engineers',
    badgeLabel: 'End-to-End',
    summary:
      'Own features from database schema and REST/GraphQL APIs to polished UI and production deployment.',
    skills: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Prisma'],
    href: '/schedule-call',
  },
  {
    id: 'mobile-dev',
    name: 'Mobile App Developers',
    badgeLabel: 'iOS & Android',
    summary:
      'Build cross-platform consumer and B2B apps with offline support, push notifications, and smooth UX.',
    skills: ['React Native', 'Expo', 'Flutter', 'REST APIs', 'App Store'],
    href: '/schedule-call',
  },
];

export const BACKEND_CLOUD_ROLES: DeveloperRoleItem[] = [
  {
    id: 'backend-dev',
    name: 'Node.js & Python Engineers',
    badgeLabel: 'APIs & Services',
    summary:
      'Architect scalable microservices, background queues, third-party integrations, and secure auth flows.',
    skills: ['Node.js', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    href: '/schedule-call',
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & DevOps Engineers',
    badgeLabel: 'AWS, Azure & GCP',
    summary:
      'Set up CI/CD pipelines, VPC networking, observability, secrets management, and cost-optimized deploys.',
    skills: ['AWS', 'Azure', 'GCP', 'Terraform', 'GitHub Actions'],
    href: '/schedule-call',
  },
];
