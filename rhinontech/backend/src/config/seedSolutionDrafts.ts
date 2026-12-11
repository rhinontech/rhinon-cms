import { SolutionPage, type SolutionCategory } from "../models/SolutionPage";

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

  // AI / ML (17)
];

export async function seedSolutionDrafts(limit = Infinity) {
  for (const item of SOLUTION_ITEMS.slice(0, limit)) {
    await SolutionPage.findOrCreate({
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
  }
}
