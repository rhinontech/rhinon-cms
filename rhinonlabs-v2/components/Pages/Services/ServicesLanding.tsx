import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { LeadLink } from '@/components/lead/LeadLink';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { HubHero } from '@/components/hubs/HubHero';
import HubCategories from '@/components/hubs/HubCategories';
import { HubWaysToStart, type HubStart } from '@/components/hubs/HubWaysToStart';
import { HubCtaDoodles } from '@/components/hubs/HubCtaDoodles';
import type { CaseStudy } from '@/lib/api';

const waysToStart: HubStart[] = [
  { label: 'Have an idea', title: 'Discovery workshop', text: 'Scope, architecture and a clickable prototype before you commit to a build.', meta: 'Plan the build', href: '/services/discovery-workshop', icon: 'idea' },
  { label: 'Need a budget', title: 'AI cost estimate', text: 'Talk through your AI feature or product and get a practical scope and estimate.', meta: 'Estimate an AI build', href: '/ai-cost-calculator', icon: 'estimate' },
  { label: 'Ready to build', title: 'Fixed-scope product build', text: 'A launch-ready first version with scope, milestones and budget agreed up front.', meta: 'Get a fixed-price estimate', href: '/how-we-work/fixed-scope-development', icon: 'build' },
  { label: 'Need more hands', title: 'Dedicated developers', text: 'Senior engineers who join your team and work in your delivery rhythm.', meta: 'Hire developers', href: '/hire-developers', icon: 'team' },
];

const faqs = [
  ['What software development services does Rhinon Labs offer?', 'We build AI applications and agents, machine learning systems, mobile and web products, cloud platforms, and connected technology. We can take a product from early discovery through launch and ongoing support.'],
  ['How much do AI development services cost?', 'Cost depends on the data, integrations, security needs and production scope. We start with a short conversation, then provide a written scope, price and timeline before development begins.'],
  ['How much does a mobile or web app cost?', 'The range depends on product complexity, platforms and integrations. We can scope a focused first release and provide a fixed estimate before work starts.'],
  ['Do we own the code and intellectual property?', 'Yes. The project agreement defines ownership of the code and deliverables, and we work under NDA when requested.'],
  ['Can you work with our in-house team?', 'Yes. Our engineers can work alongside your team, follow your repository and delivery process, and coordinate in overlapping time zones.'],
  ['Do you build for regulated industries?', 'We design for the security and privacy requirements of your product, including healthcare and financial workflows. We agree on controls and responsibilities during scoping.'],
];

export default function ServicesLanding({ heading, caseStudies }: { heading: string; caseStudies: CaseStudy[] }) {
  return (
    <div className="overflow-x-clip bg-white text-[#0B0F19]">
      <HubHero
        hub="services"
        eyebrow="Product engineering services"
        heading={heading}
        intro="One senior team for AI, mobile, web, cloud and QA. Clear scope, a fixed price before the build, and ownership of the work we create together."
        primary={{ label: 'Get a fixed-price estimate', href: '/contact-us', cta: 'hub.services.hero', form: 'estimate' }}
        secondary={{ label: 'Browse all services', href: '#all' }}
        note="A senior engineer will follow up about your project."
      />

      <HubCategories
        hub="services"
        eyebrow="All services"
        title="Everything you need to build and grow."
        intro="Explore our services by what you need built. One senior team can design, build, launch and support your product, with clear ownership and a defined scope from the start."
      />

      <HubWaysToStart
        title="Not sure which service you need?"
        intro="Start with the next decision in front of you. We’ll help turn it into a clear plan and a practical next step."
        items={waysToStart}
      />

      <CaseStudies items={caseStudies} />

      <section className="bg-[#0B0F19] px-5 sm:px-8 py-16 text-white sm:py-24"><div className="mx-auto grid max-w-8xl gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Security and compliance</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Built for products that need trust.</h2><p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">We plan security, privacy and operational controls alongside product requirements, with the right people involved from discovery through delivery.</p></div><div className="grid gap-3 sm:grid-cols-2">{[['Security by design', 'Access controls, secure development and documented delivery practices.'], ['Healthcare', 'Plan for sensitive health data, audit trails and agreed clinical workflows.'], ['Privacy', 'Data handling, retention and residency considered at the architecture stage.'], ['IP ownership', 'Project deliverables and ownership documented in your agreement.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Check className="mb-4 text-[#2DD4BF]" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#A3B8CC]">{text}</p></div>)}</div></div></section>

      <section className="px-5 sm:px-8 py-16 sm:py-24"><div className="mx-auto grid max-w-8xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">FAQ</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Questions about our services.</h2><p className="mt-4 text-[#6B7891]">Have a question about a specific project? <LeadLink className="font-semibold text-[#002C70]" href="/contact-us" cta="hub.services.faq" form="question" interest="Our services">Talk with our team.</LeadLink></p></div><div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">{faqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<ChevronDown className="shrink-0 text-[#002C70] transition-transform group-open:rotate-180" size={18}/></summary><p className="max-w-3xl pt-3 pr-8 text-sm leading-7 text-[#6B7891]">{a}</p></details>)}</div></div></section>

      <ScrollPanel id="contact" tone="gradient" className="py-16 sm:py-24"><div className={PANEL_CONTAINER}><HubCtaDoodles /><div className="relative max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Let’s talk about your project</p><ScrollRevealText as="h2" text="Tell us what you’re building." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" /><p className="mt-4 max-w-2xl leading-7 text-white/85">Start with a conversation with a senior engineer. We’ll help clarify scope, approach, timing and cost so you can decide what to do next.</p><ul className="mt-6 grid gap-2 text-sm text-white/90 sm:grid-cols-2">{['A senior engineer involved from the start', 'A written scope and clear estimate', 'NDA available for confidential discussions', 'No obligation to proceed'].map((item) => <li className="flex items-center gap-2" key={item}><Check size={16}/>{item}</li>)}</ul><LeadLink href="/contact-us" cta="hub.services.contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#001F52] transition hover:bg-[#EEF1FF]">Discuss your project <ArrowUpRight size={17}/></LeadLink></div></div></ScrollPanel>
    </div>
  );
}
