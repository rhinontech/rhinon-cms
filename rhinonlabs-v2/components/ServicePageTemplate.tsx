'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { inAnswers } from '@/lib/utils';
import { ArrowUpRight, Check } from 'lucide-react';
import type { ServicePageData, SharedData } from '@/types/servicePage';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import {
  SplitHeroTitle,
  TemplateFaqList,
  TemplateInteractiveSteps,
  TemplateProjectSlider,
  TemplateTestimonialSlider,
  TemplateSpotlightCard,
} from './TemplateInteractiveUI';

const has = <T,>(a?: T[]) => !!a && a.length > 0;
const initials = (n: string) =>
  n
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');

const Img = ({ src, alt, fallback }: { src?: string; alt: string; fallback: ReactNode }) =>
  src ? (
    <img src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
  ) : (
    <>{fallback}</>
  );

export default function ServicePageTemplate({ s, shared }: { s: ServicePageData; shared: SharedData }) {
  const how = has(s.how) ? s.how! : shared.defaultHow;
  const after = s.afterLaunch ?? shared.defaultAfterLaunch;
  const wa = `https://wa.me/${shared.contact.whatsapp}`;

  const sections: { key: string; eyebrow?: string; title: string; dark?: boolean; body: (dark: boolean) => ReactNode }[] = [];
  const add = (cond: unknown, sec: (typeof sections)[number]) => {
    if (cond) sections.push(sec);
  };

  add(has(s.answers), {
    key: 'answers',
    eyebrow: 'In Brief',
    title: `${s.hero.title}, ${inAnswers(s.answers?.length ?? 0)}`,
    body: () => (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {s.answers?.map((a, idx) => (
            <TemplateSpotlightCard key={a.title} className="p-7">
              <div className="space-y-2.5">
                <span className="font-label text-xs font-semibold tabular-nums text-[#1C2BFF]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                  {a.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5670]">{a.text}</p>
              </div>
            </TemplateSpotlightCard>
          ))}
        </div>

        <div className="p-6 sm:p-7 rounded-3xl bg-[#0B0F19] text-white border border-white/10 shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[#1C2BFF] text-white flex items-center justify-center font-bold shrink-0 ring-2 ring-white/15">
              <Img src={shared.founder.photo} alt={shared.founder.name} fallback={initials(shared.founder.name)} />
            </div>
            <div>
              <div className="font-display font-bold text-sm text-white">{shared.founder.name}</div>
              <div className="text-xs text-[#CBD5E1]">{shared.founder.role}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/schedule-call"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Get My Quote</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    ),
  });

  add(s.overview, {
    key: 'overview',
    eyebrow: 'Overview',
    title: s.overview?.title ?? '',
    body: () => (
      <div className="space-y-10">
        <div className="space-y-4 max-w-3xl">
          {s.overview?.paragraphs.map((p, i) => (
            <p key={i} className="text-base sm:text-lg leading-relaxed text-[#4A5670]">
              {p}
            </p>
          ))}
        </div>
        {s.workflow && (
          <div className="space-y-5">
            <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#0B0F19]">
              {s.workflow.title}
            </h3>
            <TemplateInteractiveSteps
              columns={3}
              items={s.workflow.steps.map((x) => ({ title: x.title, text: x.text }))}
            />
          </div>
        )}
      </div>
    ),
  });

  add(s.offerings && has(s.offerings.items), {
    key: 'offerings',
    eyebrow: 'Services',
    title: s.offerings?.title ?? '',
    body: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {s.offerings?.items.map((item) => (
          <TemplateSpotlightCard key={item.title} className="p-7">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] flex items-center justify-center font-label font-bold text-xs tabular-nums">
                {initials(item.title)}
              </div>
              <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5670]">{item.text}</p>
            </div>
          </TemplateSpotlightCard>
        ))}
      </div>
    ),
  });

  add(s.edge && has(s.edge.items), {
    key: 'edge',
    eyebrow: 'Capabilities',
    title: s.edge?.title ?? '',
    body: () => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {s.edge?.items.map((item, idx) => (
          <TemplateSpotlightCard key={item.title} className="p-7">
            <div className="space-y-2.5">
              <span className="font-label text-xs font-semibold tabular-nums text-[#1C2BFF]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5670]">{item.text}</p>
            </div>
          </TemplateSpotlightCard>
        ))}
      </div>
    ),
  });

  add(s.pilot && has(s.pilot.columns), {
    key: 'pilot',
    eyebrow: 'Discovery',
    title: s.pilot?.title ?? '',
    body: () => (
      <div className="space-y-7">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.pilot?.columns.map((col) => (
            <TemplateSpotlightCard key={col.heading} className="p-7 sm:p-8">
              <div className="space-y-4">
                <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                  {col.heading}
                </h3>
                <ul className="space-y-3 text-sm sm:text-[15px] text-[#4A5670]">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 shrink-0 mt-1 text-[#1C2BFF]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TemplateSpotlightCard>
          ))}
        </div>
        {s.pilot?.cta && (
          <Link
            href="/schedule-call"
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>{s.pilot.cta}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        )}
      </div>
    ),
  });

  add(has(shared.projects), {
    key: 'work',
    eyebrow: 'Delivered Work',
    title: 'Platforms we built and run.',
    dark: true,
    body: (dark) => <TemplateProjectSlider projects={shared.projects} dark={dark} />,
  });

  add(has(shared.testimonials), {
    key: 'refs',
    eyebrow: 'Client References',
    title: 'Signed references from teams we built for.',
    body: (dark) => <TemplateTestimonialSlider testimonials={shared.testimonials} dark={dark} />,
  });

  add(has(how), {
    key: 'how',
    eyebrow: 'How We Work',
    title: 'How we work together.',
    body: () => (
      <TemplateInteractiveSteps
        columns={4}
        items={how.map((step) => ({ title: step.title, text: step.text }))}
      />
    ),
  });

  add(has(s.process), {
    key: 'process',
    eyebrow: 'Process',
    title: 'How we deliver.',
    body: () => (
      <TemplateInteractiveSteps
        columns={5}
        items={(s.process ?? []).map((st) => ({
          title: st.title,
          text: st.text,
          footer: st.deliverable,
        }))}
      />
    ),
  });

  add(s.pricing, {
    key: 'pricing',
    eyebrow: 'Pricing',
    title: s.pricing?.title ?? '',
    dark: true,
    body: (dark) => (
      <div className="space-y-7">
        {s.pricing?.range && (
          <div className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums text-[#7C97FF]">
            {s.pricing.range}
          </div>
        )}
        {s.pricing?.intro && (
          <p className="max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
            {s.pricing.intro}
          </p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.pricing?.factors.map((f) => (
            <TemplateSpotlightCard key={f.title} dark={dark} className="p-7">
              <div className="space-y-2">
                <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-white">
                  {f.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">{f.text}</p>
              </div>
            </TemplateSpotlightCard>
          ))}
        </div>
      </div>
    ),
  });

  add(after && (has(after.watch) || has(after.ship)), {
    key: 'afterLaunch',
    eyebrow: 'After Launch',
    title: 'What happens after launch.',
    body: () => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {has(after.watch) && (
          <TemplateSpotlightCard className="p-7 sm:p-8">
            <div className="space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#0B0F19]">What we watch</h3>
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#4A5670]">
                {after.watch.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 shrink-0 mt-1 text-[#1C2BFF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TemplateSpotlightCard>
        )}
        {has(after.ship) && (
          <TemplateSpotlightCard className="p-7 sm:p-8">
            <div className="space-y-4">
              <h3 className="font-display text-xl font-extrabold text-[#0B0F19]">What we ship</h3>
              <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#4A5670]">
                {after.ship.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 shrink-0 mt-1 text-[#1C2BFF]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TemplateSpotlightCard>
        )}
      </div>
    ),
  });

  add(has(s.faqs), {
    key: 'faqs',
    eyebrow: 'FAQs',
    title: 'Frequently asked questions.',
    body: () => <TemplateFaqList items={s.faqs ?? []} />,
  });

  return (
    <div className="text-[#0B0F19] font-body">
      {/* Hero with Restored Services Template Background Image */}
      <section className="relative overflow-hidden bg-[#EEF8FF] pt-14 sm:pt-20 pb-16 sm:pb-24 border-b border-gray-200/70">
        <img
          src="/images/photos/template-services-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF8FF]/95 via-[#EEF8FF]/75 to-transparent lg:from-[#EEF8FF]/85 lg:via-[#EEF8FF]/35 lg:to-transparent"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="max-w-2xl space-y-6">
            <EyebrowPill>Services · {s.nav}</EyebrowPill>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] text-[#0B0F19] leading-[1.04]">
              <SplitHeroTitle title={s.hero.title} />
            </h1>
            <p className="text-base sm:text-lg text-[#364156] leading-relaxed max-w-xl">
              {s.hero.intro}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/schedule-call"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold shadow-[0_14px_30px_-14px_rgba(28,43,255,0.6)] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{s.hero.ctaLabel || 'Book a Free Discovery Call'}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 text-[#0B0F19] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                Chat on WhatsApp
              </a>
            </div>
            {s.hero.ndaNote && <p className="text-xs text-[#4A5670]">{s.hero.ndaNote}</p>}
            {has(shared.trustBadges) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-5 border-t border-gray-300/60 font-label text-xs uppercase tracking-[0.1em] text-[#4A5670]">
                {shared.trustBadges.map((badge, i) => (
                  <span key={badge} className="inline-flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Alternating Transparent (SpiderWeb) / Soft Translucent / Strategic Dark Sections */}
      {sections.map((sec, idx) => {
        const isDark = Boolean(sec.dark);
        const isSoft = !isDark && idx % 2 === 0;
        return (
          <section
            key={sec.key}
            id={`sec-${sec.key}`}
            className={`scroll-mt-28 py-20 sm:py-24 ${
              isDark
                ? 'bg-[#0B0F19] text-white relative overflow-hidden'
                : isSoft
                  ? 'bg-[#F2F5FC]/70 border-y border-gray-200/70'
                  : ''
            }`}
          >
            {isDark && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.65), transparent 70%)' }}
              />
            )}
            <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10 relative z-10">
              <div className="space-y-4 max-w-3xl">
                {sec.eyebrow && (
                  <EyebrowPill tone={isDark ? 'dark' : 'light'}>
                    {String(idx + 1).padStart(2, '0')} · {sec.eyebrow}
                  </EyebrowPill>
                )}
                <ScrollRevealText
                  text={sec.title}
                  dimOpacity={isDark ? 0.28 : 0.16}
                  className={`font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] ${
                    isDark ? 'text-white' : 'text-[#0B0F19]'
                  }`}
                />
              </div>
              {sec.body(isDark)}
            </div>
          </section>
        );
      })}

      {/* Offices & Direct Contact */}
      {has(shared.offices) && (
        <section className="py-16 sm:py-20 border-t border-gray-200/70 text-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {shared.offices.map((office) => (
              <TemplateSpotlightCard key={office.city} className="p-7">
                <div className="space-y-2">
                  <div className="font-display text-lg font-extrabold text-[#0B0F19]">{office.city}</div>
                  <p className="text-sm text-[#4A5670]">{office.address}</p>
                  <p className="text-xs text-[#1C2BFF] font-semibold pt-1 tabular-nums">
                    {office.phone} · {office.email}
                  </p>
                </div>
              </TemplateSpotlightCard>
            ))}
            <TemplateSpotlightCard className="p-7">
              <div className="space-y-4 flex flex-col justify-between h-full">
                <div>
                  <div className="font-display text-lg font-extrabold text-[#0B0F19]">Direct Desk</div>
                  <p className="text-sm text-[#4A5670] mt-1">{shared.contact.email}</p>
                  <p className="text-sm text-[#4A5670] tabular-nums">{shared.contact.phone}</p>
                </div>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-xs font-semibold transition-colors w-fit whitespace-nowrap shrink-0"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </TemplateSpotlightCard>
          </div>
        </section>
      )}
    </div>
  );
}
