'use client';

import { ArrowRight, ArrowUpRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import type { CaseStudy } from '@/lib/api';

const serviceGroups = [
  { title: 'AI development', intro: 'Production AI apps, agents and copilots, built on the models and cloud that fit your data.', services: [
    ['AI application development', 'Custom AI applications, from the first model to a live product.'], ['Generative AI development', 'Copilots and apps that write, summarize and create with text, images and voice.'], ['AI agent development', 'Agents that use your tools, keep context and pause for approval before risky steps.'], ['LLM development', 'Custom and fine-tuned language models adapted to your domain and data.'], ['Enterprise RAG development', 'Answers from your documents and systems, with citations and access controls.'], ['AI chatbot development', 'Chat and voice assistants grounded in your data, for customers or staff.'], ['Adaptive AI development', 'Systems that learn from new data and adjust their behavior after launch.'],
  ] },
  { title: 'Machine learning and data science', intro: 'Models that predict, classify, see and read, trained on your data and run in production.', services: [
    ['Machine learning development', 'Prediction, scoring and recommendation models that improve with your data.'], ['Deep learning development', 'Neural networks for complex patterns in images, audio, text and signals.'], ['NLP development', 'Software that reads, classifies and extracts meaning from text at scale.'], ['Computer vision development', 'Detection, inspection and recognition from images and video feeds.'],
  ] },
  { title: 'AI strategy, deployment and modernization', intro: 'Decide where AI pays off, then run it safely on your own terms.', services: [
    ['AI consulting services', 'Use cases, platform choice and a roadmap before you spend on a build.'], ['AI transformation', 'A phased plan to put AI into the workflows that drive cost and revenue.'], ['AI as a service', 'AI capabilities delivered and run for you as an ongoing service.'], ['Private AI deployment', 'Open models on your own cloud or servers, so data stays in your environment.'], ['Legacy AI modernization', 'Add AI to older systems without a risky full rewrite.'],
  ] },
  { title: 'Mobile app development', intro: 'Native and cross-platform apps for phones, tablets and wearables, built for launch and beyond.', services: [
    ['Mobile app development', 'iOS and Android apps from design through store launch and support.'], ['iPhone app development', 'Swift apps for iPhone and iPad that follow Apple guidelines.'], ['Android app development', 'Kotlin apps built for the range of Android devices.'], ['Flutter app development', 'One Flutter codebase for iOS, Android and web.'], ['Hybrid app development', 'Cross-platform apps that share code and still feel native.'], ['Native app development', 'Platform-specific apps for speed and deeper device access.'], ['Wearable app development', 'Apps for smartwatches, rings and health devices, synced with phones.'],
  ] },
  { title: 'Web, product and design', intro: 'Web apps, websites and stores, designed around your users and shipped as a first version you can test.', services: [
    ['Web application development', 'Custom web apps and portals with secure, scalable back ends.'], ['Website design and development', 'Fast, search-friendly websites designed to turn visitors into leads.'], ['UI/UX design', 'Research, flows and interfaces that make products easy to use.'], ['MVP development', 'A first version in front of real users in weeks, with scope agreed up front.'], ['Shopify app development', 'Custom Shopify apps and storefront features for merchants.'],
  ] },
  { title: 'Cloud, DevOps and quality', intro: 'Infrastructure, release pipelines, testing and support that keep a live product fast and stable.', services: [
    ['Cloud application development', 'Cloud-native apps and migrations on AWS, Azure or Google Cloud.'], ['DevOps consulting', 'CI/CD, infrastructure as code and monitoring for faster, safer releases.'], ['QA and testing services', 'Manual, automated and AI-assisted testing before every release.'], ['App maintenance', 'Monitoring, fixes, updates and new features through a support plan.'],
  ] },
  { title: 'Emerging technology', intro: 'Connected devices, immersive apps, blockchain and streaming built for real use.', services: [
    ['IoT development', 'Device, cloud and app software for connected products and sensors.'], ['AR and VR app development', 'Augmented and virtual reality apps for training, retail and play.'], ['Blockchain development', 'Smart contracts, wallets and ledgers where shared records matter.'], ['OTT app development', 'Streaming apps for mobile, web and smart TVs, with subscriptions.'],
  ] },
];

const waysToStart = [
  { label: 'Have an idea', title: 'Discovery workshop', text: 'Scope, architecture and a clickable prototype before you commit to a build.', price: 'Plan the build', href: '/contact-us' },
  { label: 'Need a budget', title: 'AI cost estimate', text: 'Talk through your AI feature or product and get a practical scope and estimate.', price: 'Free first conversation', href: '/contact-us' },
  { label: 'Ready to build', title: 'Fixed-scope product build', text: 'A launch-ready first version with scope, milestones and budget agreed up front.', price: 'Get a fixed-price estimate', href: '/contact-us' },
  { label: 'Need more hands', title: 'Dedicated developers', text: 'Senior engineers who join your team and work in your delivery rhythm.', price: 'Meet the team', href: '/contact-us' },
];

const faqs = [
  ['What software development services does RhinonLabs offer?', 'We build AI applications and agents, machine learning systems, mobile and web products, cloud platforms, and connected technology. We can take a product from early discovery through launch and ongoing support.'],
  ['How much do AI development services cost?', 'Cost depends on the data, integrations, security needs and production scope. We start with a short conversation, then provide a written scope, price and timeline before development begins.'],
  ['How much does a mobile or web app cost?', 'The range depends on product complexity, platforms and integrations. We can scope a focused first release and provide a fixed estimate before work starts.'],
  ['Do we own the code and intellectual property?', 'Yes. The project agreement defines ownership of the code and deliverables, and we work under NDA when requested.'],
  ['Can you work with our in-house team?', 'Yes. Our engineers can work alongside your team, follow your repository and delivery process, and coordinate in overlapping time zones.'],
  ['Do you build for regulated industries?', 'We design for the security and privacy requirements of your product, including healthcare and financial workflows. We agree on controls and responsibilities during scoping.'],
];

export default function ServicesLanding({ heading, caseStudies }: { heading: string; caseStudies: CaseStudy[] }) {
  return (
    <div className="overflow-hidden bg-white text-[#0B0F19]">
      <section className="relative isolate px-5 pb-14 pt-16 sm:pb-20 sm:pt-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_10%,rgba(91,123,255,0.16),transparent_45%),linear-gradient(180deg,#F7F9FF,white_80%)]" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#DDE4FF] bg-white/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1C2BFF]"><Sparkles size={14}/> Product engineering services</div>
            <ScrollRevealText
              as="h1"
              text={heading}
              accentLastWord
              className="max-w-4xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.045em] text-[#0B0F19] sm:text-6xl lg:text-7xl"
            />
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#4A5670]">One senior team for AI, mobile, web, cloud and QA. Clear scope, a fixed price before the build, and ownership of the work we create together.</p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center"><Link href="/contact-us" className="inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-[#1522D9]">Get a fixed-price estimate <ArrowUpRight size={17}/></Link><span className="text-sm text-[#6B7891]">A senior engineer will follow up about your project.</span></div>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#E3E8F2] bg-[#E3E8F2] sm:grid-cols-4">
            {[['4 to 10 wks', 'typical MVP build'], ['$23/hr', 'dedicated developers from'], ['100%', 'code and IP you own'], ['Weekly', 'demos on staging']].map(([n, label]) => <div key={label} className="bg-white px-5 py-6 sm:px-6"><p className="font-display text-3xl font-extrabold tracking-tight">{n}</p><p className="mt-1 text-sm text-[#6B7891]">{label}</p></div>)}
          </div>
        </div>
      </section>

      <section id="all-services" className="scroll-mt-24 px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-11 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">All services</p><h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">Everything you need to build and grow.</h2><p className="mt-4 text-lg leading-7 text-[#4A5670]">Explore our services by what you need built. One senior team can design, build, launch and support your product.</p></div>
          <p className="mb-10 max-w-4xl text-sm leading-7 text-[#6B7891]">RhinonLabs is an AI-native product engineering company. We bring product strategy, engineering and delivery together across seven service areas, with clear ownership and a defined scope from the start.</p>
          <div className="space-y-6">{serviceGroups.map((group, i) => <details key={group.title} open className="group rounded-3xl border border-[#E3E8F2] bg-white shadow-[0_12px_40px_-34px_rgba(11,15,25,0.35)]">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-5 p-6 sm:p-8"><div><span className="font-label text-xs text-[#1C2BFF]">0{i + 1} / SERVICE AREA</span><h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">{group.title}</h3><p className="mt-2 max-w-3xl text-[#6B7891]">{group.intro}</p></div><ChevronDown className="mt-1 shrink-0 text-[#1C2BFF] transition-transform group-open:rotate-180"/></summary>
            <div className="grid gap-3 border-t border-[#E3E8F2] p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">{group.services.map(([name, desc]) => <Link href="/contact-us" key={name} className="group/card rounded-2xl border border-[#E8ECF4] bg-[#FAFBFF] p-5 transition hover:border-[#AAB8FF] hover:bg-white hover:shadow-lg"><span className="font-semibold">{name}</span><p className="mt-2 min-h-12 text-sm leading-6 text-[#6B7891]">{desc}</p><span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1C2BFF]">Explore the service <ArrowRight size={14} className="transition-transform group-hover/card:translate-x-1"/></span></Link>)}</div>
          </details>)}</div>
        </div>
      </section>

      <section className="bg-[#F5F7FC] px-5 py-16 sm:py-24"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">Ways to start</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Not sure which service you need?</h2><p className="mt-4 text-lg leading-7 text-[#4A5670]">Start with the next decision in front of you. We’ll help turn it into a clear plan and a practical next step.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{waysToStart.map((item) => <Link href={item.href} key={item.title} className="flex min-h-64 flex-col rounded-3xl border border-[#E3E8F2] bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl"><span className="text-xs font-bold uppercase tracking-widest text-[#1C2BFF]">{item.label}</span><h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-[#6B7891]">{item.text}</p><span className="mt-5 flex items-center justify-between border-t border-[#E3E8F2] pt-4 text-sm font-semibold">{item.price}<ArrowRight size={16} className="text-[#1C2BFF]"/></span></Link>)}</div></div></section>

      <CaseStudies items={caseStudies} />

      <section className="bg-[#0B0F19] px-5 py-16 text-white sm:py-24"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FA6FF]">Security and compliance</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Built for products that need trust.</h2><p className="mt-4 max-w-xl leading-7 text-[#C5D3E8]">We plan security, privacy and operational controls alongside product requirements, with the right people involved from discovery through delivery.</p></div><div className="grid gap-3 sm:grid-cols-2">{[['Security by design', 'Access controls, secure development and documented delivery practices.'], ['Healthcare', 'Plan for sensitive health data, audit trails and agreed clinical workflows.'], ['Privacy', 'Data handling, retention and residency considered at the architecture stage.'], ['IP ownership', 'Project deliverables and ownership documented in your agreement.']].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><Check className="mb-4 text-[#2DD4BF]" size={19}/><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#A3B8CC]">{text}</p></div>)}</div></div></section>

      <section className="px-5 py-16 sm:py-24"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1C2BFF]">FAQ</p><h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">Questions about our services.</h2><p className="mt-4 text-[#6B7891]">Have a question about a specific project? <Link className="font-semibold text-[#1C2BFF]" href="/contact-us">Talk with our team.</Link></p></div><div className="divide-y divide-[#E3E8F2] border-y border-[#E3E8F2]">{faqs.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<ChevronDown className="shrink-0 text-[#1C2BFF] transition-transform group-open:rotate-180" size={18}/></summary><p className="max-w-3xl pt-3 pr-8 text-sm leading-7 text-[#6B7891]">{a}</p></details>)}</div></div></section>

      <ScrollPanel id="contact" tone="gradient" className="py-16 sm:py-24"><div className={PANEL_CONTAINER}><div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-white/75">Let’s talk about your project</p><ScrollRevealText as="h2" text="Tell us what you’re building." className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl" /><p className="mt-4 max-w-2xl leading-7 text-white/85">Start with a conversation with a senior engineer. We’ll help clarify scope, approach, timing and cost so you can decide what to do next.</p><ul className="mt-6 grid gap-2 text-sm text-white/90 sm:grid-cols-2">{['A senior engineer involved from the start', 'A written scope and clear estimate', 'NDA available for confidential discussions', 'No obligation to proceed'].map((item) => <li className="flex items-center gap-2" key={item}><Check size={16}/>{item}</li>)}</ul><Link href="/contact-us" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#1725D9] transition hover:bg-[#EEF1FF]">Discuss your project <ArrowUpRight size={17}/></Link></div></div></ScrollPanel>
    </div>
  );
}
