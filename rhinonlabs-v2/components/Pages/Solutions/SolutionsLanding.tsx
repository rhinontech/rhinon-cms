import { ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { ScrollPanel } from '@/components/motion/ScrollPanel';
import { TemplateFaqList } from '@/components/TemplateInteractiveUI';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import type { CaseStudy } from '@/lib/api';

type SolutionCard = { title: string; description: string; slug: string };
type SolutionGroup = { title: string; intro: string; items: SolutionCard[] };

const groups: SolutionGroup[] = [
  {
    title: 'AI automation for operations',
    intro: 'Agents and AI workflows that take repetitive work off your team, connected to the tools you already use.',
    items: [
      { title: 'Business process automation', description: 'Automate repetitive processes, from approvals to reporting.', slug: 'business-process-automation' },
      { title: 'AI workflow automation', description: 'Multi-step workflows across your apps, with people in control of important actions.', slug: 'ai-workflow-automation' },
      { title: 'Intelligent document processing', description: 'Turn invoices, forms and contracts into checked, structured data.', slug: 'intelligent-document-processing' },
      { title: 'AI voice agent', description: 'Voice agents that answer, qualify and book calls around the clock.', slug: 'ai-voice-agent' },
      { title: 'Ecommerce customer service automation', description: 'AI support for orders, returns and product questions.', slug: 'ecommerce-customer-service-automation' },
    ],
  },
  {
    title: 'AI for healthcare and regulated work',
    intro: 'AI that drafts and checks, with people reviewing outputs and an audit trail behind the work.',
    items: [
      { title: 'AI scribe for clinical documentation', description: 'Ambient AI that drafts clinical notes while clinicians focus on the patient.', slug: 'ai-scribe-clinical-documentation' },
      { title: 'Prior authorization automation', description: 'Collect clinical evidence, match payer rules and track each request.', slug: 'prior-authorization-automation' },
      { title: 'AI regulatory document generation', description: 'AI assisted drafting of regulatory and quality documents for review.', slug: 'ai-regulatory-document-generation' },
    ],
  },
  {
    title: 'AI for hiring and knowledge',
    intro: 'AI that screens, interviews and shares expert knowledge, so people can focus on decisions.',
    items: [
      { title: 'AI recruitment automation', description: 'Screen resumes and prepare structured shortlists for your hiring team.', slug: 'ai-recruitment-automation' },
      { title: 'AI interview automation', description: 'Run structured AI interviews with scored, reviewable reports.', slug: 'ai-interview-automation' },
      { title: 'AI mind cloning', description: 'Capture an expert’s knowledge in a searchable assistant, with clear boundaries.', slug: 'ai-mind-cloning' },
    ],
  },
  {
    title: 'Platforms you can launch',
    intro: 'Product foundations with the core workflows for payments, matching, feeds and subscriptions.',
    items: [
      { title: 'Marketplace app development', description: 'Two-sided marketplaces with listings, payments, reviews and payouts.', slug: 'marketplace-app-development' },
      { title: 'Social media app development', description: 'Feeds, profiles, messaging and moderation for online communities.', slug: 'social-media-app-development' },
      { title: 'On-demand app development', description: 'Customer, provider and admin apps for services booked in minutes.', slug: 'on-demand-app-development' },
      { title: 'SaaS app development', description: 'Multi-tenant SaaS products with billing, roles and analytics.', slug: 'saas-app-development' },
    ],
  },
  {
    title: 'Business and enterprise software',
    intro: 'Custom systems that fit how your company works, from a focused first product to enterprise scale.',
    items: [
      { title: 'CRM software development', description: 'A custom CRM shaped around your sales process, data and integrations.', slug: 'crm-software-development' },
      { title: 'Enterprise software development', description: 'Secure, integrated systems for operations, finance and teams.', slug: 'enterprise-software-development' },
      { title: 'Startup app development', description: 'Take a product from idea through launch with an experienced engineering team.', slug: 'startup-app-development' },
      { title: 'Architecture as a service', description: 'Senior architecture guidance and reviews as your system grows.', slug: 'architecture-as-a-service' },
    ],
  },
];

const starts = [
  { label: 'Have a process in mind', title: 'Discovery workshop', text: 'Map the workflow, measure today’s effort and agree on a result to aim for.', meta: 'Scope the automation', href: '/contact-us' },
  { label: 'Need a budget', title: 'AI cost estimate', text: 'Get an indicative range for an AI automation, then review it with an engineer.', meta: 'Request an estimate', href: '/contact-us' },
  { label: 'Ready to build', title: 'AI Velocity Pods', text: 'A senior AI team works to a defined scope and ships measurable product increments.', meta: 'Discuss a pod', href: '/contact-us' },
  { label: 'Want a full product', title: 'Agentic products', text: 'Ask about purpose-built AI products and platforms from the RhinonLabs team.', meta: 'Explore product options', href: '/contact-us' },
];

const responsibleAiPillars = [
  ['Human review', 'Keep people involved in sensitive decisions and high-impact actions.'],
  ['Data protection', 'Plan access, retention and deployment around your data requirements.'],
  ['Auditability', 'Make decisions and workflow outcomes easier to trace.'],
  ['Full ownership', 'Project deliverables and ownership are documented in your agreement.'],
];

const faq = [
  { q: 'What AI solutions does RhinonLabs offer for business?', a: 'We build AI automations for operations, healthcare and regulated workflows, hiring and knowledge tools, and complete software platforms. We can scope a single workflow or a broader product.' },
  { q: 'How much does AI automation cost?', a: 'The cost depends on integrations, data, security needs and workflow complexity. Our indicative range is $4,000 to $39,000 per automation; we confirm scope and price before work starts.' },
  { q: 'How long does it take to automate a workflow?', a: 'A focused workflow can move quickly once access, requirements and approval rules are clear. We agree on milestones and a delivery plan during scoping.' },
  { q: 'Will AI replace my team?', a: 'Our solutions are designed to help people with repetitive work and keep human review for important decisions and sensitive actions.' },
  { q: 'Can AI work with the software we already use?', a: 'Yes. We scope connections to your existing tools and systems as part of the solution design.' },
  { q: 'Is our data safe with AI automation?', a: 'We plan data access, retention, deployment and approval controls around your requirements. Sensitive workflows can be designed for your own cloud environment.' },
  { q: 'Do you also build platforms like SaaS or marketplaces?', a: 'Yes. We design and build SaaS products, marketplaces, social platforms, on-demand apps and custom enterprise software.' },
];

export default function SolutionsLanding({
  solutions,
  caseStudies,
}: {
  solutions: { slug: string; category: string; nav: string }[];
  caseStudies: CaseStudy[];
}) {
  const published = new Map(solutions.map((solution) => [solution.slug.toLowerCase(), solution]));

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
            <EyebrowPill className="mb-5">AI SOLUTIONS</EyebrowPill>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0B0F19]">
              AI solutions and automation{' '}
              <span className="serif-accent text-[1.08em]">for business.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#4A5670]">
              AI that reads documents, answers calls, drafts clinical notes and supports hiring, alongside full platforms like SaaS and marketplaces. Start with a real business problem and a clearly scoped solution.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="#all-solutions"
                className="group inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                Find the right solution
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 px-6 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors"
              >
                Talk with a senior AI engineer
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

      {/* All solutions */}
      <section id="all-solutions" className="scroll-mt-24 px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <EyebrowPill className="mb-4">ALL SOLUTIONS</EyebrowPill>
            <ScrollRevealText
              text="Choose the problem you need to solve."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
              Explore AI automations, healthcare workflows, launch-ready platforms and business software. Automation budgets vary with data, integrations and controls — our indicative range is $4,000–$39,000 per automation, with scope and price agreed before development.
            </p>
          </div>

          <div className="space-y-6">
            {groups.map((group, index) => (
              <section
                key={group.title}
                className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm"
              >
                <div className="border-b border-gray-200/70 bg-[#F8FAFF]/80 p-6 sm:p-8">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
                    0{index + 1} / SOLUTION AREA
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                    {group.title}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm sm:text-base leading-relaxed text-[#4A5670]">
                    {group.intro}
                  </p>
                </div>
                <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3 bg-white">
                  {group.items.map((item) => {
                    const sol =
                      published.get(item.slug.toLowerCase()) ??
                      solutions.find((candidate) => candidate.nav.toLowerCase() === item.title.toLowerCase());
                    const href = sol ? `/${sol.slug}` : '/contact-us';
                    return (
                      <Link
                        href={href}
                        key={item.title}
                        className="group/card flex flex-col rounded-2xl border border-gray-200/80 bg-[#F8FAFF]/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1C2BFF]/60 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(28,43,255,0.24)]"
                      >
                        <h4 className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B0F19] group-hover/card:text-[#1C2BFF] transition-colors">
                          {item.title}
                        </h4>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5670]">
                          {item.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1C2BFF]">
                          {sol ? 'See the solution' : 'Discuss this solution'}
                          <ChevronRight className="w-4 h-4 transition-transform group-hover/card:translate-x-1" />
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
              text="Not sure which solution fits?"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
              Start with a workflow, a budget question or a product idea. We&apos;ll help make the next step clear.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {starts.map((item) => (
              <Link
                href={item.href}
                key={item.title}
                className="group flex min-h-64 flex-col rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-7 transition-all duration-300 hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)]"
              >
                <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
                  {item.label}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0B0F19] group-hover:text-[#1C2BFF] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5670]">
                  {item.text}
                </p>
                <span className="mt-6 flex items-center justify-between border-t border-gray-200/70 pt-4 text-sm font-semibold text-[#0B0F19]">
                  {item.meta}
                  <ArrowUpRight className="w-4 h-4 text-[#1C2BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CaseStudies items={caseStudies} />

      {/* Responsible AI (Sleek High-Contrast Dark Band) */}
      <section className="relative overflow-hidden bg-[#0B0F19] text-white px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[440px] w-[440px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.65), transparent 70%)' }}
        />
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 items-start relative z-10">
          <div className="lg:col-span-5">
            <EyebrowPill tone="dark" className="mb-4">RESPONSIBLE AI</EyebrowPill>
            <ScrollRevealText
              text="AI your team can review and trust."
              dimOpacity={0.28}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
              We design for real workflows: data access is scoped, important outputs can be reviewed, and operational requirements are agreed before launch.
            </p>
          </div>
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {responsibleAiPillars.map(([title, text]) => (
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
              text="Questions about AI solutions."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base text-[#4A5670]">
              Need help matching a workflow to a solution?{' '}
              <Link className="font-semibold text-[#1C2BFF] hover:underline" href="/contact-us">
                Talk with our team.
              </Link>
            </p>
          </div>
          <TemplateFaqList items={faq} />
        </div>
      </section>

      {/* Conversion Banner */}
      <section id="contact" className="px-5 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <ScrollPanel tone="gradient" className="!px-8 py-12 sm:!px-14 sm:py-16">
            <div className="max-w-3xl pl-4 sm:pl-6">
              <EyebrowPill tone="dark" className="mb-4">START WITH ONE WORKFLOW</EyebrowPill>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                Tell us what you want to improve.
              </h2>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/90">
                Talk with a senior engineer about your goals, data and existing tools. We&apos;ll help identify a useful first solution and outline its scope.
              </p>
              <ul className="mt-7 grid gap-2.5 text-sm text-white/95 sm:grid-cols-2">
                {[
                  'Senior engineering input from the start',
                  'Scope and estimate before development',
                  'NDA available for confidential discussions',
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
                  Discuss your solution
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
