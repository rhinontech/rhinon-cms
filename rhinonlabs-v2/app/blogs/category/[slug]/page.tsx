import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { fetchAllPublishedSolutions } from '@/lib/servicePages';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { ScrollPanel } from '@/components/motion/ScrollPanel';
import { TemplateFaqList } from '@/components/TemplateInteractiveUI';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import {
  AiReviewDoodle,
  ConversationDoodle,
  HeroDoodle,
  PainDoodles,
  StepDoodles,
} from '@/components/doodles/HealthcareDoodles';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Healthcare Software Development for HealthTech Companies | RhinonLabs',
  description:
    'Product engineering for HealthTech companies: FHIR and EHR integrations, healthcare SaaS features, revenue-cycle workflows and AI with human review.',
  alternates: { canonical: '/healthcare' },
};

const audiences = [
  'EHR-adjacent products',
  'Revenue cycle',
  'Payer platforms',
  'Practice management',
  'Care operations',
];

const pains = [
  ['Every customer runs a different EHR', 'Each new enterprise deal brings another integration, data format and sandbox to work through.'],
  ['Interoperability is now a requirement', 'Buyers expect FHIR APIs and clean data exchange, not CSV exports and manual re-keying.'],
  ['The roadmap outgrows the team', 'Integrations, enterprise requests and AI features compete for the same few engineers.'],
  ['AI has to be safe to ship', 'Features must draft and suggest without taking consequential decisions away from people.'],
];

const capabilities = [
  ['FHIR API integrations', 'Read and write clinical, coverage and claims data through FHIR R4 APIs and SMART on FHIR apps.'],
  ['EHR-connected workflows', 'Bring scheduling, orders, documents and patient context into your product from the systems your customers use.'],
  ['Healthcare SaaS features', 'Ship the roles, audit trails, tenant controls and reporting that enterprise healthcare buyers ask for.'],
  ['Revenue-cycle workflow software', 'Eligibility, claims, denials and work queues that cut manual touches for billing teams.'],
  ['Payer and provider data workflows', 'Move data between payers, providers and your platform with validation and clear error handling.'],
  ['AI document and knowledge features', 'Intake, extraction, summarisation and search over healthcare documents, with review built in.'],
  ['Product modernization', 'Refactor ageing modules, APIs and infrastructure without disrupting the clinicians and staff who rely on them.'],
  ['Internal operations software', 'Dashboards, admin tools and automations that keep your own operations teams moving.'],
  ['Additional engineering capacity', 'Senior engineers who join your team for a defined initiative and work inside your process.'],
];

const standards = [
  'HL7 FHIR R4',
  'SMART on FHIR',
  'HL7 v2',
  'CDS Hooks',
  'X12 EDI',
  'OAuth 2.0 / OpenID Connect',
];

const aiPrinciples = [
  ['Bounded tasks', 'AI drafts, classifies, retrieves or suggests within a defined workflow, never open-ended.'],
  ['A person decides', 'An authorised user reviews and approves anything with clinical, financial or coverage impact.'],
  ['Traceable output', 'Sources, inputs and edits are logged so you can see why a suggestion was made and who accepted it.'],
];

const steps = [
  ['01', 'Workflow review', 'We map the users, systems and data in the workflow you want to change, and agree the security and compliance responsibilities on each side.'],
  ['02', 'Engineering sprint', 'A short, fixed-scope sprint proves the riskiest part first, such as an integration against a sandbox or an AI step on synthetic data.'],
  ['03', 'Build and release', 'We ship in small increments inside your repositories, CI and environments, with your team reviewing each release.'],
  ['04', 'Handover', 'Documentation, tests and runbooks so your team can own and extend what we built.'],
];

const healthcareSolutions: { slug: string; title: string; text: string }[] = [
  { slug: 'healthcare-software-development', title: 'Healthcare software development', text: 'Custom platforms for HealthTech and digital health companies.' },
  { slug: 'healthtech-app-development', title: 'HealthTech app development', text: 'Product engineering for healthcare SaaS teams.' },
  { slug: 'hl7-fhir-integration-services', title: 'HL7 FHIR integration services', text: 'FHIR APIs, HL7 interfaces and SMART on FHIR apps.' },
  { slug: 'emr-and-ehr-software-development', title: 'EMR and EHR software development', text: 'Record systems and EHR-connected workflows.' },
  { slug: 'healthcare-ai-solutions', title: 'Healthcare AI solutions', text: 'Document, triage and operations AI with human review.' },
  { slug: 'healthcare-data-analytics', title: 'Healthcare data analytics', text: 'Pipelines, reporting and dashboards for healthcare data.' },
  { slug: 'health-insurance-software-development', title: 'Health insurance software development', text: 'Payer, claims and member-facing software.' },
  { slug: 'healthcare-app-development', title: 'Healthcare app development', text: 'Patient and clinician apps for web and mobile.' },
  { slug: 'telemedicine-app-development', title: 'Telemedicine app development', text: 'Virtual visits and remote care tools.' },
  { slug: 'mental-health-app-development', title: 'Mental health app development', text: 'Therapy, coaching and wellbeing products.' },
  { slug: 'medical-device-software-development', title: 'Medical device software development', text: 'Companion apps and connected device data.' },
];

const faqs = [
  { q: 'Who do you build healthcare software for?', a: 'Independent HealthTech companies: teams building EHR-adjacent, revenue-cycle, payer, practice-management and care-operations software. We work with your product and engineering team rather than replacing it.' },
  { q: 'Do you work with FHIR and HL7?', a: 'Yes. We build FHIR R4 integrations, SMART on FHIR apps and HL7 v2 interfaces, and test them against vendor and public sandboxes before they touch production data.' },
  { q: 'Can you integrate with Epic, Cerner (Oracle Health) or athenahealth?', a: 'We scope each EHR integration around the vendor’s APIs, app programme and your customers’ setup. Access requirements differ by vendor, so we confirm them during the workflow review.' },
  { q: 'How do you handle HIPAA and patient data?', a: 'We agree security, privacy and compliance responsibilities with you before any work starts, and design access, logging and data handling around them. Where possible we build and test with synthetic data. Read more on our healthcare data engineering page.' },
  { q: 'How do you add AI to a healthcare product safely?', a: 'We keep AI to bounded tasks such as drafting, extracting or suggesting, and keep an authorised person responsible for any decision with clinical, financial or coverage impact.' },
  { q: 'How much does healthcare software development cost?', a: 'It depends on scope, integrations and security requirements. Most engagements start with a short fixed-scope sprint, so you get a working result and a written estimate for the rest.' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

function solutionHref(category: string, slug: string): string {
  return category === 'healthcare' ? `/healthcare/${slug}` : `/${slug}`;
}

export default async function HealthcareLandingPage() {
  const published = await fetchAllPublishedSolutions();
  const live = new Map(published.map((s) => [s.slug, solutionHref(s.category, s.slug)]));
  const liveSolutions = healthcareSolutions.filter((s) => live.has(s.slug));

  return (
    <main className="overflow-hidden text-[#0B0F19]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative pt-14 sm:pt-20 pb-16 sm:pb-24 px-5 sm:px-6 lg:px-8 border-b border-gray-200/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[540px] -z-10"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 72% 0%, rgba(28,43,255,0.09) 0%, transparent 62%)',
          }}
        />
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <EyebrowPill className="mb-5">HEALTHCARE &amp; HEALTHTECH</EyebrowPill>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0B0F19]">
                Healthcare software development{' '}
                <span className="serif-accent text-[1.08em]">for HealthTech companies.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4A5670]">
                Healthcare software rarely exists in isolation. Your product has to exchange data with other systems, support complex workflows and meet enterprise buyer expectations, without disrupting the people who depend on it. We engineer those connections and product capabilities.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  Discuss your HealthTech product
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/schedule-call"
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 px-6 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors"
                >
                  Book a call
                  <ArrowRight className="w-4 h-4 text-[#1C2BFF]" />
                </Link>
              </div>
            </div>
            <HeroDoodle className="mx-auto w-full max-w-md lg:max-w-none" />
          </div>

          <div className="mt-14 brand-card-glow rounded-3xl border border-gray-200/80 p-6 sm:p-8">
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B7891]">
              BUILT FOR INDEPENDENT HEALTHCARE SOFTWARE VENDORS
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {audiences.map((a) => (
                <span
                  key={a}
                  className="rounded-full border border-gray-200/80 bg-white px-4 py-2 text-sm font-semibold text-[#0B0F19]"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="bg-[#F2F5FC]/70 border-b border-gray-200/70 px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mb-12">
            <EyebrowPill className="mb-4">THE CHALLENGE</EyebrowPill>
            <ScrollRevealText
              text="Selling software into healthcare is an engineering problem."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pains.map(([title, text], i) => {
              const Doodle = PainDoodles[i];
              return (
                <div
                  key={title}
                  className="rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-6 transition-all duration-300 hover:border-[#1C2BFF]/50 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.24)]"
                >
                  <div className="mb-5 flex h-28 items-center justify-center rounded-2xl bg-[#F8FAFF] border border-gray-200/60">
                    <Doodle />
                  </div>
                  <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-[#0B0F19]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5670]">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="scroll-mt-24 px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <EyebrowPill className="mb-4">WHAT WE HELP BUILD</EyebrowPill>
            <ScrollRevealText
              text="Product engineering across the healthcare stack."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
              From the integration layer to the features your customers see.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(([title, text]) => (
              <div
                key={title}
                className="rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:border-[#1C2BFF]/50 hover:shadow-[0_18px_40px_-24px_rgba(28,43,255,0.2)]"
              >
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#1C2BFF]">
                  <Check className="w-4 h-4" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-tight text-[#0B0F19]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5670]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interoperability (Sleek High-Contrast Dark Band) */}
      <section className="relative overflow-hidden bg-[#0B0F19] text-white px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.65), transparent 70%)' }}
        />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 items-start relative z-10">
          <div className="lg:col-span-6">
            <EyebrowPill tone="dark" className="mb-4">INTEROPERABILITY</EyebrowPill>
            <ScrollRevealText
              text="Connected by standards, not by spreadsheets."
              dimOpacity={0.28}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
              The CMS Interoperability and Prior Authorization rule and ONC&apos;s updated FHIR implementation guides have made standards-based APIs a product requirement for many payer- and provider-connected companies. We build integrations that hold up against real vendor sandboxes and real customer data shapes.
            </p>
          </div>
          <div className="lg:col-span-6 grid content-start gap-3.5 sm:grid-cols-2">
            {standards.map((s) => (
              <div
                key={s}
                className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.06] p-5 transition-colors hover:border-[#5B7BFF]/60 hover:bg-white/[0.09]"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#1C2BFF]/20 text-[#7C97FF]">
                  <Check className="w-4 h-4" />
                </div>
                <span className="font-display font-bold text-white">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="max-w-3xl">
              <EyebrowPill className="mb-4">HEALTHCARE AI</EyebrowPill>
              <ScrollRevealText
                text="AI with people still accountable."
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
              />
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
                In healthcare, AI should not replace expert judgment. We build bounded workflows where the system drafts, classifies, retrieves or suggests, and an authorised person stays responsible for consequential decisions.
              </p>
            </div>
            <AiReviewDoodle className="mx-auto w-full max-w-sm" />
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {aiPrinciples.map(([title, text], idx) => (
              <div
                key={title}
                className="brand-card-glow rounded-3xl border border-gray-200/80 p-7"
              >
                <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
                  0{idx + 1} / PRINCIPLE
                </span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0B0F19]">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5670]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-[#F2F5FC]/70 border-y border-gray-200/70 px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl mb-12">
            <EyebrowPill className="mb-4">HOW WE WORK</EyebrowPill>
            <ScrollRevealText
              text="Start small, prove the hard part first."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([num, title, text], i) => {
              const Doodle = StepDoodles[i];
              return (
                <div
                  key={num}
                  className="flex flex-col rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-6 sm:p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-display text-3xl font-extrabold text-[#1C2BFF] tabular-nums">
                      {num}
                    </span>
                    <Doodle />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0B0F19]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5670]">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Published healthcare sub-pages */}
      {liveSolutions.length > 0 && (
        <section className="px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 max-w-3xl">
              <EyebrowPill className="mb-4">HEALTHCARE SOLUTIONS</EyebrowPill>
              <ScrollRevealText
                text="Explore by product type."
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {liveSolutions.map((s) => (
                <Link
                  key={s.slug}
                  href={live.get(s.slug)!}
                  className="group/card flex flex-col rounded-2xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1C2BFF]/60 hover:shadow-[0_18px_40px_-24px_rgba(28,43,255,0.24)]"
                >
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#0B0F19] group-hover/card:text-[#1C2BFF] transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5670]">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF]">
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Security callout (Sleek Dark Card) */}
      <section className="px-5 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#0B0F19] text-white border border-white/10 p-7 sm:p-10 shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)]">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <EyebrowPill tone="dark" className="mb-4">SECURITY &amp; PRIVACY</EyebrowPill>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
                Responsibilities agreed before any data moves.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                We plan access control, audit logging, encryption and data handling as part of the architecture, agree who is responsible for what during the workflow review, and build and test with synthetic data wherever we can.
              </p>
            </div>
            <Link
              href="/hipaa-compliance"
              className="group inline-flex items-center gap-2 self-start rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-6 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Healthcare data engineering
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start">
          <div>
            <EyebrowPill className="mb-4">COMMON QUESTIONS</EyebrowPill>
            <ScrollRevealText
              text="Questions about healthcare software."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base text-[#4A5670]">
              Something else?{' '}
              <Link className="font-semibold text-[#1C2BFF] hover:underline" href="/contact-us">
                Ask an engineer.
              </Link>
            </p>
          </div>
          <TemplateFaqList items={faqs} />
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-5 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <ScrollPanel tone="gradient" className="relative !px-8 py-12 sm:!px-14 sm:py-16">
            <div className="max-w-3xl relative z-10 pl-4 sm:pl-6">
              <EyebrowPill tone="dark" className="mb-4">SHOW US THE WORKFLOW</EyebrowPill>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                Tell us what your healthcare product needs next.
              </h2>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/90">
                An integration your customers keep asking for, an AI feature on the roadmap, or a module that needs modernising. Talk it through with an engineer and get a practical next step.
              </p>
              <ul className="mt-7 grid gap-2.5 text-sm text-white/95 sm:grid-cols-2">
                {[
                  'Senior engineering input from the first call',
                  'Fixed-scope sprint before a larger commitment',
                  'NDA available when needed',
                  'No obligation to proceed',
                ].map((item) => (
                  <li className="flex items-center gap-2.5" key={item}>
                    <Check className="w-4 h-4 shrink-0 text-white" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact-us"
                  className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#EEF2FF] px-7 py-3.5 text-sm font-semibold text-[#1C2BFF] transition-colors"
                >
                  Discuss your HealthTech product
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/schedule-call"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  Book a call
                </Link>
              </div>
            </div>
            <ConversationDoodle className="pointer-events-none absolute bottom-10 right-10 hidden w-64 lg:block xl:w-72" />
          </ScrollPanel>
        </div>
      </section>
    </main>
  );
}
