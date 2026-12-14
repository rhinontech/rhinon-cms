'use client';

import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { CaseStudies } from '@/components/Pages/Home/CaseStudy/CaseStudies';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { ScrollPanel } from '@/components/motion/ScrollPanel';
import { TemplateFaqList } from '@/components/TemplateInteractiveUI';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import type { CaseStudy } from '@/lib/api';

const serviceGroups = [
  {
    title: 'AI development',
    intro: 'Production AI apps, agents and copilots, built on the models and cloud that fit your data.',
    services: [
      ['AI application development', 'Custom AI applications, from the first model to a live product.'],
      ['Generative AI development', 'Copilots and apps that write, summarize and create with text, images and voice.'],
      ['AI agent development', 'Agents that use your tools, keep context and pause for approval before risky steps.'],
      ['LLM development', 'Custom and fine-tuned language models adapted to your domain and data.'],
      ['Enterprise RAG development', 'Answers from your documents and systems, with citations and access controls.'],
      ['AI chatbot development', 'Chat and voice assistants grounded in your data, for customers or staff.'],
      ['Adaptive AI development', 'Systems that learn from new data and adjust their behavior after launch.'],
    ],
  },
  {
    title: 'Machine learning and data science',
    intro: 'Models that predict, classify, see and read, trained on your data and run in production.',
    services: [
      ['Machine learning development', 'Prediction, scoring and recommendation models that improve with your data.'],
      ['Deep learning development', 'Neural networks for complex patterns in images, audio, text and signals.'],
      ['NLP development', 'Software that reads, classifies and extracts meaning from text at scale.'],
      ['Computer vision development', 'Detection, inspection and recognition from images and video feeds.'],
    ],
  },
  {
    title: 'AI strategy, deployment and modernization',
    intro: 'Decide where AI pays off, then run it safely on your own terms.',
    services: [
      ['AI consulting services', 'Use cases, platform choice and a roadmap before you spend on a build.'],
      ['AI transformation', 'A phased plan to put AI into the workflows that drive cost and revenue.'],
      ['AI as a service', 'AI capabilities delivered and run for you as an ongoing service.'],
      ['Private AI deployment', 'Open models on your own cloud or servers, so data stays in your environment.'],
      ['Legacy AI modernization', 'Add AI to older systems without a risky full rewrite.'],
    ],
  },
  {
    title: 'Mobile app development',
    intro: 'Native and cross-platform apps for phones, tablets and wearables, built for launch and beyond.',
    services: [
      ['Mobile app development', 'iOS and Android apps from design through store launch and support.'],
      ['iPhone app development', 'Swift apps for iPhone and iPad that follow Apple guidelines.'],
      ['Android app development', 'Kotlin apps built for the range of Android devices.'],
      ['Flutter app development', 'One Flutter codebase for iOS, Android and web.'],
      ['Hybrid app development', 'Cross-platform apps that share code and still feel native.'],
      ['Native app development', 'Platform-specific apps for speed and deeper device access.'],
      ['Wearable app development', 'Apps for smartwatches, rings and health devices, synced with phones.'],
    ],
  },
  {
    title: 'Web, product and design',
    intro: 'Web apps, websites and stores, designed around your users and shipped as a first version you can test.',
    services: [
      ['Web application development', 'Custom web apps and portals with secure, scalable back ends.'],
      ['Website design and development', 'Fast, search-friendly websites designed to turn visitors into leads.'],
      ['UI/UX design', 'Research, flows and interfaces that make products easy to use.'],
      ['MVP development', 'A first version in front of real users in weeks, with scope agreed up front.'],
      ['Shopify app development', 'Custom Shopify apps and storefront features for merchants.'],
    ],
  },
  {
    title: 'Cloud, DevOps and quality',
    intro: 'Infrastructure, release pipelines, testing and support that keep a live product fast and stable.',
    services: [
      ['Cloud application development', 'Cloud-native apps and migrations on AWS, Azure or Google Cloud.'],
      ['DevOps consulting', 'CI/CD, infrastructure as code and monitoring for faster, safer releases.'],
      ['QA and testing services', 'Manual, automated and AI-assisted testing before every release.'],
      ['App maintenance', 'Monitoring, fixes, updates and new features through a support plan.'],
    ],
  },
  {
    title: 'Emerging technology',
    intro: 'Connected devices, immersive apps, blockchain and streaming built for real use.',
    services: [
      ['IoT development', 'Device, cloud and app software for connected products and sensors.'],
      ['AR and VR app development', 'Augmented and virtual reality apps for training, retail and play.'],
      ['Blockchain development', 'Smart contracts, wallets and ledgers where shared records matter.'],
      ['OTT app development', 'Streaming apps for mobile, web and smart TVs, with subscriptions.'],
    ],
  },
];

const waysToStart = [
  {
    label: 'Have an idea',
    title: 'Discovery workshop',
    text: 'Scope, architecture and a clickable prototype before you commit to a build.',
    price: 'Plan the build',
    href: '/contact-us',
  },
  {
    label: 'Need a budget',
    title: 'AI cost estimate',
    text: 'Talk through your AI feature or product and get a practical scope and estimate.',
    price: 'Free first conversation',
    href: '/contact-us',
  },
  {
    label: 'Ready to build',
    title: 'Fixed-scope product build',
    text: 'A launch-ready first version with scope, milestones and budget agreed up front.',
    price: 'Get a fixed-price estimate',
    href: '/contact-us',
  },
  {
    label: 'Need more hands',
    title: 'Dedicated developers',
    text: 'Senior engineers who join your team and work in your delivery rhythm.',
    price: 'Meet the team',
    href: '/contact-us',
  },
];

const securityPillars = [
  ['Security by design', 'Access controls, secure development and documented delivery practices.'],
  ['Healthcare', 'Plan for sensitive health data, audit trails and agreed clinical workflows.'],
  ['Privacy', 'Data handling, retention and residency considered at the architecture stage.'],
  ['IP ownership', 'Project deliverables and ownership documented in your agreement.'],
];

const faqs = [
  {
    q: 'What software development services does RhinonLabs offer?',
    a: 'We build AI applications and agents, machine learning systems, mobile and web products, cloud platforms, and connected technology. We can take a product from early discovery through launch and ongoing support.',
  },
  {
    q: 'How much do AI development services cost?',
    a: 'Cost depends on the data, integrations, security needs and production scope. We start with a short conversation, then provide a written scope, price and timeline before development begins.',
  },
  {
    q: 'How much does a mobile or web app cost?',
    a: 'The range depends on product complexity, platforms and integrations. We can scope a focused first release and provide a fixed estimate before work starts.',
  },
  {
    q: 'Do we own the code and intellectual property?',
    a: 'Yes. The project agreement defines ownership of the code and deliverables, and we work under NDA when requested.',
  },
  {
    q: 'Can you work with our in-house team?',
    a: 'Yes. Our engineers can work alongside your team, follow your repository and delivery process, and coordinate in overlapping time zones.',
  },
  {
    q: 'Do you build for regulated industries?',
    a: 'We design for the security and privacy requirements of your product, including healthcare and financial workflows. We agree on controls and responsibilities during scoping.',
  },
];

export default function ServicesLanding({ caseStudies }: { caseStudies: CaseStudy[] }) {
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
            <EyebrowPill className="mb-5">PRODUCT ENGINEERING SERVICES</EyebrowPill>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0B0F19]">
              AI and software development services,{' '}
              <span className="serif-accent text-[1.08em]">built around your goals.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#4A5670]">
              One senior team for AI, mobile, web, cloud and QA. Clear scope, a fixed price before the build, and ownership of the work we create together.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact-us"
                className="group inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                Get a fixed-price estimate
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="#all-services"
                className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 px-6 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors"
              >
                Explore all services
                <ArrowRight className="w-4 h-4 text-[#1C2BFF]" />
              </Link>
              <span className="text-sm text-[#6B7891]">
                A senior engineer will follow up about your project.
              </span>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              ['320+', 'products launched'],
              ['80+', 'senior engineers'],
              ['22+', 'countries served'],
              ['96%', 'client retention'],
            ].map(([n, label]) => (
              <div
                key={label}
                className="brand-card-glow rounded-3xl border border-gray-200/80 p-6"
              >
                <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0F19] tabular-nums">
                  {n}
                </p>
                <p className="mt-1.5 text-sm text-[#6B7891]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All services */}
      <section id="all-services" className="scroll-mt-24 px-5 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <EyebrowPill className="mb-4">ALL SERVICES</EyebrowPill>
            <ScrollRevealText
              text="Everything you need to build and grow."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
              Explore our services by what you need built. One senior team can design, build, launch and support your product across seven engineering areas with clear ownership from day one.
            </p>
          </div>

          <div className="space-y-6">
            {serviceGroups.map((group, i) => (
              <details
                key={group.title}
                open
                className="group rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm overflow-hidden transition-colors hover:border-[#1C2BFF]/30"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 p-6 sm:p-8 bg-[#F8FAFF]/80">
                  <div>
                    <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
                      0{i + 1} / SERVICE AREA
                    </span>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                      {group.title}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#4A5670] leading-relaxed">
                      {group.intro}
                    </p>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-200/80 bg-white text-[#1C2BFF]">
                    <ChevronDown className="w-4 h-4 transition-transform duration-300 group-open:rotate-180" />
                  </span>
                </summary>
                <div className="grid gap-4 border-t border-gray-200/70 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3 bg-white">
                  {group.services.map(([name, desc]) => (
                    <Link
                      href="/contact-us"
                      key={name}
                      className="group/card flex flex-col rounded-2xl border border-gray-200/80 bg-[#F8FAFF]/60 p-5 transition-all duration-300 hover:border-[#1C2BFF]/60 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(28,43,255,0.24)]"
                    >
                      <span className="font-display text-base font-bold text-[#0B0F19] group-hover/card:text-[#1C2BFF] transition-colors">
                        {name}
                      </span>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4A5670]">
                        {desc}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF]">
                        Explore the service
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </details>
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
              text="Not sure which service you need?"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5670]">
              Start with the next decision in front of you. We&apos;ll help turn it into a clear plan and a practical next step.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {waysToStart.map((item) => (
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
                  {item.price}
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
              text="Built for products that need trust."
              dimOpacity={0.28}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
              We plan security, privacy and operational controls alongside product requirements, with the right engineers involved from discovery through delivery.
            </p>
            <Link
              href="/security-and-compliance"
              className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-6 py-3 text-sm font-semibold text-white transition-colors"
            >
              View security standards
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {securityPillars.map(([title, text]) => (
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
              text="Questions about our services."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base text-[#4A5670]">
              Have a question about a specific project?{' '}
              <Link className="font-semibold text-[#1C2BFF] hover:underline" href="/contact-us">
                Talk with our team.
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
              <EyebrowPill tone="dark" className="mb-4">
                LET&apos;S TALK ABOUT YOUR PROJECT
              </EyebrowPill>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-white">
                Tell us what you&apos;re building.
              </h2>
              <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-white/90">
                Start with a conversation with a senior engineer. We&apos;ll help clarify scope, approach, timing and cost so you can decide what to do next.
              </p>
              <ul className="mt-7 grid gap-2.5 text-sm text-white/95 sm:grid-cols-2">
                {[
                  'A senior engineer involved from the start',
                  'A written scope and clear estimate',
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
