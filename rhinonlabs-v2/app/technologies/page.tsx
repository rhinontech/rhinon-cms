import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadLink } from '@/components/lead/LeadLink';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import { ArrowRight } from 'lucide-react';
import { TechLogo } from '@/components/DeveloperRoleCard';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { contentPagePath } from '@/lib/contentPaths';
import { fetchAllPublishedSolutions } from '@/lib/servicePages';
import { SITE_URL } from '@/lib/site';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Technologies We Build With | Rhinon Labs',
  description:
    'Explore the modern web, mobile, backend, cloud, and AI technologies Rhinon Labs uses to ship fast, scalable, production-grade software.',
  alternates: { canonical: `${SITE_URL}/technologies` },
};

const TECH_HERO_METRICS = [
  { value: '20+', label: 'Production stacks' },
  { value: '2–4 wks', label: 'Sprint delivery' },
  { value: '100%', label: 'Code & IP ownership' },
  { value: 'NDA', label: 'Signed before discovery' },
  { value: '12 h', label: 'Senior architect reply' },
];

const TECH_CATEGORIES = [
  {
    eyebrow: 'Frontend & Web',
    title: 'Fast, SEO-ready web interfaces',
    description:
      'Next.js, React, Vue, Angular, and TypeScript apps tuned for Core Web Vitals and responsive UX.',
    links: [
      { label: 'Services →', href: '/services' },
      { label: 'Hire Developers →', href: '/hire-developers' },
    ],
  },
  {
    eyebrow: 'Mobile Apps',
    title: 'Cross-platform & native experiences',
    description:
      'React Native, Flutter, Swift, and Kotlin applications built for iOS and Android scale.',
    links: [
      { label: 'Case Studies →', href: '/case-studies' },
      { label: 'Solutions →', href: '/solutions' },
    ],
  },
  {
    eyebrow: 'Backend & APIs',
    title: 'Scalable services & integrations',
    description:
      'Node.js, Python, Java, PHP/Laravel, and .NET APIs with strong typing, auth, and audit logs.',
    links: [
      { label: 'How We Work →', href: '/how-we-work' },
      { label: 'Schedule a Call →', href: '/schedule-call' },
    ],
  },
  {
    eyebrow: 'AI & Automation',
    title: 'Production LLMs, RAG & workflows',
    description:
      'OpenAI, Claude, Gemini, LangGraph, vector databases, and n8n automation engineered for reliability.',
    links: [
      { label: 'AI Platforms →', href: '/ai-platforms' },
      { label: 'AI Cost Calculator →', href: '/ai-cost-calculator' },
    ],
  },
  {
    eyebrow: 'Cloud & DevOps',
    title: 'Secure, observable infrastructure',
    description:
      'AWS, Azure, GCP, Docker, Terraform, and CI/CD pipelines running inside your own cloud accounts.',
    links: [
      { label: 'Security & Compliance →', href: '/security-and-compliance' },
      { label: 'IP Protection →', href: '/ip-protection' },
    ],
  },
  {
    eyebrow: 'Commerce & CMS',
    title: 'Storefronts & editorial platforms',
    description:
      'Shopify, WordPress, and headless CMS workflows built for fast publishing and conversion.',
    links: [
      { label: 'Contact Us →', href: '/contact-us' },
      { label: 'About Rhinon Labs →', href: '/about' },
    ],
  },
];

export default async function TechnologiesPage() {
  const techPages = await fetchAllPublishedSolutions('technologies');

  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <main className="mx-auto max-w-8xl box-content space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16 lg:px-8">
        {/* Hero */}
        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-10 lg:p-12">
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
            <Link href="/" className="transition-colors hover:text-[#002C70]">
              Home
            </Link>{' '}
            / Technologies
          </p>

          <div className="mt-5">
            <EyebrowPill>Our Technology Stack</EyebrowPill>
          </div>

          <ScrollRevealText
            as="h1"
            text="Modern Technologies Built for Speed, Scale, and AI"
            accentLastWord
            className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
            We choose proven frameworks, cloud platforms, and{' '}
            <strong className="font-semibold text-[#0B0F19]">AI infrastructure</strong> that match
            your product goals, team skills, and long-term maintenance budget.{' '}
            <strong className="font-semibold text-[#0B0F19]">Full code &amp; IP ownership.</strong>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <LeadTrigger
              cta="hub.technologies.hero"
              interest="Choosing a technology stack"
              className="rounded-full bg-[#002C70] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#001F52] hover:shadow-lg hover:shadow-[#002C70]/25"
            >
              Discuss Your Stack
            </LeadTrigger>
            <a
              href={techPages.length ? '#all-technologies' : '#capabilities'}
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70]/40 hover:bg-[#EEF3FF]"
            >
              Browse technologies →
            </a>
          </div>
          <p className="mt-3 text-xs font-medium text-[#4A5670]">
            NDA signed before discovery. Senior architect replies within 12 hours.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {TECH_HERO_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#0B0F19] p-3.5 text-white last:col-span-2 sm:p-4 sm:last:col-span-1"
              >
                <div className="font-display text-lg font-extrabold sm:text-2xl">{m.value}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All CMS Technologies */}
        {techPages.length > 0 && (
          <section id="all-technologies" className="scroll-mt-24 space-y-6">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
                All Technologies
              </p>
              <ScrollRevealText
                as="h2"
                text="Explore our engineering capabilities by technology."
                className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {techPages.map(({ nav, slug }) => (
                <Link
                  key={slug}
                  href={contentPagePath('technologies', slug)}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#E3E8F2] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#002C70]/40 hover:shadow-lg active:scale-[0.99] sm:p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E3E8F2] bg-white shadow-xs transition-transform group-hover:scale-105 [&_svg]:h-full [&_svg]:w-full">
                        <TechLogo name={nav} />
                      </div>
                      <span className="rounded-full bg-[#F2F5FC] px-3 py-1 font-label text-[11px] font-semibold text-[#002C70]">
                        Technology
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#0B0F19] transition-colors group-hover:text-[#002C70] sm:text-xl">
                      {nav}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                      Production architecture, development, and optimization tailored to your
                      roadmap and scale.
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#002C70] group-hover:underline">
                    Explore {nav} →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Core Capabilities */}
        <section id="capabilities" className="scroll-mt-24 space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Core Capabilities
            </p>
            <ScrollRevealText
              as="h2"
              text="Full-stack expertise across every layer of your product."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TECH_CATEGORIES.map((item) => (
              <div
                key={item.eyebrow}
                className="rounded-2xl border border-[#DCE3F2] bg-[#F0F3FA] p-6 transition-all hover:border-[#002C70]/40 hover:shadow-lg"
              >
                <p className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-[#002C70]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B0F19]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-4">
                  {item.links.map((link) => (
                    <LeadLink
                      key={link.label}
                      href={link.href}
                      cta={`hub.technologies.${item.eyebrow.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                      interest={item.title}
                      className="text-xs font-semibold text-[#002C70] hover:underline"
                    >
                      {link.label}
                    </LeadLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <ScrollPanel tone="gradient" className="py-14 sm:py-20">
        <div className={`${PANEL_CONTAINER} px-4 text-center sm:px-6`}>
          <ScrollRevealText
            as="h2"
            text="Not Sure Which Stack Fits Your Product?"
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
            Book a 30-minute call with a senior architect to map the right technologies for your
            build.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LeadTrigger
              schedule
              cta="hub.technologies.final"
              interest="Choosing a technology stack"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#002C70] transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span>Schedule 30-Min Call</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </LeadTrigger>
          </div>
        </div>
      </ScrollPanel>
      {/* Breathing room between the last panel and the footer */}
      <div aria-hidden="true" className="h-16 sm:h-24" />
    </div>
  );
}
