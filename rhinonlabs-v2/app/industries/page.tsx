import HubDirectory from "@/components/HubDirectory";
import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { getCaseStudies } from '@/lib/api';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';

export const revalidate = 300;

export const metadata: Metadata = {
  ...keywordMetadata("/industries"),
  description: 'Software and AI built around the rules, systems and users of healthcare, finance, commerce, operations, education and more.',
};


const starts = [
  ['Have an idea', 'Discovery workshop', 'Map users, sector requirements and existing systems before the build.', 'Plan the product'],
  ['Need a budget', 'Project estimate', 'Get a practical scope and estimate for your software or AI project.', 'Request an estimate'],
  ['Ready to build', 'MVP development', 'Launch a focused first version with an agreed scope and delivery plan.', 'Build the MVP'],
  ['Need more capacity', 'Hire developers', 'Add experienced engineers who can work with your in-house team.', 'Meet the team'],
];

const faqs = [
  ['Which industries does RhinonLabs build software for?', 'We work across healthcare, finance, retail, food, logistics, manufacturing, property, education, media and lifestyle. Tell us about your sector and we can discuss relevant experience.'],
  ['Do you have experience with regulated industries?', 'We design around the applicable requirements for your product and agree on security, privacy and compliance responsibilities during discovery.'],
  ['Can you integrate with the systems our industry already uses?', 'Yes. We scope integrations with your existing platforms, data sources and operational tools as part of the solution design.'],
  ['How much does industry-specific software cost?', 'It depends on scope, integrations, platforms and security needs. We provide a written estimate after understanding the product and requirements.'],
  ['Can you add AI to an existing industry product?', 'Yes. We can assess a current product and identify practical AI opportunities, integration needs and human review points.'],
  ['Do we own the code and deliverables?', 'Ownership and deliverables are set out in the project agreement, so responsibilities are clear before development begins.'],
];

export default async function IndustriesHubPage() {
  const caseStudies = await getCaseStudies().catch(() => []);

  return (
    <main className="overflow-hidden bg-white text-[#0B0F19]">
      <section className="relative isolate px-5 pb-14 pt-16 sm:pb-20 sm:pt-24"><div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_10%,rgba(91,123,255,0.17),transparent_45%),linear-gradient(180deg,#F7F9FF,white_80%)]"/><div className="mx-auto max-w-7xl">
        <div className="max-w-4xl"><span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDE4FF] bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C2BFF]"><Sparkles size={14}/> Industries</span><ScrollRevealText as="h1" text={keywordPages["/industries"].heading} className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] sm:text-6xl lg:text-7xl" /><p className="mt-6 max-w-2xl text-lg leading-8 text-[#4A5670]">Software shaped around the rules, systems and people in your sector. We bring product engineering and AI together, with scope and delivery agreed up front.</p><div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"><Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-[#1522D9]">Talk to an industry expert <ArrowUpRight size={17}/></Link><span className="text-sm text-[#6B7891]">Speak directly with an engineer about your sector.</span></div></div>
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#E3E8F2] bg-[#E3E8F2] sm:grid-cols-4">{[['4 to 10 wks', 'typical MVP build'], ['$23/hr', 'dedicated developers from'], ['100%', 'code and IP you own'], ['Weekly', 'demos on staging']].map(([value, label]) => <div key={label} className="bg-white px-5 py-6 sm:px-6"><p className="font-display text-3xl font-extrabold tracking-tight">{value}</p><p className="mt-1 text-sm text-[#6B7891]">{label}</p></div>)}</div>
      </div></section>

      <HubDirectory hub="industries" title="All industries" />

      <section className="bg-[#F5F7FC] px-5 py-16 sm:py-24"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">Ways to start</p><ScrollRevealText as="h2" text="Not sure where your project fits?" className="mt-3 font-display text-3xl font-bold sm:text-5xl" /><p className="mt-4 text-lg leading-7 text-[#4A5670]">Start with a clear plan, an estimate or a focused first release.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{starts.map(([label, title, text, meta]) => <Link href="/contact-us" key={title} className="flex min-h-64 flex-col rounded-3xl border border-[#E3E8F2] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-[#1C2BFF]">{label}</span><h3 className="mt-4 font-display text-xl font-bold">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[#6B7891]">{text}</p><span className="mt-5 flex items-center justify-between border-t border-[#E3E8F2] pt-4 text-sm font-semibold">{meta}<ArrowRight size={16} className="text-[#1C2BFF]"/></span></Link>)}</div></div></section>

      <CaseStudies items={caseStudies}/>

      <section className="bg-[#0B0F19] px-5 py-16 text-white sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Security and compliance</p><ScrollRevealText as="h2" text="Built with sector requirements in mind." className="mt-3 font-display text-3xl font-bold sm:text-5xl" /><p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">We consider privacy, access, auditability and integration needs as part of product discovery and architecture.</p></div><div className="grid gap-3 sm:grid-cols-2">{[['Healthcare workflows', 'Plan around sensitive information and relevant clinical integrations.'], ['Financial controls', 'Consider permissions, audit trails and data handling requirements.'], ['Privacy by design', 'Discuss data access, retention and deployment needs early.'], ['Clear ownership', 'Document project deliverables and ownership before development.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Check className="mb-4 text-[#2DD4BF]" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#A3B8CC]">{text}</p></div>)}</div></div></section>

      <section className="px-5 py-16 sm:py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">FAQ</p><ScrollRevealText as="h2" text="Questions about industry software." className="mt-3 font-display text-3xl font-bold sm:text-5xl" /><p className="mt-4 text-[#6B7891]">Don’t see your sector? <Link className="font-semibold text-[#1C2BFF]" href="/contact-us">Tell us about it.</Link></p></div><div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<ArrowRight className="shrink-0 text-[#1C2BFF] transition-transform group-open:rotate-90" size={17}/></summary><p className="max-w-3xl pt-3 pr-8 text-[15px] leading-7 text-[#5D6980]">{answer}</p></details>)}</div></div></section>

      <ScrollPanel id="contact" tone="gradient" className="py-16 sm:py-24"><div className={PANEL_CONTAINER}><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Start a conversation</p><ScrollRevealText as="h2" text="Tell us what your industry needs." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" /><p className="mt-4 max-w-2xl leading-7 text-white/90">Talk with an engineer about your users, systems and sector requirements. We’ll help outline a practical approach and next steps.</p><ul className="mt-6 grid gap-2 text-sm text-white/95 sm:grid-cols-2">{['Experienced engineering input', 'Scope and estimate before development', 'NDA available when needed', 'No obligation to proceed'].map((item) => <li className="flex items-center gap-2" key={item}><Check size={16}/>{item}</li>)}</ul><Link href="/contact-us" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#1725D9] transition hover:bg-[#EEF1FF]">Discuss your project <ArrowUpRight size={17}/></Link></div></div></ScrollPanel>
    <KeywordGuide path="/industries" /></main>
  );
}
