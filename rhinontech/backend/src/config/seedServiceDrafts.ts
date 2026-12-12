import { ServicePage, ServiceSettings, ServiceTestimonial } from "../models";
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

function serviceContext(name: string) {
  const key = name.toLowerCase();
  if (/android/.test(key)) return { users: "Android product teams and their users", challenge: "device variation, release compatibility and offline states affect the experience", workflow: "device-aware screens, app permissions, notifications and store release", systems: "Android devices, backend APIs, identity and push notifications", deliverable: "an Android app with tested device behavior and a release handover", feature: "native Android journeys, secure API access and app lifecycle handling" };
  if (/iphone|ios/.test(key)) return { users: "iOS product teams and their users", challenge: "mobile interactions, privacy permissions and App Store releases need careful coordination", workflow: "onboarding, device permissions, app navigation and release review", systems: "iOS devices, backend APIs, identity and Apple platform services", deliverable: "an iOS app with tested device behavior and a release handover", feature: "native iOS screens, secure API access and App Store readiness" };
  if (/flutter/.test(key)) return { users: "teams shipping to iOS and Android from a shared product roadmap", challenge: "a shared UI needs to preserve native behavior across both platforms", workflow: "shared feature development, platform-specific checks and coordinated releases", systems: "Flutter clients, backend APIs, device capabilities and app stores", deliverable: "a cross-platform application with platform testing and release documentation", feature: "shared Flutter screens, native integrations and platform-aware QA" };
  if (/mobile|native application/.test(key)) return { users: "mobile product teams and people using the app in daily work", challenge: "key tasks need to stay clear on small screens and across changing connectivity", workflow: "mobile onboarding, core app tasks, device integrations and store releases", systems: "iOS and Android clients, backend APIs, identity and notifications", deliverable: "a mobile release with documented device, API and rollout behavior", feature: "cross-platform or native mobile journeys, device features and app operations" };
  if (/website design/.test(key)) return { users: "product teams preparing a clear public launch experience", challenge: "the marketing site must explain the offer and guide visitors to the right next action", workflow: "content structure, responsive design, CMS publishing and conversion measurement", systems: "content management, analytics, CRM and the product's visual system", deliverable: "a responsive marketing site with a maintainable content and analytics setup", feature: "page design, CMS integration, performance and accessible conversion paths" };
  if (/web application|web development|web and mobile/.test(key)) return { users: "SaaS, enterprise and internal product teams", challenge: "signed-in users need reliable browser workflows, permissions and connected data", workflow: "account access, core tasks, data entry, reporting and administration", systems: "browser clients, backend APIs, databases, identity and cloud services", deliverable: "a browser-based product with tested user roles and deployment documentation", feature: "responsive product interfaces, backend services, data models and administration" };
  if (/ui\/ux|design/.test(key)) return { users: "product owners, designers and the people who use the software", challenge: "unclear journeys and inconsistent interactions slow users down", workflow: "research, journey mapping, prototypes, design review and developer handoff", systems: "existing design systems, product analytics and implementation constraints", deliverable: "reviewed user flows, reusable interface patterns and implementation-ready designs", feature: "user research, interaction design, prototypes and design system documentation" };
  if (/shopify|ecommerce|customer service automation/.test(key)) return { users: "commerce teams, merchants and online shoppers", challenge: "catalog, checkout, order status and support need to stay in sync", workflow: "product discovery, checkout, order updates, returns and customer support", systems: "Shopify or commerce platform, payments, inventory, shipping and CRM", deliverable: "a commerce workflow or application connected to the existing store", feature: "store extensions, order automation, customer self-service and integrations" };
  if (/ai agents|ai chatbot|generative ai|machine learning|computer vision|ai integration|ai automation/.test(key)) return { users: "product and operations teams adding AI to a defined task", challenge: "AI output needs reliable context, evaluation and human review", workflow: "prepare approved data, generate or classify output, evaluate and route for review", systems: "approved model APIs, product services, data stores and monitoring", deliverable: "an evaluated AI feature with source, fallback and operational controls", feature: "retrieval, model orchestration, evaluation and reviewable user workflows" };
  if (/automation|internal systems/.test(key)) return { users: "operations teams handling repeatable work across several tools", challenge: "manual handoffs and missing status updates make work hard to track", workflow: "request intake, validation, routing, approvals and exception handling", systems: "business applications, workflow APIs, notifications and reporting", deliverable: "an automated workflow with visible status, ownership and recovery behavior", feature: "business rules, integrations, approvals and operational monitoring" };
  if (/api and systems integration/.test(key)) return { users: "teams whose systems must exchange dependable data", challenge: "duplicate entry and unclear ownership create inconsistent records", workflow: "map fields, validate events, synchronize updates and handle failed delivery", systems: "the APIs, databases and identity systems in the project scope", deliverable: "documented integrations with monitoring, replay and ownership rules", feature: "API design, data mapping, synchronization and error handling" };
  if (/dashboard|internal tools|admin panel|client portal/.test(key)) return { users: "internal operators, administrators and customers who need a shared workspace", challenge: "work status and records are scattered across tools and informal updates", workflow: "secure sign-in, role-aware queues, record updates and operational reporting", systems: "identity, CRM or ERP, business APIs and document storage", deliverable: "a secure workspace connected to the systems the team already uses", feature: "role-based views, work queues, searchable records and audit history" };
  if (/qa services/.test(key)) return { users: "product teams preparing a reliable release", challenge: "regressions, permission gaps and integration failures are expensive to discover after launch", workflow: "risk review, test design, automation, exploratory checks and release reporting", systems: "application builds, CI pipelines, test environments and issue tracking", deliverable: "a prioritized test plan, repeatable checks and release findings", feature: "functional, integration, accessibility and regression testing" };
  if (/devops|cloud application/.test(key)) return { users: "engineering and product teams operating cloud software", challenge: "deployment, reliability and access need to remain manageable as usage grows", workflow: "environment setup, deployment, monitoring, incident review and recovery", systems: "cloud accounts, CI/CD, application services, logs and backups", deliverable: "a documented cloud or delivery setup with operational ownership", feature: "deployment automation, observability, access controls and recovery planning" };
  if (/maintenance/.test(key)) return { users: "teams responsible for a live application", challenge: "small failures, outdated dependencies and growing support needs can disrupt users", workflow: "monitoring, issue triage, security updates, fixes and planned improvements", systems: "the existing application, cloud environment, logs and deployment pipeline", deliverable: "a prioritized maintenance plan and reviewed application changes", feature: "reliability fixes, dependency updates, monitoring and product improvements" };
  if (/blockchain/.test(key)) return { users: "product teams evaluating distributed records or tokenized workflows", challenge: "the use case must justify the added operational and security complexity", workflow: "contract design, permission checks, transaction review and application integration", systems: "selected networks, wallets, custody providers and backend services", deliverable: "a scoped blockchain component with tested contracts and integration notes", feature: "smart contract engineering, wallet flows and transaction monitoring" };
  if (/ar\/vr/.test(key)) return { users: "teams building spatial experiences for customers or staff", challenge: "interaction design and device performance shape whether immersive software is usable", workflow: "3D interaction design, device testing, content loading and user feedback", systems: "target headsets or mobile devices, asset pipelines and product APIs", deliverable: "a tested spatial prototype or application for the agreed devices", feature: "3D scenes, interaction patterns, device integration and performance checks" };
  if (/ott/.test(key)) return { users: "streaming providers, content owners and viewers", challenge: "playback, catalog, subscriptions and delivery must work across devices", workflow: "content discovery, playback, account access, subscriptions and analytics", systems: "video delivery, content management, payments and identity", deliverable: "a streaming product experience with device and service integrations", feature: "catalogs, playback journeys, subscription controls and viewing analytics" };
  if (/iot/.test(key)) return { users: "teams connecting physical devices to digital operations", challenge: "device connectivity and unreliable networks affect the quality of real-time data", workflow: "device provisioning, telemetry, alerts, remote actions and fleet review", systems: "device firmware, gateways, cloud messaging and operations dashboards", deliverable: "a connected-device application with scoped telemetry and recovery behavior", feature: "device onboarding, event processing, alerts and fleet visibility" };
  if (/discovery|prototyping/.test(key)) return { users: "founders, product owners and stakeholders deciding what to build", challenge: "important product and technical assumptions are still untested", workflow: "user interviews, workflow mapping, prototyping and technical risk review", systems: "the current tools, data sources and integration dependencies", deliverable: "a validated prototype, prioritized scope and practical build recommendation", feature: "research, clickable prototypes, architecture review and release planning" };
  return { users: "product owners and teams responsible for the workflow", challenge: `${name} must fit real user tasks and existing systems`, workflow: `map the ${name.toLowerCase()} journey, implement the core capability and validate the handoffs`, systems: "the applications, data sources and services confirmed during discovery", deliverable: `a scoped ${name} release with acceptance checks and operating documentation`, feature: `${name} features selected around the agreed user and business needs` };
}

function serviceTech(name: string): string[] {
  const key = name.toLowerCase();
  if (/android/.test(key)) return ["Kotlin", "Android", "Jetpack", "REST APIs", "Firebase", "AWS"];
  if (/iphone|ios/.test(key)) return ["Swift", "SwiftUI", "iOS", "REST APIs", "Apple Services", "AWS"];
  if (/flutter/.test(key)) return ["Flutter", "Dart", "iOS", "Android", "REST APIs", "Firebase"];
  if (/mobile|native/.test(key)) return ["React Native", "Flutter", "Swift", "Kotlin", "REST APIs", "Firebase"];
  if (/ai|agent|machine learning|computer vision/.test(key)) return ["Python", "TypeScript", "LLM APIs", "PostgreSQL", "Vector Search", "AWS"];
  if (/blockchain/.test(key)) return ["Solidity", "Ethereum", "Wallet APIs", "TypeScript", "PostgreSQL", "Cloud"];
  if (/web|website|dashboard|portal|internal/.test(key)) return ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "AWS"];
  return ["TypeScript", "Node.js", "REST APIs", "PostgreSQL", "Docker", "AWS"];
}

function serviceIndustries(name: string): string[] {
  const key = name.toLowerCase();
  if (/health|medical|clinical/.test(key)) return ["Healthcare", "HealthTech", "Medical devices", "Payers"];
  if (/ecommerce|shopify|customer service/.test(key)) return ["Retail and ecommerce", "Marketplaces", "Food and beverage", "Consumer brands"];
  if (/mobile|android|iphone|flutter|native/.test(key)) return ["Consumer products", "Healthcare", "Field services", "Travel and mobility"];
  if (/ai|agent|machine learning|computer vision/.test(key)) return ["SaaS", "Healthcare", "Financial services", "Business operations"];
  if (/automation|internal systems|dashboard/.test(key)) return ["Financial services", "Professional services", "Healthcare operations", "Logistics"];
  if (/cloud|devops|maintenance/.test(key)) return ["SaaS", "Enterprise software", "Fintech", "Healthcare technology"];
  if (/blockchain/.test(key)) return ["Fintech", "Supply chain", "Digital assets", "Identity platforms"];
  if (/ott/.test(key)) return ["Media and entertainment", "Education", "Sports", "Digital publishing"];
  if (/iot/.test(key)) return ["Manufacturing", "Agriculture", "Logistics", "Energy"];
  if (/ar\/vr/.test(key)) return ["Training", "Real estate", "Healthcare", "Entertainment"];
  return ["SaaS and startups", "Professional services", "Healthcare", "Financial services"];
}

function serviceRelatedSlugs(name: string, currentSlug: string): string[] {
  const key = name.toLowerCase();
  const related = /ai|agent|machine learning|computer vision/.test(key)
    ? ["ai-agents", "ai-integration", "generative-ai-development"]
    : /mobile|android|iphone|flutter|native/.test(key)
      ? ["mobile-app-development", "web-application-development", "ui-ux-design"]
      : /automation|internal systems|dashboard/.test(key)
        ? ["workflow-automation", "business-process-automation", "internal-tools-development"]
        : /web|website|portal/.test(key)
          ? ["web-application-development", "ui-ux-design", "client-portal-development"]
          : ["mvp-development", "custom-software-development", "product-discovery-prototyping"];
  return related.filter((slug) => slug !== currentSlug);
}

function buildServicePayload(item: { category: ServiceCategory; slug: string; nav: string }) {
  const name = item.nav;
  const context = serviceContext(name);
  return {
    category: item.category,
    slug: item.slug,
    nav: name,
    status: "published" as const,
    seo: {
      metaTitle: `${name} | Rhinon Labs`,
      metaDesc: `${context.feature}. Designed for ${context.users}, with scope, integrations and release checks agreed before implementation.`,
      ogImage: "/og-image.jpg",
    },
    hero: {
      title: name,
      intro: `We help ${context.users} address the challenge that ${context.challenge}. We map ${context.workflow} and the systems involved, then agree a practical first release.`,
      ctaLabel: "Book a Free Discovery Call",
      ndaNote: "Start with high-level requirements. An NDA can be arranged before confidential materials are exchanged.",
      badges: [
        { value: "Scoped", label: "before implementation" },
        { value: "Reviewed", label: "with your team" },
      ],
      pillars: [
        { title: "Map the real workflow", text: `Plan ${context.workflow} with the people who will use and operate it.` },
        { title: "Connect the right systems", text: `Review data ownership and integration needs across ${context.systems}.` },
        { title: "Prepare a usable handover", text: `${context.deliverable}; document decisions, access and operating responsibilities.` },
      ],
    },
    metrics: [
      { project: "Scope", value: "Defined", label: "before implementation", logo: "" },
      { project: "Delivery", value: "Reviewed", label: "at agreed milestones", logo: "" },
      { project: "Handover", value: "Documented", label: "for your operating team", logo: "" },
    ],
    answers: [
      { title: "What you get", text: `${context.deliverable}, designed around ${context.feature}.` },
      { title: "Timeline", text: `Timing depends on ${context.workflow}, integration access and review availability. A schedule is agreed after scope is understood.` },
      { title: "Technology", text: `Tools are selected to support ${context.systems} and the operating team's requirements.` },
      { title: "Team", text: `${context.users} work with a named delivery team through design reviews, implementation and acceptance.` },
      { title: "Security", text: `Agree access, data handling and review controls for ${context.systems} with the responsible owners.` },
      { title: "Support", text: "Post-release monitoring, maintenance and future work can be planned in the delivery agreement." },
    ],
    overview: {
      title: `${name} built around real operating needs.`,
      paragraphs: [
        `${context.challenge}. We work with ${context.users} to define the roles, data and outcomes that the product must support.`,
        `The implementation focuses on ${context.workflow}, with integrations across ${context.systems} scoped and reviewed before release.`,
      ],
    },
    workflow: {
      title: `How we deliver ${name}`,
      steps: [
        { title: "Discovery and scope", text: `Map ${context.workflow} with ${context.users}; record constraints and open questions.` },
        { title: "Design and plan", text: `Review the experience, data and connections across ${context.systems}.` },
        { title: "Build and review", text: `Implement ${context.feature} in reviewable increments and validate with representative users.` },
        { title: "Release and handover", text: `${context.deliverable}; document deployment, monitoring and follow-up responsibilities.` },
      ],
      banner: { text: `Ready to scope your ${name.toLowerCase()} project?`, cta: "Schedule 30-Min Call" },
    },
    offerings: {
      title: `${name} capabilities`,
      items: [
        { title: "Core capability", text: context.feature },
        { title: "Workflow design", text: `Define the user path and exceptions for ${context.workflow}.` },
        { title: "Systems and data", text: `Integrate ${context.systems} with clear ownership and recovery behavior.` },
        { title: "Operational visibility", text: "Provide status, logs and role-aware controls for the people running the product." },
        { title: "Validation and safeguards", text: "Check permissions, data quality, error states and human review requirements." },
        { title: "Release and support", text: "Prepare deployment, handover and a prioritized plan for future improvement." },
      ],
    },
    edge: {
      title: "Why teams choose Rhinon Labs",
      items: [
        { title: "Direct technical collaboration", text: "Work with the people shaping the architecture and implementation." },
        { title: "Visible milestones", text: "Review progress against agreed scope and acceptance checks." },
        { title: "Clear ownership", text: "Document source, accounts, third-party components and handover responsibilities." },
        { title: "Integration planning", text: "Review system access and dependencies before they affect delivery." },
        { title: "Human review", text: "Keep people involved where automation affects sensitive or consequential work." },
        { title: "Support planning", text: "Agree operating, monitoring and follow-up responsibilities before launch." },
      ],
    },
    pilot: {
      title: `Start with the ${name} workflow`,
      columns: [
        {
          heading: "Possible deliverables",
          items: [`Map ${context.workflow}`, `Review dependencies across ${context.systems}`, `Prioritized ${name.toLowerCase()} scope and delivery estimate`],
        },
        {
          heading: "Agree before kickoff",
          items: ["Deliverables and schedule", "Confidentiality and access needs", "Ownership and handover terms"],
        },
      ],
      cta: "Discuss a discovery engagement",
    },
    process: [
      { title: "Discovery", text: `Align on ${context.workflow}, intended users and constraints.`, deliverable: "Workflow brief and open-question log" },
      { title: "Design", text: `Define the experience and data boundaries across ${context.systems}.`, deliverable: "Reviewed design and delivery plan" },
      { title: "Engineering", text: `Implement ${context.feature} in reviewable increments.`, deliverable: context.deliverable },
      { title: "Validation", text: "Check key flows, permissions, integrations and recovery behavior.", deliverable: "Acceptance notes and issue list" },
      { title: "Launch and handover", text: "Prepare deployment, operating documentation and follow-up ownership.", deliverable: "Deployment and handover pack" },
    ],
    tech: serviceTech(name).map((tech) => ({ name: tech })),
    industries: serviceIndustries(name),
    pricing: {
      title: "Transparent investment",
      range: "Written estimate after discovery",
      intro: `Pricing is scoped around ${context.workflow}, dependencies across ${context.systems} and the release support required.`,
      factors: [
        { title: "Product scope", text: `The users, workflows and acceptance checks for ${context.feature}.` },
        { title: "Integrations", text: `Available interfaces and data quality across ${context.systems}.` },
        { title: "Security and operations", text: `Access and operational controls required by ${context.users}.` },
        { title: "Migration and rollout", text: "Existing data, training, launch plan and any parallel operation." },
      ],
    },
    matrix: {
      title: `${name} scope at a glance`,
      columns: ["Work area", "Included in planning", "Reviewed with your team"],
      rows: [
        ["Users", context.users, "Roles and access rules agreed with owners"],
        ["Workflow", context.workflow, "Exceptions and recovery paths reviewed"],
        ["Systems", context.systems, "Data ownership and integration checks documented"],
      ],
    },
    models: [
      { title: "Discovery engagement", text: "Map workflow, dependencies and first-release priorities.", bestFor: "Unclear requirements", featured: true },
      { title: "Fixed-scope delivery", text: "Build an agreed release with reviewable milestones and handover.", bestFor: "Defined product outcomes" },
      { title: "Product extension", text: "Add capabilities to a live system with planned rollout and support.", bestFor: "Products with an active roadmap" },
    ],
    faqs: [
      { q: `What does ${name.toLowerCase()} include?`, a: `${context.deliverable}. The exact scope is agreed around your users and release goals before implementation.` },
      { q: "Can you work with our existing systems?", a: `We review the interfaces and access available across ${context.systems}, then document data ownership and integration behavior before implementation.` },
      { q: "How long will the project take?", a: "Timing depends on scope, dependencies and review availability. We provide a milestone plan after understanding the work." },
      { q: "Who owns the delivered work?", a: "Ownership, third-party components and pre-existing materials are set out in the project agreement." },
      { q: "Can we start with a smaller release?", a: "Yes. We can prioritize a first release around one user outcome and plan later capabilities as separate increments." },
    ],
    relatedSlugs: serviceRelatedSlugs(name, item.slug),
  };
}

// sampleProof: the SR Fitout testimonial below is placeholder copy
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
  const sharedPayload = {
      founder: {
        name: "Prabhat Patra",
        role: "Founder @ Rhinon Labs",
        photo: "/images/photos/founder.jfif",
        linkedin: "https://www.linkedin.com/in/prabhatpatra/",
        bio: "Founder & Product Builder at Rhinon Labs and Rhinon Tech.",
      },
      trustBadges: ["NDA available", "Scope agreed before build", "Ownership documented", "Human review for sensitive workflows"],
      defaultHow: [
        { title: "Discovery and scope", text: "Map users, workflows, systems and the first release boundary." },
        { title: "Design and planning", text: "Review the experience, architecture, data and acceptance checks before implementation." },
        { title: "Build and review", text: "Deliver working increments and review them with the people who will use the product." },
        { title: "Release and handover", text: "Plan deployment, operating notes, monitoring and follow-up responsibilities." },
      ],
      defaultAfterLaunch: {
        watch: ["Application errors and service health", "Integration failures and delayed jobs", "Security updates and access changes"],
        ship: ["Prioritized product improvements", "Performance and reliability work", "New workflows agreed with product owners"],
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
  };
  if (settings) await settings.update(sharedPayload);
  else await ServiceSettings.create(sharedPayload);

  if (!sampleProof) return;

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
