import { contentPagePath } from "@/lib/contentPaths";
import keywordPages from "@/data/keywordPages.json";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import type { CaseStudy } from '@/lib/api';

type SolutionCard = { title: string; description: string; slug: string };
type SolutionGroup = { title: string; intro: string; items: SolutionCard[] };

const groups: SolutionGroup[] = [
  { title: 'AI automation for operations', intro: 'Agents and AI workflows that take repetitive work off your team, connected to the tools you already use.', items: [
    { title: 'Business process automation', description: 'Automate repetitive processes, from approvals to reporting.', slug: 'business-process-automation' },
    { title: 'AI workflow automation', description: 'Multi-step workflows across your apps, with people in control of important actions.', slug: 'ai-workflow-automation' },
    { title: 'Intelligent document processing', description: 'Turn invoices, forms and contracts into checked, structured data.', slug: 'intelligent-document-processing' },
    { title: 'AI voice agent', description: 'Voice agents that answer, qualify and book calls around the clock.', slug: 'ai-voice-agent' },
    { title: 'Ecommerce customer service automation', description: 'AI support for orders, returns and product questions.', slug: 'ecommerce-customer-service-automation' },
  ] },
  { title: 'AI for healthcare and regulated work', intro: 'AI that drafts and checks, with people reviewing outputs and an audit trail behind the work.', items: [
    { title: 'AI scribe for clinical documentation', description: 'Ambient AI that drafts clinical notes while clinicians focus on the patient.', slug: 'ai-scribe-clinical-documentation' },
    { title: 'Prior authorization automation', description: 'Collect clinical evidence, match payer rules and track each request.', slug: 'prior-authorization-automation' },
    { title: 'AI regulatory document generation', description: 'AI assisted drafting of regulatory and quality documents for review.', slug: 'ai-regulatory-document-generation' },
  ] },
  { title: 'AI for hiring and knowledge', intro: 'AI that screens, interviews and shares expert knowledge, so people can focus on decisions.', items: [
    { title: 'AI recruitment automation', description: 'Screen resumes and prepare structured shortlists for your hiring team.', slug: 'ai-recruitment-automation' },
    { title: 'AI interview automation', description: 'Run structured AI interviews with scored, reviewable reports.', slug: 'ai-interview-automation' },
    { title: 'AI mind cloning', description: 'Capture an expert’s knowledge in a searchable assistant, with clear boundaries.', slug: 'ai-mind-cloning' },
  ] },
  { title: 'Platforms you can launch', intro: 'Product foundations with the core workflows for payments, matching, feeds and subscriptions.', items: [
    { title: 'Marketplace app development', description: 'Two-sided marketplaces with listings, payments, reviews and payouts.', slug: 'marketplace-app-development' },
    { title: 'Social media app development', description: 'Feeds, profiles, messaging and moderation for online communities.', slug: 'social-media-app-development' },
    { title: 'On-demand app development', description: 'Customer, provider and admin apps for services booked in minutes.', slug: 'on-demand-app-development' },
    { title: 'SaaS app development', description: 'Multi-tenant SaaS products with billing, roles and analytics.', slug: 'saas-app-development' },
  ] },
  { title: 'Business and enterprise software', intro: 'Custom systems that fit how your company works, from a focused first product to enterprise scale.', items: [
    { title: 'CRM software development', description: 'A custom CRM shaped around your sales process, data and integrations.', slug: 'crm-software-development' },
    { title: 'Enterprise software development', description: 'Secure, integrated systems for operations, finance and teams.', slug: 'enterprise-software-development' },
    { title: 'Startup app development', description: 'Take a product from idea through launch with an experienced engineering team.', slug: 'startup-app-development' },
    { title: 'Architecture as a service', description: 'Senior architecture guidance and reviews as your system grows.', slug: 'architecture-as-a-service' },
  ] },
];

const starts = [
  { label: 'Have a process in mind', title: 'Discovery workshop', text: 'Map the workflow, measure today’s effort and agree on a result to aim for.', meta: 'Scope the automation', href: '/contact-us' },
  { label: 'Need a budget', title: 'AI cost estimate', text: 'Get an indicative range for an AI automation, then review it with an engineer.', meta: 'Request an estimate', href: '/contact-us' },
  { label: 'Ready to build', title: 'AI Velocity Pods', text: 'A senior AI team works to a defined scope and ships measurable product increments.', meta: 'Discuss a pod', href: '/contact-us' },
  { label: 'Want a full product', title: 'Agentic products', text: 'Ask about purpose-built AI products and platforms from the RhinonLabs team.', meta: 'Explore product options', href: '/contact-us' },
];

const faq = [
  ['What AI solutions does RhinonLabs offer for business?', 'We build AI automations for operations, healthcare and regulated workflows, hiring and knowledge tools, and complete software platforms. We can scope a single workflow or a broader product.'],
  ['How much does AI automation cost?', 'The cost depends on integrations, data, security needs and workflow complexity. Our indicative range is $4,000 to $39,000 per automation; we confirm scope and price before work starts.'],
  ['How long does it take to automate a workflow?', 'A focused workflow can move quickly once access, requirements and approval rules are clear. We agree on milestones and a delivery plan during scoping.'],
  ['Will AI replace my team?', 'Our solutions are designed to help people with repetitive work and keep human review for important decisions and sensitive actions.'],
  ['Can AI work with the software we already use?', 'Yes. We scope connections to your existing tools and systems as part of the solution design.'],
  ['Is our data safe with AI automation?', 'We plan data access, retention, deployment and approval controls around your requirements. Sensitive workflows can be designed for your own cloud environment.'],
  ['Do you also build platforms like SaaS or marketplaces?', 'Yes. We design and build SaaS products, marketplaces, social platforms, on-demand apps and custom enterprise software.'],
];

export default function SolutionsLanding({ heading, solutions, caseStudies }: { heading: string; solutions: { slug: string; category: string; nav: string }[]; caseStudies: CaseStudy[] }) {
  const published = new Map(solutions.map((solution) => [solution.slug.toLowerCase(), solution]));

  return (
    <main className="overflow-hidden bg-white text-[#0B0F19]">
      <section className="relative isolate px-5 pb-14 pt-16 sm:pb-20 sm:pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_10%,rgba(91,123,255,0.17),transparent_45%),linear-gradient(180deg,#F7F9FF,white_80%)]" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDE4FF] bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]"><Sparkles size={14}/> AI solutions</span>
            <ScrollRevealText
              as="h1"
              text={heading}
              accentLastWord
              className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] text-[#0B0F19] sm:text-6xl lg:text-7xl"
            />
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4A5670]">AI that reads documents, answers calls, drafts clinical notes and supports hiring, alongside full platforms like SaaS and marketplaces. Start with a real business problem and a clearly scoped solution.</p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"><Link href="#all-solutions" className="inline-flex items-center gap-2 rounded-full bg-[#002C70] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-[#001F52]">Find the right solution <ArrowRight size={17}/></Link><span className="text-sm text-[#6B7891]">Talk with a senior AI engineer.</span></div>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#E3E8F2] bg-[#E3E8F2] sm:grid-cols-4">{[['4 to 10 wks', 'typical MVP build'], ['$23/hr', 'dedicated developers from'], ['100%', 'code and IP you own'], ['Weekly', 'demos on staging']].map(([value, label]) => <div key={label} className="bg-white px-5 py-6 sm:px-6"><p className="font-display text-3xl font-extrabold tracking-tight">{value}</p><p className="mt-1 text-sm text-[#6B7891]">{label}</p></div>)}</div>
        </div>
      </section>

      <section id="all-solutions" className="scroll-mt-24 px-5 py-16 sm:py-24"><div className="mx-auto max-w-7xl">
        <div className="mb-11 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">All solutions</p><h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">Choose the problem you need to solve.</h2><p className="mt-4 text-lg leading-7 text-[#4A5670]">Explore AI automations, healthcare workflows, launch-ready platforms and business software. We’ll help you find the right first step.</p><p className="mt-4 text-sm leading-7 text-[#6B7891]">Automation budgets vary with data, integrations and controls. Our current indicative range is $4,000–$39,000 per automation, with scope and price agreed before development.</p></div>
        <div className="space-y-6">{groups.map((group, index) => <section key={group.title} className="overflow-hidden rounded-3xl border border-[#E3E8F2] bg-white shadow-[0_12px_40px_-34px_rgba(11,15,25,0.35)]"><div className="border-b border-[#E3E8F2] bg-gradient-to-r from-[#F7F9FF] to-white p-6 sm:p-8"><span className="font-label text-xs text-[#002C70]">0{index + 1} / SOLUTION AREA</span><h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">{group.title}</h3><p className="mt-2 max-w-3xl leading-7 text-[#6B7891]">{group.intro}</p></div><div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">{group.items.map((item) => { const sol = published.get(item.slug.toLowerCase()) ?? solutions.find((candidate) => candidate.nav.toLowerCase() === item.title.toLowerCase()); const href = sol ? contentPagePath(sol.category, sol.slug) : '/contact-us'; return <Link href={href} key={item.title} className="group/card rounded-2xl border border-[#E8ECF4] bg-[#FAFBFF] p-5 transition hover:-translate-y-0.5 hover:border-[#AAB8FF] hover:bg-white hover:shadow-lg"><h4 className="font-display text-lg font-bold tracking-tight">{item.title}</h4><p className="mt-2 min-h-12 text-[15px] leading-6 text-[#5D6980]">{item.description}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#002C70]">{sol ? 'See the solution' : 'Discuss this solution'}<ChevronRight size={16} className="transition-transform group-hover/card:translate-x-1"/></span></Link>; })}</div></section>)}</div>
      </div></section>

      <section className="bg-[#F5F7FC] px-5 py-16 sm:py-24"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">Ways to start</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Not sure which solution fits?</h2><p className="mt-4 text-lg leading-7 text-[#4A5670]">Start with a workflow, a budget question or a product idea. We’ll help make the next step clear.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{starts.map((item) => <Link href={item.href} key={item.title} className="flex min-h-64 flex-col rounded-3xl border border-[#E3E8F2] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-[#002C70]">{item.label}</span><h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[#6B7891]">{item.text}</p><span className="mt-5 flex items-center justify-between border-t border-[#E3E8F2] pt-4 text-sm font-semibold">{item.meta}<ArrowRight size={16} className="text-[#002C70]"/></span></Link>)}</div></div></section>

      <CaseStudies items={caseStudies} />

      <section className="bg-[#0B0F19] px-5 py-16 text-white sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Responsible AI</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">AI your team can review and trust.</h2><p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">We design for real workflows: data access is scoped, important outputs can be reviewed, and operational requirements are agreed before launch.</p></div><div className="grid gap-3 sm:grid-cols-2">{[['Human review', 'Keep people involved in sensitive decisions and high-impact actions.'], ['Data protection', 'Plan access, retention and deployment around your data requirements.'], ['Auditability', 'Make decisions and workflow outcomes easier to trace.'], ['Full ownership', 'Project deliverables and ownership are documented in your agreement.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Check className="mb-4 text-[#2DD4BF]" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#A3B8CC]">{text}</p></div>)}</div></div></section>

      <section className="px-5 py-16 sm:py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">FAQ</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Questions about AI solutions.</h2><p className="mt-4 text-[#6B7891]">Need help matching a workflow to a solution? <Link className="font-semibold text-[#002C70]" href="/contact-us">Talk with our team.</Link></p></div><div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">{faq.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<ChevronRight className="shrink-0 text-[#002C70] transition-transform group-open:rotate-90" size={18}/></summary><p className="max-w-3xl pt-3 pr-8 text-[15px] leading-7 text-[#5D6980]">{answer}</p></details>)}</div></div></section>

      <ScrollPanel id="contact" tone="gradient" className="py-16 sm:py-24"><div className={PANEL_CONTAINER}><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Start with one workflow</p><ScrollRevealText as="h2" text="Tell us what you want to improve." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" /><p className="mt-4 max-w-2xl leading-7 text-white/90">Talk with a senior engineer about your goals, data and existing tools. We’ll help identify a useful first solution and outline its scope.</p><ul className="mt-6 grid gap-2 text-sm text-white/95 sm:grid-cols-2">{['Senior engineering input from the start', 'Scope and estimate before development', 'NDA available for confidential discussions', 'No obligation to proceed'].map((item) => <li className="flex items-center gap-2" key={item}><Check size={16}/>{item}</li>)}</ul><Link href="/contact-us" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#001F52] transition hover:bg-[#EEF1FF]">Discuss your solution <ArrowUpRight size={17}/></Link></div></div></ScrollPanel>
    </main>
  );
}
