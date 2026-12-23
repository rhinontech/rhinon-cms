import { ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { LeadLink } from '@/components/lead/LeadLink';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { HubHero } from '@/components/hubs/HubHero';
import HubCategories from '@/components/hubs/HubCategories';
import { HubWaysToStart, type HubStart } from '@/components/hubs/HubWaysToStart';
import { HubCtaDoodles } from '@/components/hubs/HubCtaDoodles';
import type { CaseStudy } from '@/lib/api';

const starts: HubStart[] = [
  { label: 'Have a process in mind', title: 'Discovery workshop', text: 'Map the workflow, measure today’s effort and agree on a result to aim for.', meta: 'Scope the automation', href: '/services/discovery-workshop', icon: 'idea' },
  { label: 'Need a budget', title: 'AI cost estimate', text: 'Get an indicative range for an AI automation, then review it with an engineer.', meta: 'Request an estimate', href: '/ai-cost-calculator', icon: 'estimate' },
  { label: 'Ready to build', title: 'AI Velocity Pods', text: 'A senior AI team works to a defined scope and ships measurable product increments.', meta: 'See how we work', href: '/how-we-work', icon: 'team' },
  { label: 'Want a full product', title: 'Agentic products', text: 'Ask about purpose-built AI products and platforms from the Rhinon Labs team.', meta: 'Explore product options', href: '/ai-platforms', icon: 'build' },
];

const faq = [
  ['What AI solutions does Rhinon Labs offer for business?', 'We build AI automations for operations, healthcare and regulated workflows, hiring and knowledge tools, and complete software platforms. We can scope a single workflow or a broader product.'],
  ['How much does AI automation cost?', 'The cost depends on integrations, data, security needs and workflow complexity. Our indicative range is $4,000 to $39,000 per automation; we confirm scope and price before work starts.'],
  ['How long does it take to automate a workflow?', 'A focused workflow can move quickly once access, requirements and approval rules are clear. We agree on milestones and a delivery plan during scoping.'],
  ['Will AI replace my team?', 'Our solutions are designed to help people with repetitive work and keep human review for important decisions and sensitive actions.'],
  ['Can AI work with the software we already use?', 'Yes. We scope connections to your existing tools and systems as part of the solution design.'],
  ['Is our data safe with AI automation?', 'We plan data access, retention, deployment and approval controls around your requirements. Sensitive workflows can be designed for your own cloud environment.'],
  ['Do you also build platforms like SaaS or marketplaces?', 'Yes. We design and build SaaS products, marketplaces, social platforms, on-demand apps and custom enterprise software.'],
];

export default function SolutionsLanding({ heading, caseStudies }: { heading: string; caseStudies: CaseStudy[] }) {
  return (
    <div className="overflow-x-clip bg-white text-[#0B0F19]">
      <HubHero
        hub="solutions"
        eyebrow="Solutions by business problem"
        heading={heading}
        intro="AI that reads documents, answers calls, drafts clinical notes and supports hiring, alongside full platforms like SaaS and marketplaces. Start with a real business problem and a clearly scoped solution."
        primary={{ label: 'Discuss your solution', href: '/contact-us', cta: 'hub.solutions.hero' }}
        secondary={{ label: 'Browse all solutions', href: '#all' }}
        note="Talk with a senior AI engineer."
      />

      <HubCategories
        hub="solutions"
        eyebrow="All solutions"
        title="Choose the problem you need to solve."
        intro="Explore AI automations, launch-ready product types, healthcare workflows and operations tools. Automation budgets vary with data, integrations and controls: our current indicative range is $4,000–$39,000 per automation, with scope and price agreed before development."
      />

      <HubWaysToStart
        title="Not sure which solution fits?"
        intro="Start with a workflow, a budget question or a product idea. We’ll help make the next step clear."
        items={starts}
      />

      <CaseStudies items={caseStudies} />

      <section className="bg-[#0B0F19] px-5 sm:px-8 py-16 text-white sm:py-24"><div className="mx-auto grid max-w-8xl gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Responsible AI</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">AI your team can review and trust.</h2><p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">We design for real workflows: data access is scoped, important outputs can be reviewed, and operational requirements are agreed before launch.</p></div><div className="grid gap-3 sm:grid-cols-2">{[['Human review', 'Keep people involved in sensitive decisions and high-impact actions.'], ['Data protection', 'Plan access, retention and deployment around your data requirements.'], ['Auditability', 'Make decisions and workflow outcomes easier to trace.'], ['Full ownership', 'Project deliverables and ownership are documented in your agreement.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Check className="mb-4 text-[#2DD4BF]" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#A3B8CC]">{text}</p></div>)}</div></div></section>

      <section className="px-5 sm:px-8 py-16 sm:py-24"><div className="mx-auto grid max-w-8xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">FAQ</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Questions about AI solutions.</h2><p className="mt-4 text-[#6B7891]">Need help matching a workflow to a solution? <LeadLink className="font-semibold text-[#002C70]" href="/contact-us" cta="hub.solutions.faq" form="question" interest="Matching a workflow to a solution">Talk with our team.</LeadLink></p></div><div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">{faq.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<ChevronRight className="shrink-0 text-[#002C70] transition-transform group-open:rotate-90" size={18}/></summary><p className="max-w-3xl pt-3 pr-8 text-[15px] leading-7 text-[#5D6980]">{answer}</p></details>)}</div></div></section>

      <ScrollPanel id="contact" tone="gradient" className="py-16 sm:py-24"><div className={PANEL_CONTAINER}><HubCtaDoodles /><div className="relative max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Start with one workflow</p><ScrollRevealText as="h2" text="Tell us what you want to improve." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" /><p className="mt-4 max-w-2xl leading-7 text-white/90">Talk with a senior engineer about your goals, data and existing tools. We’ll help identify a useful first solution and outline its scope.</p><ul className="mt-6 grid gap-2 text-sm text-white/95 sm:grid-cols-2">{['Senior engineering input from the start', 'Scope and estimate before development', 'NDA available for confidential discussions', 'No obligation to proceed'].map((item) => <li className="flex items-center gap-2" key={item}><Check size={16}/>{item}</li>)}</ul><LeadLink href="/contact-us" cta="hub.solutions.contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#001F52] transition hover:bg-[#EEF1FF]">Discuss your solution <ArrowUpRight size={17}/></LeadLink></div></div></ScrollPanel>
    </div>
  );
}
