import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import { LeadLink } from '@/components/lead/LeadLink';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { HubHero } from '@/components/hubs/HubHero';
import HubCategories from '@/components/hubs/HubCategories';
import { HubWaysToStart, type HubStart } from '@/components/hubs/HubWaysToStart';
import { HubCtaDoodles } from '@/components/hubs/HubCtaDoodles';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { getCaseStudies } from '@/lib/api';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';

export const revalidate = 300;

export const metadata: Metadata = {
  ...keywordMetadata("/industries"),
  description: 'Software and AI built around the rules, systems and users of healthcare, finance, commerce, operations, education and more.',
};


const starts: HubStart[] = [
  { label: 'Have an idea', title: 'Discovery workshop', text: 'Map users, sector requirements and existing systems before the build.', meta: 'Plan the product', href: '/services/discovery-workshop', icon: 'idea' },
  { label: 'Need a budget', title: 'Project estimate', text: 'Get a practical scope and estimate for your software or AI project.', meta: 'Request an estimate', href: '/contact-us', form: 'estimate', icon: 'estimate' },
  { label: 'Ready to build', title: 'MVP development', text: 'Launch a focused first version with an agreed scope and delivery plan.', meta: 'Build the MVP', href: '/services/mvp-development', icon: 'build' },
  { label: 'Need more capacity', title: 'Hire developers', text: 'Add experienced engineers who can work with your in-house team.', meta: 'Meet the team', href: '/hire-developers', icon: 'team' },
];

const faqs = [
  ['Which industries does Rhinon Labs build software for?', 'We work across healthcare, finance, retail, food, logistics, manufacturing, property, education, media and lifestyle. Tell us about your sector and we can discuss relevant experience.'],
  ['Do you have experience with regulated industries?', 'We design around the applicable requirements for your product and agree on security, privacy and compliance responsibilities during discovery.'],
  ['Can you integrate with the systems our industry already uses?', 'Yes. We scope integrations with your existing platforms, data sources and operational tools as part of the solution design.'],
  ['How much does industry-specific software cost?', 'It depends on scope, integrations, platforms and security needs. We provide a written estimate after understanding the product and requirements.'],
  ['Can you add AI to an existing industry product?', 'Yes. We can assess a current product and identify practical AI opportunities, integration needs and human review points.'],
  ['Do we own the code and deliverables?', 'Ownership and deliverables are set out in the project agreement, so responsibilities are clear before development begins.'],
];

export default async function IndustriesHubPage() {
  const caseStudies = await getCaseStudies().catch(() => []);

  return (
    <div className="overflow-x-clip bg-white text-[#0B0F19]">
      <HubHero
        hub="industries"
        eyebrow="Industries"
        heading={keywordPages["/industries"].heading}
        intro="Software shaped around the rules, systems and people in your sector. We bring product engineering and AI together, with scope and delivery agreed up front."
        primary={{ label: 'Talk to an industry expert', href: '/contact-us', cta: 'hub.industries.hero' }}
        secondary={{ label: 'Browse all industries', href: '#all' }}
        note="Speak directly with an engineer about your sector."
      />

      <HubCategories
        hub="industries"
        eyebrow="All industries"
        title="Find your sector."
        intro="Each page covers the users, systems and rules we plan around in that sector. Don’t see yours? Tell us about it on a call."
      />

      <HubWaysToStart title="Not sure where your project fits?" intro="Start with a clear plan, an estimate or a focused first release." items={starts} />

      <CaseStudies items={caseStudies}/>

      <section className="bg-[#0B0F19] px-5 sm:px-8 py-16 text-white sm:py-24"><div className="mx-auto grid max-w-8xl gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Security and compliance</p><ScrollRevealText as="h2" text="Built with sector requirements in mind." className="mt-3 font-display text-3xl font-bold sm:text-5xl" /><p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">We consider privacy, access, auditability and integration needs as part of product discovery and architecture.</p></div><div className="grid gap-3 sm:grid-cols-2">{[['Healthcare workflows', 'Plan around sensitive information and relevant clinical integrations.'], ['Financial controls', 'Consider permissions, audit trails and data handling requirements.'], ['Privacy by design', 'Discuss data access, retention and deployment needs early.'], ['Clear ownership', 'Document project deliverables and ownership before development.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Check className="mb-4 text-[#2DD4BF]" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#A3B8CC]">{text}</p></div>)}</div></div></section>

      <section className="px-5 sm:px-8 py-16 sm:py-24"><div className="mx-auto grid max-w-8xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#002C70]">FAQ</p><ScrollRevealText as="h2" text="Questions about industry software." className="mt-3 font-display text-3xl font-bold sm:text-5xl" /><p className="mt-4 text-[#6B7891]">Don’t see your sector? <LeadLink className="font-semibold text-[#002C70]" href="/contact-us" cta="hub.industries.faq" interest="A sector not listed">Tell us about it.</LeadLink></p></div><div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<ArrowRight className="shrink-0 text-[#002C70] transition-transform group-open:rotate-90" size={17}/></summary><p className="max-w-3xl pt-3 pr-8 text-[15px] leading-7 text-[#5D6980]">{answer}</p></details>)}</div></div></section>

      <ScrollPanel id="contact" tone="gradient" className="py-16 sm:py-24"><div className={PANEL_CONTAINER}><HubCtaDoodles /><div className="relative max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Start a conversation</p><ScrollRevealText as="h2" text="Tell us what your industry needs." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" /><p className="mt-4 max-w-2xl leading-7 text-white/90">Talk with an engineer about your users, systems and sector requirements. We’ll help outline a practical approach and next steps.</p><ul className="mt-6 grid gap-2 text-sm text-white/95 sm:grid-cols-2">{['Experienced engineering input', 'Scope and estimate before development', 'NDA available when needed', 'No obligation to proceed'].map((item) => <li className="flex items-center gap-2" key={item}><Check size={16}/>{item}</li>)}</ul><LeadLink href="/contact-us" cta="hub.industries.contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#001F52] transition hover:bg-[#EEF1FF]">Discuss your project <ArrowUpRight size={17}/></LeadLink></div></div></ScrollPanel>
      {/* Breathing room between the last panel and the footer */}
      <div aria-hidden="true" className="h-16 sm:h-24" />
    <KeywordGuide path="/industries" /></div>
  );
}
