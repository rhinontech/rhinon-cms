import { SolutionPage, type SolutionCategory } from "../models/SolutionPage";
import { buildSolutionSections } from "./seedReusablePageContent";

const SOLUTION_ITEMS: { category: SolutionCategory; slug: string; nav: string }[] = [
  // Solutions (20)
  { category: "solutions", slug: "crm-software-development", nav: "CRM Software Development" },
  { category: "solutions", slug: "saas-app-development", nav: "SaaS App Development" },
  { category: "solutions", slug: "startup-app-development", nav: "Startup App Development" },
  { category: "solutions", slug: "enterprise-software-development", nav: "Enterprise Software Development" },
  { category: "solutions", slug: "on-demand-app-development", nav: "On-Demand App Development" },
  { category: "solutions", slug: "architecture-as-a-service", nav: "Architecture as a Service" },
  { category: "solutions", slug: "sales-automation", nav: "Sales Automation" },
  { category: "solutions", slug: "customer-support-automation", nav: "Customer Support Automation" },
  { category: "solutions", slug: "operations-automation", nav: "Operations Automation" },
  { category: "solutions", slug: "finance-invoice-automation", nav: "Finance and Invoice Automation" },
  { category: "solutions", slug: "employee-onboarding-automation", nav: "Employee Onboarding Automation" },
  { category: "solutions", slug: "document-intelligence", nav: "Document Intelligence" },
  { category: "solutions", slug: "ai-knowledge-assistant", nav: "AI Knowledge Assistant" },
  { category: "solutions", slug: "lead-qualification-agent", nav: "Lead Qualification Agent" },
  { category: "solutions", slug: "ai-email-assistant", nav: "AI Email Assistant" },
  { category: "solutions", slug: "client-portal", nav: "Client Portal" },
  { category: "solutions", slug: "business-kpi-dashboard", nav: "Business KPI Dashboard" },
  { category: "solutions", slug: "field-operations-app", nav: "Field Operations App" },
  { category: "solutions", slug: "booking-intake-system", nav: "Booking and Intake System" },
  { category: "solutions", slug: "crm-tool-integration", nav: "CRM and Tool Integration" },

  // Healthcare (17)
  { category: "solutions", slug: "healthcare-software-development", nav: "Healthcare Software Development" },
  { category: "solutions", slug: "healthcare-app-development", nav: "Healthcare App Development" },
  { category: "solutions", slug: "healthcare-software-developers", nav: "Healthcare Software Developers" },
  { category: "solutions", slug: "healthtech-app-development", nav: "HealthTech App Development" },
  { category: "solutions", slug: "healthcare-ai-solutions", nav: "Healthcare AI Solutions" },
  { category: "solutions", slug: "healthcare-data-analytics", nav: "Healthcare Data Analytics" },
  { category: "solutions", slug: "telemedicine-app-development", nav: "Telemedicine App Development" },
  { category: "solutions", slug: "doctor-appointment-app-development", nav: "Doctor Appointment App Development" },
  { category: "solutions", slug: "online-pharmacy-app-development", nav: "Online Pharmacy App Development" },
  { category: "solutions", slug: "mental-health-app-development", nav: "Mental Health App Development" },
  { category: "solutions", slug: "emr-and-ehr-software-development", nav: "EMR and EHR Software Development" },
  { category: "solutions", slug: "health-insurance-software-development", nav: "Health Insurance Software Development" },
  { category: "solutions", slug: "hl7-fhir-integration-services", nav: "HL7 FHIR Integration Services" },
  { category: "solutions", slug: "medical-device-software-development", nav: "Medical Device Software Development" },
  { category: "solutions", slug: "ai-scribe-clinical-documentation", nav: "AI Scribe Clinical Documentation" },
  { category: "solutions", slug: "ai-revenue-cycle-management", nav: "AI Revenue Cycle Management" },
  { category: "solutions", slug: "prior-authorization-automation", nav: "Prior Authorization Automation" },

  // AI / ML solutions
  { category: "ai-ml", slug: "ai-chatbot-development", nav: "AI Chatbot Development" },
  { category: "ai-ml", slug: "ai-consulting-services", nav: "AI Consulting Services" },
  { category: "ai-ml", slug: "ai-voice-agent", nav: "AI Voice Agent" },
  { category: "ai-ml", slug: "generative-ai-development", nav: "Generative AI Development" },
  { category: "ai-ml", slug: "enterprise-rag-development", nav: "Enterprise RAG Development" },
  { category: "ai-ml", slug: "llm-development-company", nav: "LLM Development Company" },
  { category: "ai-ml", slug: "intelligent-document-processing", nav: "Intelligent Document Processing" },
  { category: "ai-ml", slug: "private-ai-deployment", nav: "Private AI Deployment" },
  { category: "ai-ml", slug: "machine-learning-development", nav: "Machine Learning Development" },
  { category: "ai-ml", slug: "artificial-intelligence-development", nav: "Artificial Intelligence Development" },
  { category: "ai-ml", slug: "ai-recruitment-automation", nav: "AI Recruitment Automation" },
  { category: "ai-ml", slug: "vibe-code-cleanup-services", nav: "Vibe Code Cleanup Services" },
  { category: "ai-ml", slug: "ai-interview-automation", nav: "AI Interview Automation" },
  { category: "ai-ml", slug: "ai-regulatory-document-generation", nav: "AI Regulatory Document Generation" },
  { category: "ai-ml", slug: "ai-transformation", nav: "AI Transformation" },
  { category: "ai-ml", slug: "computer-vision-software-development", nav: "Computer Vision Software Development" },
  { category: "ai-ml", slug: "legacy-ai-modernization", nav: "Legacy AI Modernization" },
];

export async function seedSolutionDrafts(limit = Infinity) {
  for (const item of SOLUTION_ITEMS.slice(0, limit)) {
    const [page] = await SolutionPage.findOrCreate({
      where: { category: item.category, slug: item.slug },
      defaults: {
        category: item.category,
        slug: item.slug,
        nav: item.nav,
        status: "published",
        seo: {
          metaTitle: `${item.nav} | Rhinon Labs`,
          metaDesc: `Custom ${item.nav} engineered by Rhinon Labs for startups and enterprises.`,
        },
        hero: {
          title: item.nav,
          intro: `Production-grade ${item.nav} designed, built, and deployed for your workflows.`,
          ctaLabel: "Book a Free Discovery Call",
          auditNote: "NDA signed before we look at anything.",
        },
        sections: {
          answers: [
            { title: "What you get", text: `End-to-end ${item.nav} tailored to your operations.` },
            { title: "Timeline", text: "First production release in 4–8 weeks." },
            { title: "Ownership", text: "100% IP and source code ownership from day one." },
          ],
          overview: {
            title: `Why teams build ${item.nav} with Rhinon Labs`,
            paragraphs: [
              `We engineer ${item.nav} that integrates cleanly with your existing stack and scales reliably.`,
            ],
          },
        },
      },
    });
    await page.update({
      category: item.category,
      status: "published",
      nav: item.nav,
      seo: {
        metaTitle: `${item.nav} | Rhinon Labs`,
        metaDesc: `Plan and build ${item.nav.toLowerCase()} around your users, systems, data needs and workflow goals.`,
        ogImage: "/og-image.jpg",
      },
      hero: {
        title: `${item.nav} built around your workflow`,
        intro: `Scope, design and deliver ${item.nav.toLowerCase()} that fits how people work today. Start with the outcome, map the systems and review a clear delivery plan before development begins.`,
        ctaLabel: "Discuss your solution",
        auditNote: "Start with high-level requirements. An NDA can be arranged before confidential materials are exchanged.",
        badges: [{ value: "Scoped", label: "before implementation" }, { value: "Human-led", label: "review at key decisions" }],
        pillars: [
          { title: "Start with the workflow", text: `Map the users, handoffs and exceptions around ${item.nav.toLowerCase()} before choosing a technical approach.` },
          { title: "Connect the right systems", text: "Plan data ownership, integrations, access controls and failure handling as part of the design." },
          { title: "Keep people in control", text: "Make review and escalation steps clear wherever outputs affect customers, staff or regulated work." },
        ],
      },
      sections: buildSolutionSections(item.nav),
    });
  }
}
