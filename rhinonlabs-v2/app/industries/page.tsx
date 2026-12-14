import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { ScrollPanel } from '@/components/motion/ScrollPanel';
import { TemplateFaqList } from '@/components/TemplateInteractiveUI';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { getCaseStudies } from '@/lib/api';
import { fetchAllPublishedIndustries } from '@/lib/servicePages';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Industries We Serve | RhinonLabs',
  description:
    'Software and AI built around the rules, systems and users of healthcare, finance, commerce, operations, education and more.',
};

const groups = [
  {
    title: 'Healthcare and life sciences',
    intro: 'Clinical, patient and payer software designed for privacy, interoperability and the workflows of care.',
    items: [
      ['Healthcare software development', 'Custom platforms for providers, payers and digital health companies.'],
      ['Healthcare app development', 'Secure, accessible apps for patients and clinicians.'],
      ['Healthcare AI solutions', 'AI for documentation, triage, prior authorization and care operations.'],
      ['EMR and EHR software development', 'Electronic health records built around clinical workflows.'],
      ['Telemedicine app development', 'Virtual visits, e-prescriptions and remote care tools.'],
      ['Medical device software development', 'Device software, companion apps and connected data systems.'],
    ],
  },
  {
    title: 'Finance, banking and insurance',
    intro: 'Secure, auditable software for money, risk and policies, with identity and access controls in mind.',
    items: [
      ['Financial software development', 'Fintech products for lending, payments, investing and personal finance.'],
      ['Banking software development', 'Digital banking, onboarding and core system integrations.'],
      ['Insurance software development', 'Policy administration, claims and underwriting tools.'],
    ],
  },
  {
    title: 'Retail, food and hospitality',
    intro: 'Customer apps and business systems built for busy storefronts, payments and fast-moving inventory.',
    items: [
      ['Retail and ecommerce app development', 'Online stores, loyalty and in-store apps for better customer experiences.'],
      ['Food delivery app development', 'Customer, restaurant and courier apps with live order tracking.'],
      ['Restaurant management software', 'Ordering, kitchen, table and inventory tools for restaurant teams.'],
    ],
  },
  {
    title: 'Logistics, industry and property',
    intro: 'Operations software that connects teams, equipment and field work, including when connectivity is limited.',
    items: [
      ['Logistics software development', 'Fleet, freight, dispatch and warehouse systems with live tracking.'],
      ['Manufacturing software development', 'Production, quality and maintenance tools connected to operations.'],
      ['Construction software development', 'Project, site and procurement tools for contractors and developers.'],
      ['Real estate app development', 'Listing, booking, property management and tenant apps.'],
      ['Agriculture software development', 'Farm management, crop data and supply chain tools for agritech.'],
      ['EV charging app development', 'Apps for discovering, booking and managing charging stations.'],
    ],
  },
  {
    title: 'Education, media and lifestyle',
    intro: 'Digital products designed for learning, entertainment and everyday engagement.',
    items: [
      ['eLearning app development', 'Courses, live classes and assessments for schools and edtech teams.'],
      ['Entertainment app development', 'Streaming, events and fan experiences with subscriptions and payments.'],
      ['eSports app development', 'Tournament, team management and live score platforms.'],
      ['News and magazine app development', 'Publishing apps with paywalls, alerts and personalized feeds.'],
      ['Fitness app development', 'Workout, coaching and wearable-connected apps.'],
      ['Travel tech app development', 'Booking, itinerary and travel operations tools.'],
    ],
  },
];

const starts = [
  ['Have an idea', 'Discovery workshop', 'Map users, sector requirements and existing systems before the build.', 'Plan the product'],
  ['Need a budget', 'Project estimate', 'Get a practical scope and estimate for your software or AI project.', 'Request an estimate'],
  ['Ready to build', 'MVP development', 'Launch a focused first version with an agreed scope and delivery plan.', 'Build the MVP'],
  ['Need more capacity', 'Hire developers', 'Add experienced engineers who can work with your in-house team.', 'Meet the team'],
];

const compliancePillars = [
  ['Healthcare workflows', 'Plan around sensitive information and relevant clinical integrations.'],
  ['Financial controls', 'Consider permissions, audit trails and data handling requirements.'],
  ['Privacy by design', 'Discuss data access, retention and deployment needs early.'],
  ['Clear ownership', 'Document project deliverables and ownership before development.'],
];

const faqs = [
  { q: 'Which industries does RhinonLabs build software for?', a: 'We work across healthcare, finance, retail, food, logistics, manufacturing, property, education, media and lifestyle. Tell us about your sector and we can discuss relevant experience.' },
  { q: 'Do you have experience with regulated industries?', a: 'We design around the applicable requirements for your product and agree on security, privacy and compliance responsibilities during discovery.' },
  { q: 'Can you integrate with the systems our industry already uses?', a: 'Yes. We scope integrations with your existing platforms, data sources and operational tools as part of the solution design.' },
  { q: 'How much does industry-specific software cost?', a: 'It depends on scope, integrations, platforms and security needs. We provide a written estimate after understanding the product and requirements.' },
  { q: 'Can you add AI to an existing industry product?', a: 'Yes. We can assess a current product and identify practical AI opportunities, integration needs and human review points.' },
  { q: 'Do we own the code and deliverables?', a: 'Ownership and deliverables are set out in the project agreement, so responsibilities are clear before development begins.' },
];

export default async function IndustriesHubPage() {
  const [industries, caseStudies] = await Promise.all([
    fetchAllPublishedIndustries(),
    getCaseStudies().catch(() => []),
  ]);
  const publishedByName = new Map(industries.map((industry) => [industry.nav.toLowerCase(), industry]));

  return (
    <main className="overflow-hidden text-[#0B0F19]">
      {/* Hero */}
      <section className="relative pt-14 sm:pt-20 pb-16 sm:pb-24 px-5 sm:px-6 lg:px-8 border-b border-gray-200/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] -z-10"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 72% 0%, rgba(28,43,255,0.09) 0%, transparent 62%)',
          }}
        />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <EyebrowPill className="mb-5">INDUSTRIES WE SERVE</EyebrowPill>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0B0F19]">
              Software and AI{' '}
              <span className="serif-accent text-[1.08em]">built for your industry.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#4A5670]">
              Software shaped around the rules, systems and people in your sector. We bring product engineering and AI together, with scope and delivery agreed up front.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                Talk to an industry expert
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="#all-industries"
                className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 px-6 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors"
              >
                Explore sectors
                <ArrowRight className="w-4 h-4 text-[#1C2BFF]" />
              </Link>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              ['320+', 'products launched'],
              ['80+', 'senior engineers'],
              ['22+', 'countries served'],
              ['96%', 'client retention'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="brand-card-glow rounded-3xl border border-gray-200/80 p-6"
              >
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F19] tabular-nums">
                  {value}
                </p>
                <p className="mt-1.5 text-sm text-[#6B7891]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All industries */}
      <section id="all-industries" className="scroll-mt-24 px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <EyebrowPill className="mb-4">ALL INDUSTRIES</EyebrowPill>
            <ScrollRevealText
              text="Sector knowledge meets product engineering."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
              Explore the industries we support and the products we build for them.
            </p>
          </div>

          <div className="space-y-6">
            {groups.map((group, i) => (
              <section
                key={group.title}
                className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm"
              >
                <div className="border-b border-gray-200/70 bg-[#F8FAFF]/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                  <div>
                    <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
                      0{i + 1} / INDUSTRY GROUP
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                      {group.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#4A5670]">
                      {group.intro}
                    </p>
                  </div>
                  {i === 0 && (
                    <Link
                      href="/healthcare"
                      className="group inline-flex items-center gap-1.5 shrink-0 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                    >
                      Explore healthcare hub
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}
                </div>
                <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3 bg-white">
                  {group.items.map(([title, description]) => {
                    const industry =
                      publishedByName.get(title.toLowerCase()) ??
                      industries.find((item) =>
                        item.nav.toLowerCase().includes(title.split(' ')[0].toLowerCase())
                      );
                    return (
                      <Link
                        href={industry ? `/${industry.slug}` : '/contact-us'}
                        key={title}
                        className="group/card flex flex-col rounded-2xl border border-gray-200/80 bg-[#F8FAFF]/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1C2BFF]/60 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(28,43,255,0.24)]"
                      >
                        <h4 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B0F19] group-hover/card:text-[#1C2BFF] transition-colors">
                          {title}
                        </h4>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5670]">
                          {description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF]">
                          {industry ? 'See the industry page' : 'Discuss your industry'}
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to start */}
      <section className="bg-[#F2F5FC]/70 border-y border-gray-200/70 px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-12">
            <EyebrowPill className="mb-4">WAYS TO START</EyebrowPill>
            <ScrollRevealText
              text="Not sure where your project fits?"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
              Start with a clear plan, an estimate or a focused first release.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {starts.map(([label, title, text, meta]) => (
              <Link
                href="/contact-us"
                key={title}
                className="group flex min-h-64 flex-col rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-7 transition-all duration-300 hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)]"
              >
                <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
                  {label}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0B0F19] group-hover:text-[#1C2BFF] transition-colors">
                  {title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5670]">
                  {text}
                </p>
                <span className="mt-6 flex items-center justify-between border-t border-gray-200/70 pt-4 text-sm font-semibold text-[#0B0F19]">
                  {meta}
                  <ArrowUpRight className="w-4 h-4 text-[#1C2BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CaseStudies items={caseStudies} />

      {/* Security & Compliance (Sleek High-Contrast Dark Band) */}
      <section className="relative overflow-hidden bg-[#0B0F19] text-white px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.65), transparent 70%)' }}
        />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 items-start relative z-10">
          <div className="lg:col-span-5">
            <EyebrowPill tone="dark" className="mb-4">
              SECURITY &amp; COMPLIANCE
            </EyebrowPill>
            <ScrollRevealText
              text="Built with sector requirements in mind."
              dimOpacity={0.28}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
              We consider privacy, access, auditability and integration needs as part of product discovery and architecture.
            </p>
          </div>
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {compliancePillars.map(([title, text]) => (
              <div
                key={title}
                className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-7 transition-colors hover:border-[#5B7BFF]/60 hover:bg-white/[0.09]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1C2BFF]/20 text-[#7C97FF]">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] items-start">
          <div>
            <EyebrowPill className="mb-4">COMMON QUESTIONS</EyebrowPill>
            <ScrollRevealText
              text="Questions about industry software."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base text-[#4A5670]">
              Don&apos;t see your sector?{' '}
              <Link className="font-semibold text-[#1C2BFF] hover:underline" href="/contact-us">
                Tell us about it.
              </Link>
            </p>
          </div>
          <TemplateFaqList items={faqs} />
        </div>
      </section>

      {/* Conversion Banner */}
      <section id="contact" className="px-5 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <ScrollPanel tone="gradient" className="!px-8 py-12 sm:!px-14 sm:py-16">
            <div className="max-w-3xl pl-4 sm:pl-6">
              <EyebrowPill tone="dark" className="mb-4">START A CONVERSATION</EyebrowPill>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                Tell us what your industry needs.
              </h2>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/90">
                Talk with an engineer about your users, systems and sector requirements. We&apos;ll help outline a practical approach and next steps.
              </p>
              <ul className="mt-7 grid gap-2.5 text-sm text-white/95 sm:grid-cols-2">
                {[
                  'Experienced engineering input',
                  'Scope and estimate before development',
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
                  Discuss your project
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
          </ScrollPanel>
        </div>
      </section>
    </main>
  );
}
