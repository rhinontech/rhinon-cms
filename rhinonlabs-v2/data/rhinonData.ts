// Photorealistic scenes generated with Gemini 3 Pro Image (public/images/photos): one per slot,
// people using the product in context, graded to the Rhinon Labs navy/blue palette.
export const PHOTOS = {
  b_ai: '/images/photos/b_ai.jpg',
  b_mobile: '/images/photos/b_mobile.jpg',
  b_mvp: '/images/photos/b_mvp.jpg',
  b_web: '/images/photos/b_web.jpg',
  cta: '/images/photos/cta.jpg',
  l_rhinonflow: '/images/photos/l_rhinonflow.jpg',
  l_rhinonguard: '/images/photos/l_rhinonguard.jpg',
  l_rhinonmed: '/images/photos/l_rhinonmed.jpg',
  l_rhinonos: '/images/photos/l_rhinonos.jpg',
  l_rhinonseal: '/images/photos/l_rhinonseal.jpg',
  s_bpa: '/images/photos/s_bpa.jpg',
  s_docs: '/images/photos/s_docs.jpg',
  s_healthcare: '/images/photos/s_healthcare.jpg',
  s_priorauth: '/images/photos/s_priorauth.jpg',
  s_regulatory: '/images/photos/s_regulatory.jpg',
  s_scribe: '/images/photos/s_scribe.jpg',
  s_voice: '/images/photos/s_voice.jpg',
  s_workflow: '/images/photos/s_workflow.jpg',
  sc_aegisehr: '/images/photos/sc_aegisehr.jpg',
  sc_credflow: '/images/photos/sc_credflow.jpg',
  sc_fleetpulse: '/images/photos/sc_fleetpulse.jpg',
  sc_rhinonguard: '/images/photos/sc_rhinonguard.jpg',
  sc_rhinonos: '/images/photos/sc_rhinonos.jpg',
  sc_talynk: '/images/photos/sc_talynk.jpg',
  security: '/images/photos/security.jpg',
};

// Brand assets shared with the live rhinonlabs.com site (same files as rhinonlabs/public).
export const STITCH_IMAGES = {
  /** White rhino + RHINON LABS wordmark — for dark backgrounds. */
    logoLight: '/images/photos/Logo_Rhinon_Labs_Light.png',
  /** Blue logo for light backgrounds: a display-size copy of 'Rhinon Labs Blue Logo.png' (1.3 MB). */
  logoDark: '/images/photos/rhinon-labs-blue-logo.webp',
  /** Square blue rhino mark on black. */
  brandMark: '/images/photos/RhinonLabs_Transparent.png',
};

export const IMPACT_TICKER = [
  { name: 'Apexis Pro', tag: 'CONSTRUCTION', stat: '3 months', delta: 'Web and mobile build' },
  { name: 'FurrCircle', tag: 'PET TECH', stat: 'Web + iOS + Android', delta: 'Our own product' },
  { name: 'SR Fitout', tag: 'FIT-OUT', stat: 'Site + portal', delta: 'Intake and admin' },
  { name: 'MVPs', tag: 'TIMELINE', stat: '4 to 10 weeks', delta: 'Typical focused build' },
  { name: 'Ownership', tag: 'IP', stat: '100%', delta: 'Your code and cloud' },
  { name: 'Developers', tag: 'PRICING', stat: '$23/hr', delta: 'Starting rate' },
];

export interface ShowcaseItem {
  id: string;
  pillLabel: string;
  tag: string;
  title: string;
  desc: string;
  s1: string;
  l1: string;
  s2: string;
  l2: string;
  accentColor: string;
  image: string;
  highlights: string[];
  /** Set for live products only; concepts have no page yet. */
  caseStudyHref?: string;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'apexis',
    caseStudyHref: '/case-studies/apexispro',
    pillLabel: 'Apexis Pro',
    tag: 'CONSTRUCTION SAAS',
    title: 'Apexis Pro',
    desc: 'A mobile-first SaaS that gives construction teams one controlled place for drawings, snags, RFIs and signed-off handover, on web and native mobile.',
    s1: '3 months',
    l1: 'Build timeline',
    s2: 'Web + mobile',
    l2: 'Platforms shipped',
    accentColor: '#002C70',
    image: 'https://rhinontech-assets.s3.ap-south-1.amazonaws.com/content/d4247460-5f13-4b3e-9829-7cf8113e51b8.png',
    highlights: ['Drawings and snags', 'RFIs in one place', 'Signed-off handover'],
  },
  {
    id: 'furrcircle',
    caseStudyHref: '/case-studies/furrcircle-the-all-in-one-app-for-pet-parents',
    pillLabel: 'FurrCircle',
    tag: 'OUR OWN PRODUCT',
    title: 'FurrCircle',
    desc: 'Our own app for pet parents: a pet-first social network, a digital health passport and a local pet community, shipped on web, iOS and Android.',
    s1: '3',
    l1: 'Platforms: web, iOS, Android',
    s2: 'In-house',
    l2: 'Built and run by us',
    accentColor: '#5B7BFF',
    image: 'https://rhinontech-assets.s3.ap-south-1.amazonaws.com/content/c4e6b20e-146e-444c-8e1f-22fe35adbb7d.png',
    highlights: ['Pet-first social feed', 'Digital health passport', 'Local pet community'],
  },
  {
    id: 'srfitout',
    caseStudyHref: '/case-studies/srfitout',
    pillLabel: 'SR Fitout',
    tag: 'FIT-OUT STUDIO',
    title: 'SR Fitout',
    desc: 'A digital front door for a Bengaluru interior and civil construction studio: a fast marketing site, an online project-intake portal and an admin dashboard for every enquiry.',
    s1: 'Site + portal',
    l1: 'Marketing and intake',
    s2: 'Admin',
    l2: 'Dashboard for enquiries',
    accentColor: '#002C70',
    image: 'https://rhinontech-assets.s3.ap-south-1.amazonaws.com/content/3d9c4828-0385-4d44-a077-f5175fab3630.png',
    highlights: ['Online project intake', 'Enquiry dashboard', 'Fast marketing site'],
  },
  {
    id: 'careloop',
    pillLabel: 'CareLoop (concept)',
    tag: 'CONCEPT · HEALTHTECH',
    title: 'CareLoop',
    desc: 'A product concept, not a shipped project: a telemedicine app with booking, video visits and follow-ups, designed around FHIR R4 records.',
    s1: 'Concept',
    l1: 'Designed, not shipped',
    s2: 'FHIR R4',
    l2: 'Record standard',
    accentColor: '#5B7BFF',
    image: '/images/concepts/healthcare-1.webp',
    highlights: ['Video visits', 'Booking and reminders', 'Clinician sign-off'],
  },
  {
    id: 'relay',
    pillLabel: 'Relay (concept)',
    tag: 'CONCEPT · AI',
    title: 'Relay',
    desc: 'A product concept, not a shipped project: an AI email assistant that drafts replies from your own records and waits for a person to approve them.',
    s1: 'Concept',
    l1: 'Designed, not shipped',
    s2: 'Approval',
    l2: 'Before anything is sent',
    accentColor: '#002C70',
    image: '/images/concepts/solutions-1.webp',
    highlights: ['Drafts from your data', 'Person approves', 'Every action logged'],
  },
];

export const METRICS_STRIP = [
  { brand: 'FurrCircle', value: '3', label: 'Platforms shipped' },
  { brand: 'Apexis Pro', value: '3 months', label: 'Web and mobile build' },
  { brand: 'MVPs', value: '4 to 10 weeks', label: 'Typical focused build' },
  { brand: 'Developers', value: '$23/hr', label: 'Starting rate' },
];

export const VALUE_STRIP = [
  {
    iconName: 'bolt' as const,
    iconBg: 'bg-[#002C70]/10 text-[#002C70]',
    title: 'Weekly staging demos',
    desc: 'You see working software every week, with CI/CD in place from week one.',
  },
  {
    iconName: 'key' as const,
    iconBg: 'bg-[#5B7BFF]/15 text-[#002C70]',
    title: '100% IP ownership',
    desc: 'Your code, repositories, cloud accounts and IP stay yours. NDA signed before we look at anything.',
  },
  {
    iconName: 'users' as const,
    iconBg: 'bg-[#2DD4BF]/10 text-[#0D9488]',
    title: 'Fixed scope, clear milestones',
    desc: 'A 2 or 4-week discovery workshop ends with scope, architecture and a fixed estimate. The fee is credited to the build.',
  },
];

export interface BentoServiceCard {
  id: string;
  href: string;
  iconName: 'bot' | 'smartphone' | 'globe' | 'rocket';
  title: string;
  desc: string;
  formOption: string;
  image: string;
  ctaLabel: string;
  imageBg: string;
  imageFit: string;
}

export const BENTO_SERVICES: BentoServiceCard[] = [
  {
    id: 'ai-agents',
    href: '/services/ai-agents',
    iconName: 'bot',
    title: 'Custom AI, RAG & Agents',
    desc: 'Production LLM apps, enterprise RAG, and autonomous workflow agents running inside your CRM, ERP, and documents—with human approval on every write.',
    formOption: 'AI or AI agents',
    image: PHOTOS.b_ai,
    ctaLabel: 'Explore AI Engineering',
    imageBg: 'bg-[#F2F5FC]',
    imageFit: 'object-cover',
  },
  {
    id: 'mobile-apps',
    href: '/services/mobile-app-development',
    iconName: 'smartphone',
    title: 'Mobile App Engineering',
    desc: 'Native iOS, Android, and Flutter applications built from the first screen to store release, including Bluetooth device sync where you need it.',
    formOption: 'Mobile app',
    image: PHOTOS.b_mobile,
    ctaLabel: 'Explore Mobile Apps',
    imageBg: 'bg-[#F2F5FC]',
    imageFit: 'object-cover',
  },
  {
    id: 'web-platforms',
    href: '/solutions/saas-app-development',
    iconName: 'globe',
    title: 'Web Apps & SaaS Platforms',
    desc: 'Customer portals, multi-tenant B2B SaaS platforms, and mission-critical internal operations built to grow with your customers.',
    formOption: 'Web app or platform',
    image: PHOTOS.b_web,
    ctaLabel: 'Explore Web Platforms',
    imageBg: 'bg-[#F2F5FC]',
    imageFit: 'object-cover',
  },
  {
    id: 'mvp-pods',
    href: '/services/mvp-development',
    iconName: 'rocket',
    title: 'Fixed-Price MVPs & Senior Pods',
    desc: 'A 2 or 4-week discovery workshop, a working MVP in 4 to 10 weeks, or dedicated developers from $23 per hour, all under NDA.',
    formOption: 'New product or MVP',
    image: PHOTOS.b_mvp,
    ctaLabel: 'Launch With A Pod',
    imageBg: 'bg-white',
    imageFit: 'object-cover',
  },
];

export const WHY_PILLARS = [
  {
    iconName: 'bolt' as const,
    iconColor: 'text-[#002C70]',
    title: 'Working software every week',
    desc: 'Weekly demos on staging and CI/CD from week one, so you judge progress by what runs.',
  },
  {
    iconName: 'shield' as const,
    iconColor: 'text-[#5B7BFF]',
    title: 'Safeguards built in',
    desc: 'Encryption, role-based access and audit logs from the first release. Compliance scope is agreed in writing.',
  },
  {
    iconName: 'key' as const,
    iconColor: 'text-[#002C70]',
    title: '100% IP ownership',
    desc: 'Your code, your repositories, your cloud accounts. NDA signed before we look at anything.',
  },
  {
    iconName: 'users' as const,
    iconColor: 'text-[#5B7BFF]',
    title: 'Price agreed before we build',
    desc: 'A short discovery workshop ends in a fixed estimate. Or hire dedicated developers from $23 per hour.',
  },
];

export interface ServiceItem {
  href: string;
  iconName: 'brain' | 'bot' | 'smartphone' | 'globe' | 'rocket' | 'userPlus';
  iconColor: string;
  title: string;
  desc: string;
  formOption: string;
}

export const SERVICES: ServiceItem[] = [
  {
    iconName: 'brain',
    iconColor: 'text-[#5B7BFF]',
    href: '/artificial-intelligence-development',
    title: 'AI development',
    desc: 'LLM apps, enterprise RAG, computer vision and custom ML pipelines trained on your data and deployed inside your private cloud.',
    formOption: 'AI or AI agents',
  },
  {
    iconName: 'bot',
    iconColor: 'text-[#002C70]',
    href: '/services/ai-agents',
    title: 'AI agents and automation',
    desc: 'Autonomous agents that read, decide and act inside your CRM, ERP and documents, with a human approving every production write.',
    formOption: 'AI or AI agents',
  },
  {
    iconName: 'smartphone',
    iconColor: 'text-[#5B7BFF]',
    href: '/services/mobile-app-development',
    title: 'Mobile app development',
    desc: 'iOS, Android and Flutter applications built for speed, offline use, analytics and a clean store launch.',
    formOption: 'Mobile app',
  },
  {
    iconName: 'globe',
    iconColor: 'text-[#002C70]',
    href: '/services/web-application-development',
    title: 'Web apps and platforms',
    desc: 'Customer portals, B2B SaaS architectures and real-time operational consoles built to grow cleanly from beta to a busy product.',
    formOption: 'Web app or platform',
  },
  {
    iconName: 'rocket',
    iconColor: 'text-[#5B7BFF]',
    href: '/services/mvp-development',
    title: 'MVP development',
    desc: 'A 2 or 4-week discovery workshop, then a production-ready MVP in 4 to 10 weeks. The workshop fee is credited to the build.',
    formOption: 'New product or MVP',
  },
  {
    iconName: 'userPlus',
    iconColor: 'text-[#002C70]',
    href: '/hire-developers',
    title: 'Hire dedicated developers',
    desc: 'Dedicated developers from $23 per hour, with US and UK hours overlap, no minimum term and a free replacement guarantee.',
    formOption: 'Extend my team with developers',
  },
];

/** Services without a card of their own above, linked in the row under the grid. */
export const MORE_SERVICES = [
  { href: '/services/custom-software-development', label: 'Custom software development' },
  { href: '/ai-consulting-services', label: 'AI consulting services' },
  { href: '/services/ai-integration', label: 'AI integration services' },
  { href: '/ai-chatbot-development', label: 'AI chatbot development' },
  { href: '/services/workflow-automation', label: 'Workflow automation services' },
];

export interface AutomationSolutionItem {
  id: string;
  iconName:
    | 'gitBranch'
    | 'workflow'
    | 'fileText'
    | 'audioLines'
    | 'stethoscope'
    | 'clipboardCheck'
    | 'scale'
    | 'heartPulse';
  color: string;
  label: string;
  tagline: string;
  trigger: string;
  agentAction: string;
  humanGate: string;
  outcomeStat: string;
  outcomeLabel: string;
  image: string;
}

export const AUTOMATION_SOLUTIONS: AutomationSolutionItem[] = [
  {
    id: 'bpa',
    iconName: 'gitBranch',
    color: 'text-[#002C70]',
    label: 'Business process automation',
    tagline: 'Replace brittle manual handoffs across finance, rev-ops, and procurement.',
    trigger: 'ERP Invoice / PO Event',
    agentAction: 'Cross-checks ledger, vendor terms & tax rules automatically',
    humanGate: 'Controller approves exception writes in one click',
    outcomeStat: '1 click',
    outcomeLabel: 'for a controller to approve an exception',
    image: PHOTOS.s_bpa,
  },
  {
    id: 'workflow',
    iconName: 'workflow',
    color: 'text-[#5B7BFF]',
    label: 'AI workflow automation',
    tagline: 'Multi-step agents triggered directly from Slack, CRM, or webhooks.',
    trigger: 'Inbound Lead or Support Ticket',
    agentAction: 'Enriches account context, drafts tailored plan & routes owner',
    humanGate: 'Account lead reviews & dispatches outbound write',
    outcomeStat: 'Logged',
    outcomeLabel: 'every step the agent takes',
    image: PHOTOS.s_workflow,
  },
  {
    id: 'idp',
    iconName: 'fileText',
    color: 'text-[#002C70]',
    label: 'Intelligent document processing',
    tagline: 'Extract, validate, and structure PDFs, contracts, bills of lading, and claims.',
    trigger: 'Unstructured PDF / Scan Upload',
    agentAction: 'Parses line items, flags clause anomalies & maps to schema',
    humanGate: 'Analyst verifies flagged fields before ERP commit',
    outcomeStat: 'Flagged',
    outcomeLabel: 'unsure fields go to a person',
    image: PHOTOS.s_docs,
  },
  {
    id: 'voice',
    iconName: 'audioLines',
    color: 'text-[#5B7BFF]',
    label: 'AI voice agent',
    tagline: 'Voice agents that answer calls for intake, triage and booking.',
    trigger: 'Inbound / Outbound Call Stream',
    agentAction: 'Qualifies caller intent, books calendar slots & syncs CRM live',
    humanGate: 'Warm handoff with transcript summary for edge cases',
    outcomeStat: 'Handoff',
    outcomeLabel: 'to a person, with the call summary',
    image: PHOTOS.s_voice,
  },
  {
    id: 'scribe',
    iconName: 'stethoscope',
    color: 'text-[#002C70]',
    label: 'AI scribe for clinical notes',
    tagline: 'Ambient consultation capture formatted directly into structured EHR SOAP notes.',
    trigger: 'Clinician-Patient Encounter',
    agentAction: 'Generates structured SOAP note, ICD-10 & CPT coding',
    humanGate: 'Attending physician signs off before EHR lock',
    outcomeStat: 'Draft',
    outcomeLabel: 'the physician signs before it saves',
    image: PHOTOS.s_scribe,
  },
  {
    id: 'prior-auth',
    iconName: 'clipboardCheck',
    color: 'text-[#5B7BFF]',
    label: 'Prior authorization automation',
    tagline: 'Assemble clinical evidence packets and check them against payer policy rules.',
    trigger: 'Order / Procedure Referral',
    agentAction: 'Matches medical necessity criteria & compiles payer packet',
    humanGate: 'Care coordinator signs & submits authorization',
    outcomeStat: 'Packet',
    outcomeLabel: 'assembled for a coordinator to submit',
    image: PHOTOS.s_priorauth,
  },
  {
    id: 'regulatory',
    iconName: 'scale',
    color: 'text-[#002C70]',
    label: 'AI regulatory documents',
    tagline: 'Draft and trace compliance filings, with every statement linked to its source.',
    trigger: 'Policy Update or Filing Cycle',
    agentAction: 'Maps your controls to the framework your compliance team names',
    humanGate: 'Compliance officer reviews and signs off the draft',
    outcomeStat: 'Cited',
    outcomeLabel: 'every statement links to its source',
    image: PHOTOS.s_regulatory,
  },
  {
    id: 'healthcare',
    iconName: 'heartPulse',
    color: 'text-[#5B7BFF]',
    label: 'Healthcare AI solutions',
    tagline: 'Clinical triage, FHIR R4 data exchange and patient follow-ups.',
    trigger: 'HL7 / FHIR R4 Clinical Event',
    agentAction: 'Synthesizes longitudinal history & flags care gaps',
    humanGate: 'Licensed care team approves intervention plan',
    outcomeStat: 'FHIR R4',
    outcomeLabel: 'the record standard we build on',
    image: PHOTOS.s_healthcare,
  },
];

export const VELOCITY_STEPS = [
  {
    step: 'STEP 01',
    title: 'Discovery workshop',
    desc: 'Two or four weeks that end with scope, architecture and a fixed estimate. The fee is credited to the build.',
  },
  {
    step: 'STEP 02',
    title: 'Fixed scope and milestones',
    desc: 'You know what ships, when, and what it costs before the build starts.',
  },
  {
    step: 'STEP 03',
    title: 'Weekly demos on staging',
    desc: 'CI/CD from week one. Every week you click through working software, not a status report.',
  },
  {
    step: 'STEP 04',
    title: 'Launch and support',
    desc: 'We launch, then stay on for support and maintenance. The code and cloud accounts are yours throughout.',
  },
];

export interface CaseStudy {
  cat: string;
  name: string;
  desc: string;
  m1: string;
  m2: string;
  tags: string;
  problem: string;
  built: string;
  sector: 'Construction' | 'Consumer';
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    cat: 'Construction · Live',
    name: 'Apexis Pro',
    desc: 'One controlled place for drawings, snags, RFIs and signed-off handover.',
    m1: '3 months to build',
    m2: 'Web + native mobile',
    tags: 'SAAS • WEB • MOBILE',
    sector: 'Construction',
    problem:
      'Construction teams needed one controlled place for drawings, snags, RFIs and handover sign-off, on site and in the office.',
    built:
      'A mobile-first SaaS on web and native mobile covering drawings, snag lists, RFIs and signed-off handover.',
  },
  {
    cat: 'Fit-out studio · Live',
    name: 'SR Fitout',
    desc: 'A turnkey digital front door for a Bengaluru interior and civil construction studio.',
    m1: 'Marketing site',
    m2: 'Intake portal + admin',
    tags: 'WEB • PORTAL • ADMIN',
    sector: 'Construction',
    problem: 'The studio needed a faster way to take project enquiries online and keep track of every one.',
    built:
      'A fast marketing site, an online project-intake portal and an admin dashboard to manage every enquiry.',
  },
  {
    cat: 'Our own product · Live',
    name: 'FurrCircle',
    desc: 'An all-in-one app for pet parents, built and run by Rhinon Labs.',
    m1: 'Web, iOS, Android',
    m2: 'In-house product',
    tags: 'SOCIAL • HEALTH • COMMUNITY',
    sector: 'Consumer',
    problem: 'Pet parents keep social updates, health records and local contacts in different places.',
    built:
      'A pet-first social network, a digital health passport and a local pet community, shipped on web, iOS and Android.',
  },
];

export interface LabProduct {
  id: string;
  label: string;
  badge1: string;
  badge2: string;
  title: string;
  subtitle: string;
  desc: string;
  s1: string;
  l1: string;
  s2: string;
  l2: string;
  s3: string;
  l3: string;
  image: string;
  agentExample: string;
  capabilities: string[];
  /** Live products only: where "Explore" goes. Concepts have no page and take early-access sign-ups. */
  caseStudyHref?: string;
}

export const LABS_PRODUCTS: LabProduct[] = [
  {
    id: 'furrcircle',
    label: 'FurrCircle',
    badge1: 'OUR PRODUCT',
    badge2: 'LIVE',
    title: 'FurrCircle',
    subtitle: 'The all-in-one app for pet parents',
    desc: 'A pet-first social network, a digital health passport and a local pet community in one app, shipped on web, iOS and Android.',
    s1: 'Web',
    l1: 'live at furrcircle.com',
    s2: 'iOS',
    l2: 'iPhone app',
    s3: 'Android',
    l3: 'Android app',
    image: 'https://rhinontech-assets.s3.ap-south-1.amazonaws.com/content/c4e6b20e-146e-444c-8e1f-22fe35adbb7d.png',
    agentExample: 'Health passport: vaccines, vet visits and reminders for every pet',
    capabilities: ['Pet-first social feed', 'Digital health passport', 'Local pet community'],
    caseStudyHref: '/case-studies/furrcircle-the-all-in-one-app-for-pet-parents',
  },
  {
    id: 'rhinonos',
    label: 'RhinonOS Agents',
    badge1: 'AI AGENTS',
    badge2: 'CONCEPT',
    title: 'RhinonOS Agents',
    subtitle: 'Back-office agents that ask before they write',
    desc: 'A concept we are designing: AI teammates that reconcile invoices, route CRM records and draft follow-ups, then stop for a person to approve before anything is posted.',
    s1: 'Approval',
    l1: 'before every important write',
    s2: 'Logged',
    l2: 'every step and source',
    s3: 'Your cloud',
    l3: 'runs in your own account',
    image: PHOTOS.l_rhinonos,
    agentExample: '@FinOps match this month\'s vendor invoices and flag the differences',
    capabilities: ['Multi-step tasks', 'Approval steps', 'Full activity log'],
  },
  {
    id: 'rhinonmed',
    label: 'RhinonMed Scribe',
    badge1: 'HEALTHTECH',
    badge2: 'CONCEPT',
    title: 'RhinonMed Scribe',
    subtitle: 'A clinical note assistant for HealthTech vendors',
    desc: 'A concept we are designing: a scribe that drafts the visit note from a recorded consultation, maps it to FHIR R4 records and waits for the clinician to sign it.',
    s1: 'FHIR R4',
    l1: 'standard record format',
    s2: 'Clinician',
    l2: 'signs every note',
    s3: 'Draft only',
    l3: 'nothing saves without review',
    image: PHOTOS.l_rhinonmed,
    agentExample: '@Scribe draft the visit note and flag missing vitals',
    capabilities: ['Visit note drafts', 'FHIR R4 mapping', 'Clinician sign-off'],
  },
  {
    id: 'rhinonflow',
    label: 'RhinonFlow Docs',
    badge1: 'DOCUMENTS',
    badge2: 'CONCEPT',
    title: 'RhinonFlow Docs',
    subtitle: 'Reads the paperwork so your team does not have to',
    desc: 'A concept we are designing: it reads invoices, forms and authorization packets, pulls out the fields and sends anything it is unsure about to a person.',
    s1: 'Fields',
    l1: 'pulled from PDFs and scans',
    s2: 'Review',
    l2: 'queue for unsure values',
    s3: 'Export',
    l3: 'to your ERP or EHR',
    image: PHOTOS.l_rhinonflow,
    agentExample: '@Docs extract the line items from these 40 invoices',
    capabilities: ['Field extraction', 'Review queue', 'Export to your systems'],
  },
  {
    id: 'rhinonguard',
    label: 'RhinonGuard',
    badge1: 'AI GOVERNANCE',
    badge2: 'CONCEPT',
    title: 'RhinonGuard',
    subtitle: 'One list of every AI tool your company runs',
    desc: 'A concept we are designing: a register of every AI model and agent in use, who owns it, what data it touches and what it is allowed to do.',
    s1: 'One list',
    l1: 'of every model and agent',
    s2: 'Owners',
    l2: 'named for each one',
    s3: 'Rules',
    l3: 'for what each may touch',
    image: PHOTOS.l_rhinonguard,
    agentExample: '@Guard which agents can read customer records?',
    capabilities: ['AI register', 'Named owners', 'Access rules'],
  },
];

export interface IndustryItem {
  id: string;
  href: string;
  label: string;
  title: string;
  desc: string;
  cs: string;
  m1: string;
  l1: string;
  m2: string;
  l2: string;
  /** Only for industries with a published case study. */
  linkedCase?: { name: string; href: string };
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction',
    href: '/industries/construction-software-development',
    label: 'Construction',
    title: 'Construction and fit-out',
    desc: 'Field apps, drawing and snag tracking, RFIs and client portals for builders, fit-out studios and architects.',
    cs: 'Case highlight: Apexis Pro, one controlled place for drawings, snags, RFIs and signed-off handover',
    m1: '3 months',
    l1: 'Apexis Pro, web and mobile',
    m2: 'Site + portal',
    l2: 'SR Fitout intake and admin',
    linkedCase: { name: 'Apexis Pro', href: '/case-studies/apexispro' },
  },
  {
    id: 'healthcare',
    href: '/healthcare',
    label: 'HealthTech SaaS',
    title: 'HealthTech SaaS',
    desc: 'Software for HealthTech vendors: EHR integrations, patient apps and clinical AI built on FHIR R4 and HL7 v2, with the compliance scope agreed in writing for each project.',
    cs: 'How we build: FHIR R4 resources, HL7 v2 feeds and public sandboxes such as HAPI FHIR before any live data',
    m1: 'FHIR R4',
    l1: 'record standard we build on',
    m2: 'HL7 v2',
    l2: 'hospital messages we parse',
  },
  {
    id: 'saas',
    href: '/solutions/saas-app-development',
    label: 'B2B SaaS',
    title: 'B2B SaaS',
    desc: 'Multi-tenant products, admin panels, billing and the AI features your customers now ask for.',
    cs: 'How we build: weekly demos on staging and CI/CD from week one',
    m1: 'Weekly',
    l1: 'demos on staging',
    m2: 'Week 1',
    l2: 'CI/CD in place',
  },
  {
    id: 'consumer',
    href: '/industries/social-media-app-development',
    label: 'Consumer apps',
    title: 'Consumer apps',
    desc: 'Social, community and health-tracking apps on web, iOS and Android.',
    cs: 'Case highlight: FurrCircle, our own all-in-one app for pet parents',
    m1: '3',
    l1: 'platforms: web, iOS, Android',
    m2: 'In-house',
    l2: 'built and run by us',
    linkedCase: { name: 'FurrCircle', href: '/case-studies/furrcircle-the-all-in-one-app-for-pet-parents' },
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  links: Array<{ label: string; action: 'story' | 'case' | 'linkedin'; target?: string }>;
  fullStory: string;
  outcome: string;
}

// Real, client-approved quotes only. The home page hides this section while it is empty.
export const TESTIMONIALS: TestimonialItem[] = [];

export const SECURITY_PILLARS = [
  {
    num: '01',
    title: 'Safeguards we build in',
    detail:
      'Encryption at rest and in transit, role-based access, audit logs and data residency choices, set up from the first release.',
  },
  {
    num: '02',
    title: 'Compliance scope in writing',
    detail:
      'Whether your product must meet GDPR, DPDP, HIPAA or PCI DSS, we agree the scope in writing for each project and build the controls it needs.',
  },
  {
    num: '03',
    title: 'A person in the loop for AI',
    detail:
      'Agents act, then pause at approval steps where a person confirms important writes. Everything is logged and outputs are monitored after launch.',
  },
  {
    num: '04',
    title: 'You own everything',
    detail:
      'Code, repositories, cloud accounts and IP belong to you. NDA signed before we look at anything.',
  },
];

export const PRESS_COVERAGE = [
  { outlet: 'NDA first', headline: 'Signed before we look at your idea or code' },
  { outlet: 'Client-owned code', headline: 'Repositories, cloud accounts and IP stay yours' },
  { outlet: 'Weekly staging demos', headline: 'Working software every week, not slides' },
  { outlet: 'CI/CD from week one', headline: 'Every change tested and deployed the same way' },
  { outlet: 'Approval steps on AI', headline: 'A person confirms important writes' },
  { outlet: 'Post-launch support', headline: 'Maintenance and fixes after go-live' },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'Do we own the source code, prompts and models?',
    a: 'Yes. The code, repositories, cloud accounts, prompts and any trained models belong to you. We sign an NDA before we look at anything.',
  },
  {
    q: 'How quickly can we get started?',
    a: 'Most projects start with a 2 or 4-week discovery workshop that ends with scope, architecture and a fixed estimate. The fee is credited to the build. Focused MVPs typically ship in 4 to 10 weeks.',
  },
  {
    q: 'Can the AI systems run inside our own cloud?',
    a: 'Yes. We usually build on AWS and can deploy into your own cloud account, so sensitive records stay inside your security perimeter.',
  },
  {
    q: 'How does human approval work for AI agents?',
    a: 'Agents read, extract and draft on their own, then stop at an approval step. A person on your team confirms important writes, such as posting to your ledger or CRM, and every action is logged.',
  },
  {
    q: 'What about HIPAA, GDPR or PCI DSS?',
    a: 'We build the safeguards your product needs, such as encryption at rest and in transit, role-based access and audit logs. The compliance scope for each project is agreed in writing with your team.',
  },
  {
    q: 'Should we choose a fixed-scope build or dedicated developers?',
    a: 'Choose a fixed-scope build when you know what the first release must do and want clear milestones. Choose dedicated developers, from $23 per hour with no minimum term, when you need extra hands inside your own team.',
  },
];

