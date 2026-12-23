import { Metadata } from "next";
import Link from "next/link";
import { LeadTrigger } from "@/components/lead/LeadTrigger";
import { ArrowRight } from "lucide-react";
import EmployeeOnboardingChecklist from "@/components/Tools/EmployeeOnboardingChecklist";
import { OnboardingGuideContent } from "@/components/Tools/OnboardingGuideContent";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { PANEL_CONTAINER, ScrollPanel } from "@/components/motion/ScrollPanel";
import { SCHEMA_IDS } from "@/lib/site";

const ONBOARDING_METRICS = [
  { value: "Free", label: "No login required" },
  { value: "5", label: "Structured phases" },
  { value: "90 days", label: "Full ramp plan" },
  { value: "Printable", label: "Instant checklist" },
  { value: "12 h", label: "Senior architect reply" },
];

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

export const metadata: Metadata = {
  title: "Free Employee Onboarding Checklist Generator",
  description:
    "Generate a free, phase-by-phase employee onboarding checklist for your small company. Enter your company name and download a printable checklist in seconds.",
  alternates: { canonical: `${SITE_URL}/tools/employee-onboarding-checklist` },
  openGraph: {
    title: "Free Employee Onboarding Checklist Generator",
    description:
      "Generate a complete onboarding checklist for new hires — free, no login required.",
    url: `${SITE_URL}/tools/employee-onboarding-checklist`,
    type: "website",
    images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: "Employee Onboarding Checklist Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Employee Onboarding Checklist Generator",
    description: "Generate a complete onboarding checklist for new hires — free, no login required.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function EmployeeOnboardingChecklistPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Free Tools", item: `${SITE_URL}/tools` },
      { "@type": "ListItem", position: 3, name: "Employee Onboarding Checklist", item: `${SITE_URL}/tools/employee-onboarding-checklist` },
    ],
  };

  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Employee Onboarding Checklist Generator",
    url: `${SITE_URL}/tools/employee-onboarding-checklist`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description:
      "Generate a free, phase-by-phase employee onboarding checklist for small companies. Covers pre-Day 1, Day 1, Week 1, Month 1, and Month 3.",
    provider: { "@id": SCHEMA_IDS.organization },
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />

      <main className="mx-auto max-w-8xl box-content space-y-12 px-4 py-12 sm:space-y-16 sm:px-6 sm:py-16 lg:px-8">
        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-10 lg:p-12">
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
            <Link href="/" className="transition-colors hover:text-[#002C70]">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/tools" className="transition-colors hover:text-[#002C70]">
              Tools
            </Link>{" "}
            / Employee Onboarding Checklist
          </p>

          <div className="mt-5">
            <EyebrowPill>HR &amp; Operations Generator</EyebrowPill>
          </div>

          <ScrollRevealText
            as="h1"
            text="Employee Onboarding Checklist Generator for Growing Teams"
            accentLastWord
            className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
            Generate a phase-by-phase onboarding checklist covering pre-Day 1, Day 1, Week 1, Month
            1, and Month 3 — free, printable, and tailored to your company in seconds.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {ONBOARDING_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#0B0F19] p-3.5 text-white last:col-span-2 sm:p-4 sm:last:col-span-1"
              >
                <div className="font-display text-lg font-extrabold sm:text-2xl">{m.value}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-2 shadow-xs sm:p-6">
          <EmployeeOnboardingChecklist />
        </section>

        <OnboardingGuideContent />
      </main>

      <ScrollPanel tone="gradient" className="py-14 sm:py-20">
        <div className={`${PANEL_CONTAINER} px-4 text-center sm:px-6`}>
          <ScrollRevealText
            as="h2"
            text="Want to Automate Your Onboarding Workflows?"
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
            We build automated HR portals, Slack checklists, and account provisioning workflows in
            2–4 weeks.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LeadTrigger
              schedule cta="tools.onboarding.final" interest="Onboarding automation"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#002C70] transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span>Schedule 30-Min Call</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </LeadTrigger>
          </div>
        </div>
      </ScrollPanel>
      {/* Breathing room between the last panel and the footer */}
      <div aria-hidden="true" className="h-16 sm:h-24" />
    </div>
  );
}
