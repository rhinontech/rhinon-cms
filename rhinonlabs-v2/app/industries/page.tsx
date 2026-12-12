import { contentPagePath } from "@/lib/contentPaths";
import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { getCaseStudies } from '@/lib/api';
import { fetchAllPublishedIndustries } from '@/lib/servicePages';

export const revalidate = 300;

export const metadata: Metadata = {
  ...keywordMetadata("/industries"),
  description: 'Software and AI built around the rules, systems and users of healthcare, finance, commerce, operations, education and more.',
};

const groups = [
  { title: 'Healthcare and life sciences', intro: 'Clinical, patient and payer software designed for privacy, interoperability and the workflows of care.', items: [
    ['Healthcare software development', 'Custom platforms for providers, payers and digital health companies.'], ['Healthcare app development', 'Secure, accessible apps for patients and clinicians.'], ['Healthcare AI solutions', 'AI for documentation, triage, prior authorization and care operations.'], ['EMR and EHR software development', 'Electronic health records built around clinical workflows.'], ['Telemedicine app development', 'Virtual visits, e-prescriptions and remote care tools.'], ['Medical device software development', 'Device software, companion apps and connected data systems.'],
  ] },
  { title: 'Finance, banking and insurance', intro: 'Secure, auditable software for money, risk and policies, with identity and access controls in mind.', items: [
    ['Financial software development', 'Fintech products for lending, payments, investing and personal finance.'], ['Banking software development', 'Digital banking, onboarding and core system integrations.'], ['Insurance software development', 'Policy administration, claims and underwriting tools.'],
  ] },
  { title: 'Retail, food and hospitality', intro: 'Customer apps and business systems built for busy storefronts, payments and fast-moving inventory.', items: [
    ['Retail and ecommerce app development', 'Online stores, loyalty and in-store apps for better customer experiences.'], ['Food delivery app development', 'Customer, restaurant and courier apps with live order tracking.'], ['Restaurant management software', 'Ordering, kitchen, table and inventory tools for restaurant teams.'],
  ] },
  { title: 'Logistics, industry and property', intro: 'Operations software that connects teams, equipment and field work, including when connectivity is limited.', items: [
    ['Logistics software development', 'Fleet, freight, dispatch and warehouse systems with live tracking.'], ['Manufacturing software development', 'Production, quality and maintenance tools connected to operations.'], ['Construction software development', 'Project, site and procurement tools for contractors and developers.'], ['Real estate app development', 'Listing, booking, property management and tenant apps.'], ['Agriculture software development', 'Farm management, crop data and supply chain tools for agritech.'], ['EV charging app development', 'Apps for discovering, booking and managing charging stations.'],
  ] },
  { title: 'Education, media and lifestyle', intro: 'Digital products designed for learning, entertainment and everyday engagement.', items: [
    ['eLearning app development', 'Courses, live classes and assessments for schools and edtech teams.'], ['Entertainment app development', 'Streaming, events and fan experiences with subscriptions and payments.'], ['eSports app development', 'Tournament, team management and live score platforms.'], ['News and magazine app development', 'Publishing apps with paywalls, alerts and personalized feeds.'], ['Fitness app development', 'Workout, coaching and wearable-connected apps.'], ['Travel tech app development', 'Booking, itinerary and travel operations tools.'],
  ] },
];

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
  const [industries, caseStudies] = await Promise.all([fetchAllPublishedIndustries(), getCaseStudies().catch(() => [])]);
  const publishedByName = new Map(industries.map((industry) => [industry.nav.toLowerCase(), industry]));

  return (
    <main className="overflow-hidden bg-white text-[#0B0F19]">
      <section className="relative isolate px-5 pb-14 pt-16 sm:pb-20 sm:pt-24"><div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_10%,rgba(91,123,255,0.17),transparent_45%),linear-gradient(180deg,#F7F9FF,white_80%)]"/><div className="mx-auto max-w-7xl">
        <div className="max-w-4xl"><span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDE4FF] bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C2BFF]"><Sparkles size={14}/> Industries</span><h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] sm:text-6xl lg:text-7xl">{keywordPages["/industries"].heading}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-[#4A5670]">Software shaped around the rules, systems and people in your sector. We bring product engineering and AI together, with scope and delivery agreed up front.</p><div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"><Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-[#1522D9]">Talk to an industry expert <ArrowUpRight size={17}/></Link><span className="text-sm text-[#6B7891]">Speak directly with an engineer about your sector.</span></div></div>
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#E3E8F2] bg-[#E3E8F2] sm:grid-cols-4">{[['320+', 'products launched'], ['80+', 'senior engineers'], ['22+', 'countries served'], ['96%', 'client retention']].map(([value, label]) => <div key={label} className="bg-white px-5 py-6 sm:px-6"><p className="font-display text-3xl font-extrabold tracking-tight">{value}</p><p className="mt-1 text-sm text-[#6B7891]">{label}</p></div>)}</div>
      </div></section>

      <section id="all-industries" className="scroll-mt-24 px-5 py-16 sm:py-24"><div className="mx-auto max-w-7xl"><div className="mb-11 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">All industries</p><h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">Sector knowledge meets product engineering.</h2><p className="mt-4 text-lg leading-7 text-[#4A5670]">Explore the industries we support and the products we build for them.</p></div><div className="space-y-6">{groups.map((group, i) => <section key={group.title} className="overflow-hidden rounded-3xl border border-[#E3E8F2] bg-white shadow-[0_12px_40px_-34px_rgba(11,15,25,0.35)]"><div className="border-b border-[#E3E8F2] bg-gradient-to-r from-[#F7F9FF] to-white p-6 sm:p-8"><span className="font-label text-xs text-[#1C2BFF]">0{i + 1} / INDUSTRY GROUP</span><h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">{group.title}</h3><p className="mt-2 max-w-3xl leading-7 text-[#6B7891]">{group.intro}</p>{i === 0 && <Link href="/healthcare" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1C2BFF]">Explore healthcare software development <ArrowRight size={15}/></Link>}</div><div className="grid gap-3 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">{group.items.map(([title, description]) => { const industry = publishedByName.get(title.toLowerCase()) ?? industries.find((item) => item.nav.toLowerCase().includes(title.split(' ')[0].toLowerCase())); return <Link href={industry ? contentPagePath("industries", industry.slug) : '/contact-us'} key={title} className="group/card rounded-2xl border border-[#E8ECF4] bg-[#FAFBFF] p-5 transition hover:-translate-y-0.5 hover:border-[#AAB8FF] hover:bg-white hover:shadow-lg"><h4 className="font-display text-lg font-bold tracking-tight">{title}</h4><p className="mt-2 min-h-12 text-[15px] leading-6 text-[#5D6980]">{description}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1C2BFF]">{industry ? 'See the industry page' : 'Discuss your industry'}<ArrowRight size={15} className="transition-transform group-hover/card:translate-x-1"/></span></Link>; })}</div></section>)}</div></div></section>

      <section className="bg-[#F5F7FC] px-5 py-16 sm:py-24"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">Ways to start</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Not sure where your project fits?</h2><p className="mt-4 text-lg leading-7 text-[#4A5670]">Start with a clear plan, an estimate or a focused first release.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{starts.map(([label, title, text, meta]) => <Link href="/contact-us" key={title} className="flex min-h-64 flex-col rounded-3xl border border-[#E3E8F2] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-[#1C2BFF]">{label}</span><h3 className="mt-4 font-display text-xl font-bold">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[#6B7891]">{text}</p><span className="mt-5 flex items-center justify-between border-t border-[#E3E8F2] pt-4 text-sm font-semibold">{meta}<ArrowRight size={16} className="text-[#1C2BFF]"/></span></Link>)}</div></div></section>

      <CaseStudies items={caseStudies}/>

      <section className="bg-[#0B0F19] px-5 py-16 text-white sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Security and compliance</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Built with sector requirements in mind.</h2><p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">We consider privacy, access, auditability and integration needs as part of product discovery and architecture.</p></div><div className="grid gap-3 sm:grid-cols-2">{[['Healthcare workflows', 'Plan around sensitive information and relevant clinical integrations.'], ['Financial controls', 'Consider permissions, audit trails and data handling requirements.'], ['Privacy by design', 'Discuss data access, retention and deployment needs early.'], ['Clear ownership', 'Document project deliverables and ownership before development.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Check className="mb-4 text-[#2DD4BF]" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#A3B8CC]">{text}</p></div>)}</div></div></section>

      <section className="px-5 py-16 sm:py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">FAQ</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Questions about industry software.</h2><p className="mt-4 text-[#6B7891]">Don’t see your sector? <Link className="font-semibold text-[#1C2BFF]" href="/contact-us">Tell us about it.</Link></p></div><div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">{faqs.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{question}<ArrowRight className="shrink-0 text-[#1C2BFF] transition-transform group-open:rotate-90" size={17}/></summary><p className="max-w-3xl pt-3 pr-8 text-[15px] leading-7 text-[#5D6980]">{answer}</p></details>)}</div></div></section>

      <section id="contact" className="px-5 pb-16 sm:pb-24"><div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1C2BFF] via-[#394DFF] to-[#7590FF] px-7 py-12 text-white sm:px-12 sm:py-16"><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Start a conversation</p><h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">Tell us what your industry needs.</h2><p className="mt-4 max-w-2xl leading-7 text-white/90">Talk with an engineer about your users, systems and sector requirements. We’ll help outline a practical approach and next steps.</p><ul className="mt-6 grid gap-2 text-sm text-white/95 sm:grid-cols-2">{['Experienced engineering input', 'Scope and estimate before development', 'NDA available when needed', 'No obligation to proceed'].map((item) => <li className="flex items-center gap-2" key={item}><Check size={16}/>{item}</li>)}</ul><Link href="/contact-us" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#1725D9] transition hover:bg-[#EEF1FF]">Discuss your project <ArrowUpRight size={17}/></Link></div></div></section>
    <KeywordGuide path="/industries" /></main>
  );
}
