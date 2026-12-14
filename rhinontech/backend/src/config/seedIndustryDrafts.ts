import { IndustryPage } from "../models/IndustryPage";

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
];

export async function seedIndustryDrafts(limit = Infinity) {
  for (const item of INDUSTRY_ITEMS.slice(0, limit)) {
    await IndustryPage.findOrCreate({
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
  }
}
