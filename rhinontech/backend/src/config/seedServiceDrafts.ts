import { ServicePage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import type { ServiceCategory } from "../models/ServicePage";

const DRAFT_ITEMS: { category: ServiceCategory; slug: string; nav: string }[] = [
  // Services
  { category: "services", slug: "product-development", nav: "Product Development" },
  { category: "services", slug: "ai-automation", nav: "AI and Automation" },
  { category: "services", slug: "automation-integration", nav: "Automation and Integration" },
  { category: "services", slug: "internal-systems", nav: "Internal Systems" },
  { category: "services", slug: "web-mobile", nav: "Web and Mobile" },
  { category: "services", slug: "mvp-development", nav: "MVP Development" },
  { category: "services", slug: "ai-agents", nav: "AI Agents" },
  { category: "services", slug: "workflow-automation", nav: "Workflow Automation" },
  { category: "services", slug: "internal-dashboards", nav: "Internal Dashboards" },
  { category: "services", slug: "mobile-app-development", nav: "Mobile App Development" },
  { category: "services", slug: "web-development", nav: "Web Development" },
  { category: "services", slug: "ui-ux-design", nav: "UI/UX Design" },
  { category: "services", slug: "website-design-and-development", nav: "Website Design and Development" },
  { category: "services", slug: "web-application-development", nav: "Web Application Development" },
  { category: "services", slug: "android-application-development", nav: "Android Application Development" },
  { category: "services", slug: "iphone-application-development", nav: "iPhone Application Development" },
  { category: "services", slug: "flutter-application-development", nav: "Flutter Application Development" },
  { category: "services", slug: "cloud-application-development", nav: "Cloud Application Development" },
  { category: "services", slug: "shopify-app-development", nav: "Shopify App Development" },
  { category: "services", slug: "app-maintenance", nav: "App Maintenance" },
  { category: "services", slug: "business-process-automation", nav: "Business Process Automation" },
  { category: "services", slug: "discovery-workshop", nav: "Discovery Workshop" },
  { category: "services", slug: "ecommerce-customer-service-automation", nav: "Ecommerce Customer Service Automation" },
  { category: "services", slug: "qa-services", nav: "QA Services" },
  { category: "services", slug: "native-application-development", nav: "Native Application Development" },
  { category: "services", slug: "devops-consulting-services", nav: "DevOps Consulting Services" },
  { category: "services", slug: "blockchain-development-company", nav: "Blockchain Development Company" },
  { category: "services", slug: "ar-vr-app-development", nav: "AR/VR App Development" },
  { category: "services", slug: "ott-app-development", nav: "OTT App Development" },
  { category: "services", slug: "iot-development-services", nav: "IoT Development Services" },
  { category: "services", slug: "custom-software-development", nav: "Custom Software Development" },
  { category: "services", slug: "product-discovery-prototyping", nav: "Product Discovery and Prototyping" },
  { category: "services", slug: "ai-integration", nav: "AI Integration Services" },
  { category: "services", slug: "generative-ai-development", nav: "Generative AI Development" },
  { category: "services", slug: "ai-chatbot-development", nav: "AI Chatbot Development" },
  { category: "services", slug: "ai-consulting-services", nav: "AI Consulting Services" },
  { category: "services", slug: "machine-learning-development", nav: "Machine Learning Development" },
  { category: "services", slug: "computer-vision-software-development", nav: "Computer Vision Software Development" },
  { category: "services", slug: "api-integration", nav: "API and Systems Integration" },
  { category: "services", slug: "internal-tools-development", nav: "Internal Tools Development" },
  { category: "services", slug: "client-portal-development", nav: "Client Portal Development" },
  { category: "services", slug: "admin-panel-development", nav: "Admin Panel Development" },





];

function buildServicePayload(item: { category: ServiceCategory; slug: string; nav: string }) {
  const name = item.nav;
  return {
    category: item.category,
    slug: item.slug,
    nav: name,
    status: "published" as const,
    seo: {
      metaTitle: `${name} | Rhinon Labs`,
      metaDesc: `End-to-end ${name.toLowerCase()} services by Rhinon Labs. Fixed-scope delivery, senior engineers, and 100% IP ownership.`,
      ogImage: "/og-image.jpg",
    },
    hero: {
      title: name,
      intro: `We design, engineer, and scale custom ${name.toLowerCase()} solutions that automate core operations and ship to production in weeks.`,
      ctaLabel: "Book a Free Discovery Call",
      image: "",
      ndaNote: "NDA signed before we look at anything.",
      badges: [
        { value: "4.9", label: "on Clutch" },
        { value: "50+", label: "Platforms Shipped" },
      ],
      pillars: [
        { title: "Fixed-Scope Delivery", text: "Clear milestones, fixed pricing, and weekly production demos." },
        { title: "Full IP Ownership", text: "Every line of code, repo, and cloud pipeline belongs 100% to you." },
        { title: "AI-Ready Architecture", text: "Built with modern APIs, clean data models, and native LLM hooks." },
      ],
    },
    metrics: [
      { project: "Talynk", value: "18M+", label: "Users served", logo: "" },
      { project: "CredFlow", value: "99.98%", label: "Uptime SLA", logo: "" },
      { project: "SR Fitout", value: "3x", label: "Faster delivery", logo: "" },
    ],
    answers: [
      { title: "What you get", text: `A production-ready ${name.toLowerCase()} system with auth, admin controls, and CI/CD.` },
      { title: "Timeline", text: "Focused MVPs ship in 4–8 weeks; enterprise platforms in 8–14 weeks." },
      { title: "Tech stack", text: "Next.js, React, TypeScript, Node.js, Python, PostgreSQL, and AWS." },
      { title: "Team", text: "Dedicated senior engineers, product designer, and QA." },
      { title: "Security", text: "OWASP best practices, encrypted data, and HIPAA/GDPR-ready patterns." },
      { title: "Support", text: "Post-launch monitoring, bug-fix SLA, and continuous feature sprints." },
    ],
    overview: {
      title: `Custom ${name.toLowerCase()} built for real-world scale.`,
      paragraphs: [
        `Off-the-shelf tools break down when your workflows are unique. Our ${name.toLowerCase()} practice builds systems tailored to your exact business logic.`,
        `From architecture to deployment, every build is engineered for speed, maintainability, and zero vendor lock-in.`,
      ],
    },
    workflow: {
      title: "How a typical build flows",
      steps: [
        { title: "Scope & Architecture", text: "We map user flows, database schema, and APIs in 48 hours." },
        { title: "Design & Prototype", text: "Interactive Figma screens signed off before writing code." },
        { title: "Sprint Delivery", text: "Weekly staging builds you can click and test." },
      ],
      banner: { text: `Ready to scope your ${name.toLowerCase()} project?`, cta: "Schedule 30-Min Call" },
    },
    offerings: {
      title: `What we deliver in ${name}`,
      items: [
        { title: "Custom Architecture", text: `Scalable ${name.toLowerCase()} systems designed around your workflows.` },
        { title: "API & Integrations", text: "Reliable REST/GraphQL backends and third-party CRM/ERP sync." },
        { title: "AI & Automation", text: "Copilots, RAG search, and automated workflows built natively." },
        { title: "Admin & Analytics", text: "Unified ops consoles with role-based access and live KPIs." },
        { title: "Security & Compliance", text: "Encryption, audit logs, and enterprise-grade access controls." },
        { title: "Ongoing Scale", text: "Performance tuning, monitoring, and continuous sprint delivery." },
      ],
    },
    edge: {
      title: "Why teams choose Rhinon Labs",
      items: [
        { title: "Senior Engineers Only", text: "No junior handoffs — you work directly with experienced builders." },
        { title: "4-Day First PR", text: "Code starts shipping in week one, not month two." },
        { title: "Zero Lock-In", text: "Clean TypeScript/Python repos deployed in your own cloud account." },
      ],
    },
    pilot: {
      title: "Start with a 2-Week Discovery Pilot",
      columns: [
        {
          heading: "What You Get",
          items: ["System Architecture & DB Schema", "Interactive Figma Prototype", "Fixed-Scope Cost & Timeline"],
        },
        {
          heading: "Zero-Risk Guarantee",
          items: ["100% Pilot Fee Credited to Full Build", "NDA Signed Before Kickoff", "Keep All Design & Docs"],
        },
      ],
      cta: "Start a 2-Week Pilot",
    },
    process: [
      { title: "Discovery", text: "Align on goals, users, and scope.", deliverable: "Architecture & Fixed Quote" },
      { title: "UI/UX Design", text: "Wireframes and high-fidelity Figma.", deliverable: "Interactive Prototype" },
      { title: "Engineering", text: "Frontend, backend, and integrations.", deliverable: "Weekly Staging Builds" },
      { title: "QA & Security", text: "Automated tests and load checks.", deliverable: "QA Sign-Off Report" },
      { title: "Launch", text: "Production deploy and monitoring.", deliverable: "Live System + Runbook" },
    ],
    tech: [
      { name: "Next.js", icon: "" },
      { name: "React", icon: "" },
      { name: "TypeScript", icon: "" },
      { name: "Node.js", icon: "" },
      { name: "PostgreSQL", icon: "" },
      { name: "AWS", icon: "" },
    ],
    industries: ["SaaS & Startups", "Healthcare", "Fintech", "Logistics", "Ecommerce"],
    pricing: {
      title: "Transparent investment",
      range: "$12,000 – $45,000",
      intro: "Fixed-scope pricing based on complexity, integrations, and timeline.",
      factors: [
        { title: "Core MVP", text: "4–6 weeks for auth, core workflows, and admin panel." },
        { title: "Integrations", text: "Payment gateways, CRMs, ERPs, or custom AI agents." },
      ],
    },
    models: [
      { title: "Fixed-Scope Build", text: "Best for defined MVPs with a clear launch date.", bestFor: "Startups & MVPs", featured: true },
      { title: "Dedicated Pod", text: "Ongoing velocity pod for scaling products.", bestFor: "Growing Teams" },
    ],
    faqs: [
      { q: "Do we own 100% of the source code?", a: "Yes, from day one under mutual NDA, all code and cloud assets belong to you." },
      { q: "How fast can we start?", a: "Within 48 hours of your discovery call." },
    ],
    relatedSlugs: ["mvp-development", "ai-agents", "web-application-development"].filter((s) => s !== item.slug),
  };
}

// sampleProof: the SR Fitout project + testimonial below are placeholder copy
// (the quote is not in the real case study) — keep them off prod until verified.
export async function seedServiceDrafts(limit = Infinity, sampleProof = true) {
  for (const item of DRAFT_ITEMS.slice(0, limit)) {
    const payload = buildServicePayload(item);
    const existing = await ServicePage.findOne({
      where: { category: item.category, slug: item.slug },
    });
    if (existing) {
      await existing.update(payload);
    } else {
      await ServicePage.create(payload);
    }
  }

  const settings = await ServiceSettings.findOne();
  if (!settings) {
    await ServiceSettings.create({
      founder: {
        name: "Prabhat Patra",
        role: "Founder @ Rhinon Labs",
        photo: "/images/photos/founder.jfif",
        linkedin: "https://www.linkedin.com/in/prabhatpatra/",
        bio: "Founder & Product Builder at Rhinon Labs and Rhinon Tech.",
      },
      trustBadges: ["HIPAA Ready", "GDPR Compliant", "NDA First", "100% IP Ownership"],
      defaultHow: [
        { title: "Discovery & Scope", text: "We map your workflows, architecture, and fixed timeline in 48 hours." },
        { title: "Design & Prototype", text: "Interactive Figma flows and system architecture signed off before coding." },
        { title: "Sprint Delivery", text: "Weekly production demos with CI/CD, automated tests, and clean code." },
        { title: "Launch & Scale", text: "Zero-downtime deployment, monitoring, and dedicated post-launch support." },
      ],
      defaultAfterLaunch: {
        watch: ["99.9% uptime SLA monitoring", "Real-time error & latency alerts", "Security & dependency patching"],
        ship: ["Bi-weekly feature iterations", "Performance & query optimization", "New AI workflow integrations"],
      },
      offices: [
        { city: "Bengaluru", address: "HSR Layout, Sector 2, Bengaluru, India", phone: "+91 82492 91789", email: "hello@rhinonlabs.com" },
        { city: "Dover", address: "8 The Green, Dover, DE 19901, USA", phone: "+1 (415) 890-4210", email: "hello@rhinonlabs.com" },
      ],
      contact: {
        email: "hello@rhinonlabs.com",
        phone: "+91 82492 91789",
        whatsapp: "918249291789",
      },
    });
  }

  if (!sampleProof) return;

  const projCount = await ServiceProject.count();
  if (projCount === 0) {
    await ServiceProject.create({
      title: "SR Fitout Portal",
      category: "Web Application",
      description: "Client intake portal and admin dashboard for an interior design studio.",
      url: "/case-studies/srfitout",
      live: true,
      stats: [
        { value: "3x", label: "Faster intake" },
        { value: "100%", label: "Digital workflow" },
      ],
      tags: ["Next.js", "PostgreSQL", "Admin Portal"],
      services: ["web-application-development", "mvp-development"],
    });
  }

  const testCount = await ServiceTestimonial.count();
  if (testCount === 0) {
    await ServiceTestimonial.create({
      name: "Rohan Mehta",
      role: "Co-Founder, SR Fitout",
      quote: "Rhinon Labs delivered our entire client intake portal and admin dashboard in 5 weeks without a single missed deadline.",
      projectUrl: "/case-studies/srfitout",
      services: ["web-application-development"],
    });
  }
}
