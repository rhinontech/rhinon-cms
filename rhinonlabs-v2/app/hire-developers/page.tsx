import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import { ArrowRight } from 'lucide-react';
import {
  AI_ML_ROLES,
  BACKEND_CLOUD_ROLES,
  FULLSTACK_ROLES,
  HIRE_HERO_METRICS,
  HIRING_CATEGORIES,
} from '@/data/hire-developers';
import { DeveloperRoleCard, NeedARoleCard, TechLogo } from '@/components/DeveloperRoleCard';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { contentPagePath } from '@/lib/contentPaths';
import { fetchAllPublishedSolutions } from '@/lib/servicePages';
import { SITE_URL } from '@/lib/site';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Hire Senior Developers & AI Engineers | Rhinon Labs',
  description:
    'Hire vetted AI engineers, Java, Python, React, Next.js, full-stack, and cloud developers from Rhinon Labs. NDA first, flexible engagement, full IP ownership.',
  alternates: { canonical: `${SITE_URL}/hire-developers` },
};

export default async function HireDevelopersPage() {
  const cmsRoles = await fetchAllPublishedSolutions('hire-developers');

  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <main className="mx-auto max-w-8xl box-content space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16 lg:px-8">
        {/* Hero */}
        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-10 lg:p-12">
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
            <Link href="/" className="transition-colors hover:text-[#002C70]">
              Home
            </Link>{' '}
            / Hire Developers
          </p>

          <div className="mt-5">
            <EyebrowPill>Senior Engineering Talent</EyebrowPill>
          </div>

          <ScrollRevealText
            as="h1"
            text="Hire Senior Developers and AI Engineers Ready to Ship"
            accentLastWord
            className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
            Skip months of recruiting and screening. Rhinon Labs embeds vetted{' '}
            <strong className="font-semibold text-[#0B0F19]">AI engineers</strong>,{' '}
            <strong className="font-semibold text-[#0B0F19]">Java, Python &amp; Node.js developers</strong>,
            and <strong className="font-semibold text-[#0B0F19]">Next.js &amp; mobile specialists</strong>{' '}
            directly into your team. <strong className="font-semibold text-[#0B0F19]">Mutual NDA first.</strong>
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <LeadTrigger
              form="hire"
              cta="hub.hire.hero"
              className="rounded-full bg-[#002C70] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#001F52] hover:shadow-lg hover:shadow-[#002C70]/25"
            >
              Hire Developers
            </LeadTrigger>
            <a
              href={cmsRoles.length ? '#all-roles' : '#ai-ml-roles'}
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70]/40 hover:bg-[#EEF3FF]"
            >
              Browse roles →
            </a>
          </div>
          <p className="mt-3 text-xs font-medium text-[#4A5670]">
            NDA signed before discovery. Shortlist delivered within 48 hours.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {HIRE_HERO_METRICS.map((m) => (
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

        {/* All CMS Developer Roles (Java Developer, etc.) */}
        {cmsRoles.length > 0 && (
          <section id="all-roles" className="scroll-mt-24 space-y-6">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
                All Developer Roles
              </p>
              <ScrollRevealText
                as="h2"
                text="Explore vetted specialists by technology and role."
                className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cmsRoles.map(({ nav, slug }) => (
                <Link
                  key={slug}
                  href={contentPagePath('hire-developers', slug)}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#E3E8F2] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#002C70]/40 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E3E8F2] bg-white shadow-xs transition-transform group-hover:scale-105 [&_svg]:h-full [&_svg]:w-full">
                        <TechLogo name={nav} />
                      </div>
                      <span className="rounded-full bg-[#F2F5FC] px-3 py-1 font-label text-[11px] font-semibold text-[#002C70]">
                        Dedicated Talent
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#0B0F19] transition-colors group-hover:text-[#002C70]">
                      {nav}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                      Senior engineers vetted for production delivery, clean code, and direct
                      collaboration inside your workflow.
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

        {/* Engagement Models */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Engagement Models
            </p>
            <ScrollRevealText
              as="h2"
              text="Flexible ways to scale your engineering team."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {HIRING_CATEGORIES.map((item) => (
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
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-xs font-semibold text-[#002C70] hover:underline"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI & Automation Roles */}
        <section id="ai-ml-roles" className="scroll-mt-24 space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              AI &amp; Automation Engineers
            </p>
            <ScrollRevealText
              as="h2"
              text="Hire specialists who ship production AI systems."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {AI_ML_ROLES.map((item) => (
              <DeveloperRoleCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Frontend & Full-Stack Roles */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Web &amp; Mobile Engineers
            </p>
            <ScrollRevealText
              as="h2"
              text="Senior builders for SaaS, web apps, and mobile products."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FULLSTACK_ROLES.map((item) => (
              <DeveloperRoleCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        {/* Backend & Cloud Roles */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Backend &amp; Cloud Engineers
            </p>
            <ScrollRevealText
              as="h2"
              text="Reliable APIs, infrastructure, and CI/CD ownership."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BACKEND_CLOUD_ROLES.map((item) => (
              <DeveloperRoleCard key={item.id} item={item} />
            ))}
            <NeedARoleCard
              title="Need a specific tech stack?"
              description="Tell us the role, seniority, and timeline you need and our team will share a vetted shortlist within 48 hours."
              ctaLabel="Request a Shortlist"
              ctaHref="/contact-us"
              lead={{ cta: "hub.hire.shortlist", form: "hire", title: "Request a shortlist", interest: "A stack not listed here" }}
            />
          </div>
        </section>
      </main>

      <ScrollPanel tone="gradient" className="py-14 sm:py-20">
        <div className={`${PANEL_CONTAINER} px-4 text-center sm:px-6`}>
          <ScrollRevealText
            as="h2"
            text="Ready to Add Senior Engineers to Your Team?"
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
            Book a 30-minute discovery call to discuss your roadmap, stack, and ideal start date.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LeadTrigger
              schedule
              cta="hub.hire.final"
              interest="Hiring developers"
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
