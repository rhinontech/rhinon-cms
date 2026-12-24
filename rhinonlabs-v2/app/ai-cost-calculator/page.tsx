import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import { ArrowRight, Calculator, Cpu, ShieldCheck } from 'lucide-react';
import AiCostCalculator from '@/components/AiCostCalculator';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'AI Cost Calculator | Estimate LLM & RAG Costs | Rhinon Labs',
  description:
    'Estimate monthly AI build and operating costs for LLM apps, RAG pipelines, and workflow agents before you start development.',
  alternates: { canonical: `${SITE_URL}/ai-cost-calculator` },
};

const CALC_METRICS = [
  { value: 'Free', label: 'No login required' },
  { value: 'Tokens', label: 'Model cost drivers' },
  { value: 'RAG', label: 'Vector & infra sizing' },
  { value: 'Instant', label: 'Client-side estimate' },
  { value: '12 h', label: 'Senior architect reply' },
];

const COST_DRIVERS = [
  {
    icon: Cpu,
    eyebrow: 'Model & Tokens',
    title: 'Choose the right model tier',
    description:
      'Routing routine classification and extraction to smaller models while reserving frontier LLMs for reasoning cuts monthly bills by 50–80%.',
  },
  {
    icon: Calculator,
    eyebrow: 'RAG & Infrastructure',
    title: 'Factor in indexing & caching',
    description:
      'Prompt caching, hybrid vector search, and chunking strategy determine both latency and recurring database costs as document volume grows.',
  },
  {
    icon: ShieldCheck,
    eyebrow: 'Guardrails & Evals',
    title: 'Budget for observability',
    description:
      'Tracing, rate limits, fallback routing, and automated evaluations keep production AI reliable and prevent runaway token spend.',
  },
];

export default function AiCostCalculatorPage() {
  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <main className="mx-auto max-w-8xl box-content space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16 lg:px-8">
        {/* Hero */}
        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-10 lg:p-12">
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
            <Link href="/" className="transition-colors hover:text-[#002C70]">
              Home
            </Link>{' '}
            /{' '}
            <Link href="/tools" className="transition-colors hover:text-[#002C70]">
              Tools
            </Link>{' '}
            / AI Cost Calculator
          </p>

          <div className="mt-5">
            <EyebrowPill>Interactive Estimator</EyebrowPill>
          </div>

          <ScrollRevealText
            as="h1"
            text="AI Cost Calculator: Estimate Your Build and Monthly Spend"
            accentLastWord
            className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
            Plan realistic budgets for <strong className="font-semibold text-[#0B0F19]">LLM features</strong>,{' '}
            <strong className="font-semibold text-[#0B0F19]">RAG pipelines</strong>, and{' '}
            <strong className="font-semibold text-[#0B0F19]">AI agents</strong> before writing code.
            Calculations run right in your browser — no login required.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#calculator"
              className="rounded-full bg-[#002C70] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#001F52] hover:shadow-lg hover:shadow-[#002C70]/25"
            >
              Launch Calculator
            </a>
            <LeadTrigger
              form="estimate"
              href="/get-a-proposal"
              cta="tools.ai-cost.hero"
              interest="AI build cost"
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70]/40 hover:bg-[#EEF3FF]"
            >
              Get a Scoped Estimate →
            </LeadTrigger>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {CALC_METRICS.map((m) => (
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

        {/* Interactive Calculator */}
        <section
          id="calculator"
          className="scroll-mt-24 rounded-3xl border border-[#E3E8F2] bg-white p-4 shadow-xs sm:p-8"
        >
          <AiCostCalculator />
        </section>

        {/* How AI Costs Break Down */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              What Drives Cost
            </p>
            <ScrollRevealText
              as="h2"
              text="Three levers that shape your production AI budget."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {COST_DRIVERS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.eyebrow}
                  className="rounded-2xl border border-[#DCE3F2] bg-[#F0F3FA] p-6 transition-all hover:border-[#002C70]/40 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#E3E8F2] bg-white text-[#002C70]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-label text-xs font-semibold uppercase tracking-[0.12em] text-[#002C70]">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0B0F19]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <ScrollPanel tone="gradient" className="py-14 sm:py-20">
        <div className={`${PANEL_CONTAINER} px-4 text-center sm:px-6`}>
          <ScrollRevealText
            as="h2"
            text="Want a Real Architecture & Cost Review?"
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
            Book a 30-minute call and we will benchmark models, latency, and unit economics for
            your exact workflow.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LeadTrigger
              schedule cta="tools.ai-cost.final" interest="AI architecture and cost review"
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
