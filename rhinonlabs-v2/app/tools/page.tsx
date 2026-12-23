import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import { ArrowRight, Calculator, ListChecks } from 'lucide-react';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { ToolFaqAccordion } from '@/components/Tools/ToolFaqAccordion';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Free Tools & Calculators | Rhinon Labs',
  description:
    'Free AI cost calculator, CRM ROI calculator, and employee onboarding checklist generator built by Rhinon Labs — no login required.',
  alternates: { canonical: `${SITE_URL}/tools` },
};

const TOOL_METRICS = [
  { value: 'Free', label: 'No login required' },
  { value: '3', label: 'Interactive tools' },
  { value: 'AI', label: 'Token & cost model' },
  { value: 'ROI', label: 'CRM savings estimator' },
  { value: '12 h', label: 'Senior architect reply' },
];

const TOOLS = [
  {
    href: '/ai-cost-calculator',
    badge: 'AI Planning',
    title: 'AI Cost Calculator',
    description:
      'Estimate monthly token usage, model routing costs, and hosting budgets for your AI agent or RAG pipeline before you build.',
    cta: 'Calculate AI cost',
    icon: 'calculator' as const,
  },
  {
    href: '/tools/crm-roi-calculator',
    badge: 'Sales & Revenue',
    title: 'CRM ROI Calculator',
    description:
      'See how much revenue your sales team is leaving on the table without a proper CRM. Enter your numbers and get an instant ROI estimate.',
    cta: 'Calculate ROI',
    icon: 'calculator' as const,
  },
  {
    href: '/tools/employee-onboarding-checklist',
    badge: 'HR & Operations',
    title: 'Employee Onboarding Checklist Generator',
    description:
      'Generate a complete, phase-by-phase onboarding checklist for your new hire. Enter your company name and get a printable checklist in seconds.',
    cta: 'Generate checklist',
    icon: 'checklist' as const,
  },
];

function ToolIcon({ kind }: { kind: 'calculator' | 'checklist' }) {
  if (kind === 'calculator') {
    return <Calculator className="h-6 w-6 text-[#002C70]" aria-hidden="true" />;
  }
  return <ListChecks className="h-6 w-6 text-[#4E23B2]" aria-hidden="true" />;
}

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <main className="mx-auto max-w-8xl box-content space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16 lg:px-8">
        {/* Hero */}
        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-10 lg:p-12">
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
            <Link href="/" className="transition-colors hover:text-[#002C70]">
              Home
            </Link>{' '}
            / Tools
          </p>

          <div className="mt-5">
            <EyebrowPill>Free Tools &amp; Calculators</EyebrowPill>
          </div>

          <ScrollRevealText
            as="h1"
            text="Free Calculators and Tools for Founders and Teams"
            accentLastWord
            className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
            Estimate <strong className="font-semibold text-[#0B0F19]">AI operating costs</strong>,
            measure <strong className="font-semibold text-[#0B0F19]">CRM ROI</strong>, and generate
            ready-to-use operations checklists — completely free with no login required.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#all-tools"
              className="rounded-full bg-[#002C70] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#001F52] hover:shadow-lg hover:shadow-[#002C70]/25"
            >
              Browse Tools
            </a>
            <Link
              href="/resources"
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70]/40 hover:bg-[#EEF3FF]"
            >
              All Resources →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {TOOL_METRICS.map((m) => (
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

        {/* All Tools & Calculators */}
        <section id="all-tools" className="scroll-mt-24 space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              All Tools
            </p>
            <ScrollRevealText
              as="h2"
              text="Interactive estimators and generators ready to use."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[#DCE3F2] bg-[#F0F3FA] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#002C70]/40 hover:bg-white hover:shadow-lg active:scale-[0.99]"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E3E8F2] bg-white shadow-xs transition-transform group-hover:scale-105 [&_svg]:h-7 [&_svg]:w-7">
                      <ToolIcon kind={tool.icon} />
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-3 py-1 font-label text-[11px] font-semibold text-[#002C70] ring-1 ring-[#E3E8F2]">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B0F19] transition-colors group-hover:text-[#002C70]">
                    {tool.title}
                  </h3>
                  <p className="mt-2 break-words text-sm leading-relaxed text-[#1F2937]">
                    {tool.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#002C70] group-hover:underline">
                  {tool.cta} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Supporting Hub Overview Content */}
        <section className="space-y-6">
          <div className="rounded-3xl border border-[#E3E8F2] bg-white p-6 shadow-xs sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#DDE4FF] bg-[#EEF3FF] text-[#002C70]">
              <ListChecks className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-5 font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#002C70]">
              Built For Lean Founders
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B0F19] sm:text-3xl">
              Why We Built These Free Tools
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2937] sm:text-base">
              Early-stage startups and small businesses often waste hundreds of hours manually
              running processes across spreadsheets, messy Notion docs, and unorganized email
              chains. We built these lightweight calculators and generators to give founders
              immediate operational clarity — without requiring signups, sales demos, or paywalls.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2937] sm:text-base">
              Every tool reflects real-world engineering and systems data gathered across our
              client deployments — from pipeline velocity benchmarks to structured 90-day
              onboarding milestones.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E3E8F2] bg-white p-6 shadow-xs sm:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#DDE4FF] bg-[#EEF3FF] text-[#002C70]">
              <Calculator className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-5 font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#002C70]">
              Scalable Infrastructure
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B0F19] sm:text-3xl">
              Moving Beyond Spreadsheets &amp; Disconnected Tools
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2937] sm:text-base">
              When an operational process outgrows manual spreadsheets, teams usually face two bad
              extremes: paying steep recurring per-seat SaaS bills for bloated software they barely
              use, or hiring extra operations headcount to manage the administrative chaos.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#1F2937] sm:text-base">
              At Rhinon Labs, we engineer custom internal tools, tailored CRM portals, and automated
              AI agent workflows that your team completely owns from day one.
            </p>
            <Link
              href="/services"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#002C70] hover:underline"
            >
              <span>Explore our custom engineering services</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Got Questions?
            </p>
            <ScrollRevealText
              as="h2"
              text="Frequently Asked Questions"
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <ToolFaqAccordion
            items={[
              {
                q: 'Are these tools completely free to use?',
                a: 'Yes. All tools on this hub are 100% free with no credit card, login, or subscription required. You can generate checklists and calculate ROI models as often as you need.',
              },
              {
                q: 'Is my company data stored or shared?',
                a: 'No. Calculations run client-side directly in your web browser. We never sell, track, or share your proprietary pipeline metrics or hiring numbers.',
              },
              {
                q: 'Can Rhinon Labs build a dedicated custom tool for our team?',
                a: 'Yes. If your business requires custom customer portals, internal KPI dashboards, or automated AI agent workflows, we scope, build, and deploy production systems in 2–4 weeks.',
              },
            ]}
          />
        </section>
      </main>

      <ScrollPanel tone="gradient" className="py-14 sm:py-20">
        <div className={`${PANEL_CONTAINER} px-4 text-center sm:px-6`}>
          <ScrollRevealText
            as="h2"
            text="Want a Custom Calculator or Internal Tool?"
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
            We build tailored estimators, portals, and workflow automations for startups and
            operations teams in 2–4 week sprints.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LeadTrigger
              schedule cta="tools.final" interest="A custom calculator or internal tool"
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
