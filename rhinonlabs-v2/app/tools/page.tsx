import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calculator, ListChecks } from "lucide-react";
import { SCHEMA_IDS } from "@/lib/site";
import { ToolFaqAccordion } from "@/components/Tools/ToolFaqAccordion";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

export const metadata: Metadata = {
  title: "Free Tools for Founders & Small Teams",
  description:
    "Free calculators and generators to help you automate onboarding, measure CRM ROI, and scale your operations without adding headcount.",
  alternates: { canonical: `${SITE_URL}/tools` },
  openGraph: {
    title: "Free Tools — Rhinon Labs",
    description: "Free calculators and generators for founders and small teams.",
    url: `${SITE_URL}/tools`,
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Rhinon Labs Free Tools" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Tools — Rhinon Labs",
    description: "Free calculators and generators for founders and small teams.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

const TOOLS = [
  {
    slug: "employee-onboarding-checklist",
    icon: ListChecks,
    eyebrow: "HR & Operations",
    title: "Employee Onboarding Checklist Generator",
    description:
      "Generate a complete, phase-by-phase onboarding checklist for your new hire. Enter your company name and get a printable checklist in seconds.",
    cta: "Generate checklist",
  },
  {
    slug: "crm-roi-calculator",
    icon: Calculator,
    eyebrow: "Sales & Revenue",
    title: "CRM ROI Calculator",
    description:
      "See how much revenue your sales team is leaving on the table without a proper CRM. Enter your numbers and get an instant ROI estimate.",
    cta: "Calculate ROI",
  },
];

export default function ToolsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Free Tools", item: `${SITE_URL}/tools` },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/tools#webpage`,
    url: `${SITE_URL}/tools`,
    name: "Free Tools for Founders & Small Teams",
    isPartOf: { "@id": SCHEMA_IDS.website },
    about: { "@id": SCHEMA_IDS.organization },
  };

  return (
    <div className="relative flex flex-col text-[#0B0F19] overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />

      {/* Hero */}
      <section className="relative pt-14 sm:pt-20 pb-10 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
          <div className="mb-7">
            <EyebrowPill>Free Tools</EyebrowPill>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] max-w-4xl mb-6">
            Tools for founders &amp; <br className="hidden sm:block" />
            <span className="serif-accent text-[1.08em]">small teams</span>
          </h1>
          <p className="text-[#4A5670] text-base sm:text-lg max-w-2xl leading-relaxed">
            Free calculators and generators to help you automate operations, measure ROI, and make faster decisions — no login required.
          </p>
        </div>
      </section>

      {/* Tool cards */}
      <section className="pb-16 pt-6 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.slug}
                href={`/tools/${tool.slug}`}
                className="group flex flex-col rounded-3xl brand-card-glow border border-gray-200/80 p-8 sm:p-9 transition-all duration-300 hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.3)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200/80 flex items-center justify-center text-[#1C2BFF] mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF] mb-2">
                  {tool.eyebrow}
                </span>
                <h2 className="font-display text-2xl font-extrabold text-[#0B0F19] group-hover:text-[#1C2BFF] transition-colors mb-3 tracking-[-0.02em]">
                  {tool.title}
                </h2>
                <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed mb-8 flex-1">
                  {tool.description}
                </p>
                <span className="inline-flex items-center gap-2 w-fit px-5 py-2.5 rounded-full bg-[#1C2BFF] group-hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors">
                  {tool.cta}
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Supporting Hub Overview Content */}
      <section className="py-16 sm:py-24 bg-[#F2F5FC]/70 border-t border-gray-200/70 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col gap-6 mb-16">
            <div className="rounded-3xl border border-gray-200/80 bg-white/95 p-8 sm:p-10 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] flex items-center justify-center text-[#1C2BFF]">
                <ListChecks className="w-5 h-5" />
              </div>
              <div>
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF] mb-2 block">
                  Built For Lean Founders
                </span>
                <ScrollRevealText
                  as="h3"
                  text="Why We Built These Free Tools"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0F19] tracking-[-0.025em] mb-3"
                />
                <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed mb-4">
                  Early-stage startups and small businesses often waste hundreds of hours manually running processes across spreadsheets, messy Notion docs, and unorganized email chains. We built these lightweight calculators and generators to give founders immediate operational clarity — without requiring signups, sales demos, or paywalls.
                </p>
                <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed">
                  Every tool reflects real-world engineering and systems data gathered across our client deployments — from pipeline velocity benchmarks to structured 90-day onboarding milestones.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-gray-200/80 bg-white/95 p-8 sm:p-10 flex flex-col gap-5">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] flex items-center justify-center text-[#1C2BFF]">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF] mb-2 block">
                  Scalable Infrastructure
                </span>
                <ScrollRevealText
                  as="h3"
                  text="Moving Beyond Spreadsheets & Disconnected Tools"
                  className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0F19] tracking-[-0.025em] mb-3"
                />
                <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed mb-4">
                  When an operational process outgrows manual spreadsheets, teams usually face two bad extremes: paying steep recurring per-seat SaaS bills for bloated software they barely use, or hiring extra operations headcount to manage the administrative chaos.
                </p>
                <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed mb-6">
                  At Rhinon Labs, we engineer custom internal tools, tailored CRM portals, and automated AI agent workflows that your team completely owns from day one.
                </p>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors"
                >
                  Explore our custom engineering services
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="pt-4">
            <div className="mb-8 space-y-3">
              <EyebrowPill>Got Questions?</EyebrowPill>
              <ScrollRevealText
                as="h3"
                text="Frequently Asked Questions"
                className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0F19] tracking-[-0.03em]"
              />
            </div>
            <ToolFaqAccordion
              items={[
                {
                  q: "Are these tools completely free to use?",
                  a: "Yes. All tools on this hub are 100% free with no credit card, login, or subscription required. You can generate checklists and calculate ROI models as often as you need.",
                },
                {
                  q: "Is my company data stored or shared?",
                  a: "No. Calculations run client-side directly in your web browser. We never sell, track, or share your proprietary pipeline metrics or hiring numbers.",
                },
                {
                  q: "Can Rhinon Labs build a dedicated custom tool for our team?",
                  a: "Yes. If your business requires custom customer portals, internal KPI dashboards, or automated AI agent workflows, we scope, build, and deploy production systems in 2–4 weeks.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
