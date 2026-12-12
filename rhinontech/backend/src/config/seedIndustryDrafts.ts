import { IndustryPage } from "../models/IndustryPage";
import { buildIndustrySections } from "./seedReusablePageContent";

const INDUSTRY_ITEMS: { slug: string; nav: string }[] = [
  { slug: "retail-ecommerce-app-development", nav: "Retail and Ecommerce App Development" },
  { slug: "marketplace-app-development", nav: "Marketplace App Development" },
  { slug: "logistics-software-development", nav: "Logistics Software Development" },
  { slug: "fintech-software-development", nav: "Fintech Software Development" },
  { slug: "banking-software-development", nav: "Banking Software Development" },
  { slug: "insurance-software-development", nav: "Insurance Software Development" },
  { slug: "real-estate-app-development", nav: "Real Estate App Development" },
  { slug: "elearning-app-development", nav: "eLearning App Development" },
  { slug: "food-delivery-app-development", nav: "Food Delivery App Development" },
  { slug: "fitness-app-development", nav: "Fitness App Development" },
  { slug: "manufacturing-software-development", nav: "Manufacturing Software Development" },
  { slug: "traveltech-app-development", nav: "TravelTech App Development" },
  { slug: "agriculture-software-development", nav: "Agriculture Software Development" },
  { slug: "construction-software-development", nav: "Construction Software Development" },
  { slug: "entertainment-app-development", nav: "Entertainment App Development" },
  { slug: "esport-app-development", nav: "Esports App Development" },
  { slug: "ev-charging-app-development", nav: "EV Charging App Development" },
  { slug: "news-magazine-app-development", nav: "News and Magazine App Development" },
  { slug: "restaurant-management-software-development", nav: "Restaurant Management Software Development" },
  { slug: "social-media-app-development", nav: "Social Media App Development" },
  { slug: "wearable-app-development", nav: "Wearable App Development" },
  { slug: "startups-saas", nav: "Startups and SaaS" },
  { slug: "interior-design-fitout", nav: "Interior Design and Fit-Out" },
  { slug: "professional-services", nav: "Professional Services" },
  { slug: "pet-tech", nav: "Pet Care and Pet Tech" },
  { slug: "healthcare-software-development", nav: "Healthcare Software Development" },
  { slug: "healthcare-app-development", nav: "Healthcare App Development" },
  { slug: "healthcare-software-developers", nav: "Healthcare Software Developers" },
  { slug: "healthtech-app-development", nav: "HealthTech App Development" },
  { slug: "healthcare-ai-solutions", nav: "Healthcare AI Solutions" },
  { slug: "healthcare-data-analytics", nav: "Healthcare Data Analytics" },
  { slug: "telemedicine-app-development", nav: "Telemedicine App Development" },
  { slug: "doctor-appointment-app-development", nav: "Doctor Appointment App Development" },
  { slug: "online-pharmacy-app-development", nav: "Online Pharmacy App Development" },
  { slug: "mental-health-app-development", nav: "Mental Health App Development" },
  { slug: "emr-and-ehr-software-development", nav: "EMR and EHR Software Development" },
  { slug: "health-insurance-software-development", nav: "Health Insurance Software Development" },
  { slug: "hl7-fhir-integration-services", nav: "HL7 FHIR Integration Services" },
  { slug: "medical-device-software-development", nav: "Medical Device Software Development" },
  { slug: "ai-scribe-clinical-documentation", nav: "AI Scribe Clinical Documentation" },
  { slug: "ai-revenue-cycle-management", nav: "AI Revenue Cycle Management" },
  { slug: "prior-authorization-automation", nav: "Prior Authorization Automation" },
  { slug: "ai-chatbot-development", nav: "AI Chatbot Development" },
  { slug: "ai-consulting-services", nav: "AI Consulting Services" },
  { slug: "ai-voice-agent", nav: "AI Voice Agent" },
  { slug: "generative-ai-development", nav: "Generative AI Development" },
  { slug: "enterprise-rag-development", nav: "Enterprise RAG Development" },
  { slug: "llm-development-company", nav: "LLM Development Company" },
  { slug: "intelligent-document-processing", nav: "Intelligent Document Processing" },
  { slug: "private-ai-deployment", nav: "Private AI Deployment" },
  { slug: "machine-learning-development", nav: "Machine Learning Development" },
  { slug: "artificial-intelligence-development", nav: "Artificial Intelligence Development" },
  { slug: "ai-recruitment-automation", nav: "AI Recruitment Automation" },
  { slug: "vibe-code-cleanup-services", nav: "Vibe Code Cleanup Services" },
  { slug: "ai-interview-automation", nav: "AI Interview Automation" },
  { slug: "ai-regulatory-document-generation", nav: "AI Regulatory Document Generation" },
  { slug: "ai-transformation", nav: "AI Transformation" },
  { slug: "computer-vision-software-development", nav: "Computer Vision Software Development" },
  { slug: "legacy-ai-modernization", nav: "Legacy AI Modernization" },
];

export async function seedIndustryDrafts(limit = Infinity) {
  for (const item of INDUSTRY_ITEMS.slice(0, limit)) {
    const [page] = await IndustryPage.findOrCreate({
      where: { slug: item.slug },
      defaults: {
        slug: item.slug,
        nav: item.nav,
        status: "published",
        seo: {
          metaTitle: `${item.nav} | Rhinon Labs`,
          metaDesc: `Custom ${item.nav} engineered by Rhinon Labs for startups and enterprises.`,
        },
        hero: {
          title: item.nav,
          intro: `We design, engineer, and scale custom ${item.nav} platforms for modern teams and high-growth businesses.`,
          ctaLabel: "Book a 30-Minute Technical Call",
          auditNote: "Share your workflow and target launch. NDA signed before we look at anything.",
          pillars: [
            { title: "Built for your users", text: "Mobile, web, and admin portals unified on one clean data model." },
            { title: "Compliance & Security", text: "Role-based access, audit logs, and regional data residency built in." },
            { title: "AI-Ready Workflows", text: "Practical automation where it saves time, with humans in control." },
          ],
        },
        sections: {
          answers: [
            { title: "Who it is for", text: `Startups, SMBs, and enterprises building ${item.nav} across India, US, UK, and UAE.` },
            { title: "What we build", text: `Custom web apps, mobile apps, admin dashboards, and AI integrations for ${item.nav}.` },
            { title: "Timeline", text: "Focused MVPs ship in 4–8 weeks with weekly staging demos." },
            { title: "Ownership", text: "100% source code, cloud infra, and IP ownership from day one." },
            { title: "Team", text: "Dedicated senior full-stack engineers, UI/UX designer, and QA." },
            { title: "Support", text: "Post-launch monitoring, SLA support, and continuous feature sprints." },
          ],
          overview: {
            title: `Custom ${item.nav} built for real-world scale.`,
            paragraphs: [
              `Off-the-shelf software breaks down when your operations and customer experience are unique.`,
              `We engineer ${item.nav} that connects your front-end apps, internal dashboards, and third-party systems cleanly.`,
            ],
          },
          offerings: {
            title: `${item.nav} capabilities`,
            items: [
              { title: "Customer & User Apps", text: "Fast, intuitive mobile and web experiences." },
              { title: "Operations & Admin Portal", text: "Real-time dashboards, billing, and role-based workflows." },
              { title: "AI & Automation", text: "Smart search, document processing, and automated notifications." },
            ],
          },
          faqs: [
            { q: `What does ${item.nav} include?`, a: "End-to-end discovery, UI/UX design, full-stack engineering, QA, and cloud deployment." },
            { q: "Do we own 100% of the source code?", a: "Yes, every line of code and cloud asset belongs exclusively to you." },
          ],
        },
      },
    });
    const hero = { ...page.hero };
    delete hero.image;
    await page.update({
      status: "published",
      seo: {
        metaTitle: `${item.nav} | Rhinon Labs`,
        metaDesc: `Plan and build ${item.nav.toLowerCase()} around your users, operations and systems.`,
        ogImage: "/og-image.jpg",
      },
      hero: {
        ...hero,
        title: item.nav,
        intro: `We help teams scope and build ${item.nav.toLowerCase()} around the users, workflows and systems they already rely on. Start with a clear need, then agree a practical first release.`,
        ctaLabel: "Discuss your product",
        badges: [{ value: "Scoped", label: "before implementation" }, { value: "Reviewed", label: "with your team" }],
        auditNote: "Start with high-level requirements. An NDA can be arranged before confidential materials are exchanged.",
        pillars: [
          { title: "Start with users", text: `Map the roles and everyday tasks involved in ${item.nav.toLowerCase()}.` },
          { title: "Fit current systems", text: "Plan integrations, data ownership and failure handling with the relevant system owners." },
          { title: "Review the safeguards", text: "Translate requirements from your operational and compliance owners into product decisions." },
        ],
      },
      sections: buildIndustrySections(item.nav),
    });
  }
}
