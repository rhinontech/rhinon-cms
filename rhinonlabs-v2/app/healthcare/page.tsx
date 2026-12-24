import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import { ArrowRight, ArrowUpRight, Check, HeartPulse } from 'lucide-react';
import { fetchAllPublishedSolutions } from '@/lib/servicePages';
import { AiReviewDoodle, ConversationDoodle, HeroDoodle, PainDoodles, StepDoodles } from '@/components/doodles/HealthcareDoodles';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';

// Hand-written landing page. Only the "Healthcare solutions" links are live:
// a sub-page appears once it is published in the CMS, so nothing here 404s.
export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Healthcare Software Development for HealthTech Companies | Rhinon Labs',
  description:
    'Product engineering for HealthTech companies: FHIR and EHR integrations, healthcare SaaS features, revenue-cycle workflows and AI with human review.',
  alternates: { canonical: '/healthcare' },
};

const audiences = ['EHR-adjacent products', 'Revenue cycle', 'Payer platforms', 'Practice management', 'Care operations'];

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

const standards = ['HL7 FHIR R4', 'SMART on FHIR', 'HL7 v2', 'CDS Hooks', 'X12 EDI', 'OAuth 2.0 / OpenID Connect'];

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

/** Healthcare pages the CMS may publish. Listed here so the hub only links the live ones. */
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
  ['Who do you build healthcare software for?', 'Independent HealthTech companies: teams building EHR-adjacent, revenue-cycle, payer, practice-management and care-operations software. We work with your product and engineering team rather than replacing it.'],
  ['Do you work with FHIR and HL7?', 'Yes. We build FHIR R4 integrations, SMART on FHIR apps and HL7 v2 interfaces, and test them against vendor and public sandboxes before they touch production data.'],
  ['Can you integrate with Epic, Cerner (Oracle Health) or athenahealth?', 'We scope each EHR integration around the vendor’s APIs, app programme and your customers’ setup. Access requirements differ by vendor, so we confirm them during the workflow review.'],
  ['How do you handle HIPAA and patient data?', 'We agree security, privacy and compliance responsibilities with you before any work starts, and design access, logging and data handling around them. Where possible we build and test with synthetic data. Read more on our healthcare data engineering page.'],
  ['How do you add AI to a healthcare product safely?', 'We keep AI to bounded tasks such as drafting, extracting or suggesting, and keep an authorised person responsible for any decision with clinical, financial or coverage impact.'],
  ['How much does healthcare software development cost?', 'It depends on scope, integrations and security requirements. Most engagements start with a short fixed-scope sprint, so you get a working result and a written estimate for the rest.'],
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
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
    <main className="overflow-hidden bg-white text-[#0B0F19]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative isolate px-5 pb-14 pt-16 sm:pb-20 sm:pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_10%,rgba(45,212,191,0.16),transparent_45%),radial-gradient(ellipse_at_20%_0%,rgba(91,123,255,0.14),transparent_40%),linear-gradient(180deg,#F7F9FF,white_80%)]" />
        <div className="mx-auto max-w-8xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDE4FF] bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              <HeartPulse size={14} /> Healthcare &amp; HealthTech
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] sm:text-6xl">
              Healthcare software development <span className="text-[#002C70]">for HealthTech companies.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4A5670]">
              Healthcare software rarely exists in isolation. Your product has to exchange data with other systems, support complex workflows and meet enterprise buyer expectations, without disrupting the people who depend on it. We engineer those connections and product capabilities.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <LeadTrigger cta="hub.healthcare.hero" interest="HealthTech product" className="inline-flex items-center gap-2 rounded-full bg-[#002C70] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-[#001F52]">
                Discuss your HealthTech product <ArrowUpRight size={17} />
              </LeadTrigger>
              <LeadTrigger schedule cta="hub.healthcare.book-call" interest="HealthTech product" className="inline-flex items-center gap-2 rounded-full border border-[#D5DCEB] bg-white px-6 py-3.5 font-semibold text-[#0B0F19] transition hover:border-[#AAB8FF]">
                Book a call <ArrowRight size={17} />
              </LeadTrigger>
            </div>
          </div>
          <HeroDoodle className="mx-auto w-full max-w-md lg:max-w-none" />
          </div>
          <div className="mt-14 rounded-3xl border border-[#E3E8F2] bg-white/80 p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B7891]">Built for independent healthcare software vendors</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {audiences.map((a) => (
                <span key={a} className="rounded-full border border-[#E3E8F2] bg-[#F7F9FF] px-4 py-2 text-sm font-semibold text-[#2A3550]">{a}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problems */}
      <section className="bg-[#F5F7FC] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-8xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">The challenge</p>
            <ScrollRevealText as="h2" text="Selling software into healthcare is an engineering problem." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pains.map(([title, text], i) => {
              const Doodle = PainDoodles[i];
              return (
              <div key={title} className="rounded-3xl border border-[#E3E8F2] bg-white p-6">
                <div className="mb-5 flex h-28 items-center justify-center rounded-2xl bg-[#F7F9FF]"><Doodle /></div>
                <span className="font-label text-xs text-[#002C70]">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#5D6980]">{text}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section id="capabilities" className="scroll-mt-24 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-8xl">
          <div className="mb-11 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">What we help build</p>
            <ScrollRevealText as="h2" text="Product engineering across the healthcare stack." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" />
            <p className="mt-4 text-lg leading-7 text-[#4A5670]">From the integration layer to the features your customers see.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-[#E8ECF4] bg-[#FAFBFF] p-6">
                <Check className="mb-4 text-[#002C70]" size={19} />
                <h3 className="font-display text-lg font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[#5D6980]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interoperability */}
      <section className="bg-[#0B0F19] px-5 py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-8xl gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Interoperability</p>
            <ScrollRevealText as="h2" text="Connected by standards, not by spreadsheets." className="mt-3 font-display text-3xl font-bold sm:text-5xl" />
            <p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">
              The CMS Interoperability and Prior Authorization rule and ONC’s updated FHIR implementation guides have made standards-based APIs a product requirement for many payer- and provider-connected companies. We build integrations that hold up against real vendor sandboxes and real customer data shapes.
            </p>
          </div>
          <div className="grid content-start gap-3 sm:grid-cols-2">
            {standards.map((s) => (
              <div key={s} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <Check className="shrink-0 text-[#2DD4BF]" size={19} />
                <span className="font-semibold">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI */}
      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-8xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">Healthcare AI</p>
            <ScrollRevealText as="h2" text="AI with people still accountable." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" />
            <p className="mt-4 text-lg leading-7 text-[#4A5670]">
              In healthcare, AI should not replace expert judgment. We build bounded workflows where the system drafts, classifies, retrieves or suggests, and an authorised person stays responsible for consequential decisions.
            </p>
          </div>
          <AiReviewDoodle className="mx-auto w-full max-w-sm" />
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {aiPrinciples.map(([title, text]) => (
              <div key={title} className="rounded-3xl border border-[#E3E8F2] bg-gradient-to-b from-[#F7F9FF] to-white p-6">
                <h3 className="font-display text-xl font-bold tracking-tight">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[#5D6980]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-[#F5F7FC] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-8xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">How we work</p>
            <ScrollRevealText as="h2" text="Start small, prove the hard part first." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([num, title, text], i) => {
              const Doodle = StepDoodles[i];
              return (
              <div key={num} className="flex flex-col rounded-3xl border border-[#E3E8F2] bg-white p-6">
                <div className="flex items-start justify-between"><span className="font-display text-3xl font-extrabold text-[#002C70]">{num}</span><Doodle /></div>
                <h3 className="mt-4 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6B7891]">{text}</p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Published healthcare sub-pages */}
      {liveSolutions.length > 0 && (
        <section className="px-5 py-16 sm:py-24">
          <div className="mx-auto max-w-8xl">
            <div className="mb-11 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">Healthcare solutions</p>
              <ScrollRevealText as="h2" text="Explore by product type." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" />
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {liveSolutions.map((s) => (
                <Link key={s.slug} href={live.get(s.slug)!} className="group/card rounded-2xl border border-[#E8ECF4] bg-[#FAFBFF] p-5 transition hover:-translate-y-0.5 hover:border-[#AAB8FF] hover:bg-white hover:shadow-lg">
                  <h3 className="font-display text-lg font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-[#5D6980]">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#002C70]">
                    Learn more <ArrowRight size={15} className="transition-transform group-hover/card:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Security */}
      <section className="px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-8xl rounded-3xl border border-[#E3E8F2] bg-white p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">Security and privacy</p>
              <ScrollRevealText as="h2" text="Responsibilities agreed before any data moves." className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-4xl" />
              <p className="mt-4 leading-7 text-[#5D6980]">
                We plan access control, audit logging, encryption and data handling as part of the architecture, agree who is responsible for what during the workflow review, and build and test with synthetic data wherever we can.
              </p>
            </div>
            <Link href="/hipaa-compliance" className="inline-flex items-center gap-2 self-start rounded-full border border-[#D5DCEB] px-5 py-3 text-sm font-semibold transition hover:border-[#AAB8FF]">
              Healthcare data engineering <ArrowRight size={16} className="text-[#002C70]" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 pb-16 sm:pb-24">
        <div className="mx-auto grid max-w-8xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">FAQ</p>
            <ScrollRevealText as="h2" text="Questions about healthcare software." className="mt-3 font-display text-3xl font-bold sm:text-5xl" />
            <p className="mt-4 text-[#6B7891]">
              Something else? <LeadTrigger form="question" cta="hub.healthcare.faq" interest="Healthcare software" className="font-semibold text-[#002C70]">Ask an engineer.</LeadTrigger>
            </p>
          </div>
          <div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {question}
                  <ArrowRight className="shrink-0 text-[#002C70] transition-transform group-open:rotate-90" size={17} />
                </summary>
                <p className="max-w-3xl pt-3 pr-8 text-[15px] leading-7 text-[#5D6980]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <ScrollPanel id="contact" tone="gradient" className="py-16 sm:py-24">
        <div className={`${PANEL_CONTAINER} relative`}>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Show us the workflow</p>
            <ScrollRevealText as="h2" text="Tell us what your healthcare product needs next." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" />
            <p className="mt-4 max-w-2xl leading-7 text-white/90">
              An integration your customers keep asking for, an AI feature on the roadmap, or a module that needs modernising. Talk it through with an engineer and get a practical next step.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-white/95 sm:grid-cols-2">
              {['Senior engineering input from the first call', 'Fixed-scope sprint before a larger commitment', 'NDA available when needed', 'No obligation to proceed'].map((item) => (
                <li className="flex items-center gap-2" key={item}><Check size={16} />{item}</li>
              ))}
            </ul>
            <LeadTrigger cta="hub.healthcare.contact" interest="HealthTech product" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#001F52] transition hover:bg-[#EEF1FF]">
              Discuss your HealthTech product <ArrowUpRight size={17} />
            </LeadTrigger>
          </div>
          <ConversationDoodle className="pointer-events-none absolute bottom-0 right-10 hidden w-64 lg:block xl:w-72" />
        </div>
      </ScrollPanel>
      {/* Breathing room between the last panel and the footer */}
      <div aria-hidden="true" className="h-16 sm:h-24" />
    </main>
  );
}
