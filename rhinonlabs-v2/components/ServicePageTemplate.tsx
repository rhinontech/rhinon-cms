'use client';
import { HeroBackdrop, SectionDoodles, sectionTint, themeFor } from "@/components/doodles/TemplateDoodles";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

import Link from 'next/link';
import type { ReactNode } from 'react';
import { inAnswers } from '@/lib/utils';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { ServicePageData, SharedData } from '@/types/servicePage';
import {
  TemplateFaqList,
  TemplateInteractiveSteps,
  TemplateProjectSlider,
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

  const sections: { key: string; eyebrow?: string; title: string; body: (isDark: boolean) => ReactNode }[] = [];
  const add = (cond: unknown, sec: (typeof sections)[number]) => {
    if (cond) sections.push(sec);
  };

  add(has(s.answers), {
    key: 'answers',
    eyebrow: 'In brief',
    title: `${s.nav}, ${inAnswers(s.answers?.length ?? 0)}`,
    body: (isDark) => (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {s.answers?.map((a, idx) => (
            <TemplateSpotlightCard key={a.title} dark={isDark} className="p-6">
              <div className="space-y-2.5">
                <span className={`font-label text-[11px] font-semibold tabular-nums ${isDark ? 'text-[#8FA6FF]' : 'text-[#002C70]'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className={`font-display text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>
                  {a.title}
                </h3>
                <p className={`text-[15px] leading-7 ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>{a.text}</p>
              </div>
            </TemplateSpotlightCard>
          ))}
        </div>
        <div
          className={`p-6 rounded-2xl border flex flex-wrap items-center justify-between gap-4 ${
            isDark
              ? 'border-[#1F2A44] bg-[#111827]/85'
              : 'border-[#E3E8F2] bg-white/90 backdrop-blur-md shadow-[0_12px_32px_-24px_rgba(11,15,25,0.2)]'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[#002C70]/15 text-[#002C70] flex items-center justify-center font-bold shrink-0">
              <Img src={shared.founder.photo} alt={shared.founder.name} fallback={initials(shared.founder.name)} />
            </div>
            <div>
              <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>{shared.founder.name}</div>
              <div className={`text-xs ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>{shared.founder.role}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/schedule-call"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#002C70] hover:bg-[#001F52] hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_12px_28px_-10px_rgba(28,43,255,0.55)] transition-all text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Get my quote <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 rounded-full border text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isDark
                  ? 'border-[#2A3555] text-white hover:bg-white/5'
                  : 'border-[#CBD5E1] text-[#0B0F19] hover:bg-[#F2F5FC]'
              }`}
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
    body: (isDark) => (
      <div className="space-y-10">
        <div className="space-y-4 max-w-3xl">
          {s.overview?.paragraphs.map((p, i) => (
            <p key={i} className={`text-base leading-relaxed ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>
              {p}
            </p>
          ))}
        </div>
        {s.workflow && (
          <div className="space-y-5">
            <h3 className={`font-display text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>
              {s.workflow.title}
            </h3>
            <TemplateInteractiveSteps
              dark={isDark}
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
    body: (isDark) => (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {s.offerings?.items.map((item) => (
          <TemplateSpotlightCard key={item.title} dark={isDark} className="p-6">
            <div className="space-y-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs tabular-nums ${
                  isDark ? 'bg-[#002C70]/20 text-[#8FA6FF]' : 'bg-[#EEF3FF] text-[#002C70]'
                }`}
              >
                {initials(item.title)}
              </div>
              <h3 className={`font-display text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>
                {item.title}
              </h3>
              <p className={`text-[15px] leading-7 ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>{item.text}</p>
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
    body: (isDark) => (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {s.edge?.items.map((item, idx) => (
          <TemplateSpotlightCard key={item.title} dark={isDark} className="p-6">
            <div className="space-y-2.5">
              <span className={`font-label text-[11px] font-semibold tabular-nums ${isDark ? 'text-[#8FA6FF]' : 'text-[#002C70]'}`}>
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3 className={`font-display text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>
                {item.title}
              </h3>
              <p className={`text-[15px] leading-7 ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>{item.text}</p>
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
    body: (isDark) => (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.pilot?.columns.map((col) => (
            <TemplateSpotlightCard key={col.heading} dark={isDark} className="p-7">
              <div className="space-y-4">
                <h3 className={`font-display text-xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>
                  {col.heading}
                </h3>
                <ul className={`space-y-2.5 text-sm ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-[#8FA6FF]' : 'text-[#002C70]'}`}
                        aria-hidden="true"
                      />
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
            className="inline-flex items-center gap-2 justify-center px-7 py-3.5 rounded-full bg-[#002C70] hover:bg-[#001F52] hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_12px_28px_-10px_rgba(28,43,255,0.55)] transition-all text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            {s.pilot.cta} <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        )}
      </div>
    ),
  });

  add(has(shared.projects), {
    key: 'work',
    eyebrow: 'Delivered work',
    title: 'Platforms we built and run.',
    body: () => <TemplateProjectSlider projects={shared.projects} />,
  });

  add(has(shared.testimonials), {
    key: 'refs',
    eyebrow: 'Client references',
    title: 'Signed references from teams we built for.',
    body: (isDark) => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shared.testimonials.map((t) => (
          <TemplateSpotlightCard key={t.name + t.role} dark={isDark} className="p-7">
            <figure className="space-y-5 flex flex-col justify-between h-full">
              <blockquote className={`text-base leading-relaxed ${isDark ? 'text-white/90' : 'text-[#0B0F19]'}`}>
                “{t.quote}”
              </blockquote>
              <figcaption className="text-sm flex items-center gap-3 pt-2 border-t border-current/10">
                {t.photo ? (
                  <img
                    src={t.photo}
                    alt={t.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <span className="w-10 h-10 rounded-full bg-[#002C70] text-white flex items-center justify-center font-bold text-xs shrink-0">
                    {initials(t.name)}
                  </span>
                )}
                <div>
                  <div className={`font-bold ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>{t.name}</div>
                  <div className={`text-xs ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>{t.role}</div>
                </div>
              </figcaption>
            </figure>
          </TemplateSpotlightCard>
        ))}
      </div>
    ),
  });

  add(has(how), {
    key: 'how',
    eyebrow: 'How we work',
    title: 'How we work together.',
    body: (isDark) => (
      <TemplateInteractiveSteps
        dark={isDark}
        columns={4}
        items={how.map((step) => ({ title: step.title, text: step.text }))}
      />
    ),
  });

  add(has(s.process), {
    key: 'process',
    eyebrow: 'Process',
    title: 'How we deliver.',
    body: (isDark) => (
      <TemplateInteractiveSteps
        dark={isDark}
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
    body: (isDark) => (
      <div className="space-y-7">
        {s.pricing?.range && (
          <div className={`font-display text-3xl sm:text-4xl font-extrabold tabular-nums ${isDark ? 'text-[#8FA6FF]' : 'text-[#002C70]'}`}>
            {s.pricing.range}
          </div>
        )}
        {s.pricing?.intro && (
          <p className={`max-w-2xl leading-relaxed ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>
            {s.pricing.intro}
          </p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {s.pricing?.factors.map((f) => (
            <TemplateSpotlightCard key={f.title} dark={isDark} className="p-6">
              <div className="space-y-2">
                <h3 className={`font-display text-lg font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>
                  {f.title}
                </h3>
                <p className={`text-[15px] leading-7 ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>{f.text}</p>
              </div>
            </TemplateSpotlightCard>
          ))}
        </div>
      </div>
    ),
  });

  add(after && (has(after.watch) || has(after.ship)), {
    key: 'afterLaunch',
    eyebrow: 'After launch',
    title: 'What happens after launch.',
    body: (isDark) => (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {has(after.watch) && (
          <TemplateSpotlightCard dark={isDark} className="p-7">
            <div className="space-y-3">
              <h3 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>What we watch</h3>
              <ul className={`space-y-2.5 text-sm ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>
                {after.watch.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-[#8FA6FF]' : 'text-[#002C70]'}`} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </TemplateSpotlightCard>
        )}
        {has(after.ship) && (
          <TemplateSpotlightCard dark={isDark} className="p-7">
            <div className="space-y-3">
              <h3 className={`font-display text-xl font-bold ${isDark ? 'text-white' : 'text-[#0B0F19]'}`}>What we ship</h3>
              <ul className={`space-y-2.5 text-sm ${isDark ? 'text-[#A3B8CC]' : 'text-[#0B0F19]'}`}>
                {after.ship.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? 'text-[#8FA6FF]' : 'text-[#002C70]'}`} aria-hidden="true" />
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
    body: (isDark) => <TemplateFaqList items={s.faqs ?? []} dark={isDark} />,
  });

  return (
    <div className="bg-transparent text-[#0B0F19] font-body">
      {/* Hero with clean flat vector SaaS illustration background */}
      <section className="relative overflow-hidden bg-[#EEF8FF] text-[#0B0F19] border-b border-[#E3E8F2]">
        <HeroBackdrop seed={s.slug} palette={themeFor("services")} family={s.category === "ai-ml" ? "ai-ml" : "services"} image={s.hero.image || undefined} />

        <div className="max-w-8xl box-content mx-auto px-5 sm:px-8 py-24 sm:py-32 relative z-10">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#002C70]">
              Services · {s.nav}
            </p>
            <ScrollRevealText
              as="h1"
              text={s.hero.title}
              accentLastWord
              className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-[-0.04em] text-[#0B0F19] leading-[1.06] text-balance"
            />
            <p className="text-base sm:text-lg text-[#0B0F19] leading-8 max-w-xl">{s.hero.intro}</p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/schedule-call"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#002C70] hover:bg-[#001F52] hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_12px_28px_-10px_rgba(28,43,255,0.55)] transition-all text-white text-sm font-semibold shadow-[0_12px_28px_-10px_rgba(28,43,255,0.45)] transition-colors whitespace-nowrap shrink-0"
              >
                {s.hero.ctaLabel || 'Book a Free Discovery Call'}
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              {s.hero.ndaNote && <span className="text-xs text-[#0B0F19]">{s.hero.ndaNote}</span>}
            </div>
            {has(shared.trustBadges) && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-[#0B0F19]/10 text-xs font-medium text-[#0B0F19]">
                {shared.trustBadges.map((badge, i) => (
                  <span key={badge} className="inline-flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true" className="text-[#CBD5E1]">·</span>}
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Alternating Transparent / Obsidian Sections */}
      {sections.map((sec, idx) => {
        const isDark = idx % 2 === 1;
        return (
          <section
            key={sec.key}
            id={`sec-${sec.key}`}
            className={`relative overflow-hidden scroll-mt-32 py-16 sm:py-20 ${
              isDark ? 'bg-[#0B0F19] text-white' : `${sectionTint(idx / 2)} text-[#0B0F19] border-t border-gray-100`
            }`}
          >
            <SectionDoodles seed={`${s.slug}-${sec.key}`} palette={themeFor("services")} dark={isDark} />
            <div className="relative max-w-8xl box-content mx-auto px-5 sm:px-8 space-y-8 sm:space-y-10">
              <div className="space-y-2.5 max-w-2xl">
                {sec.eyebrow && (
                  <span
                    className={`font-label text-xs uppercase tracking-[0.14em] font-semibold block ${
                      isDark ? 'text-[#8FA6FF]' : 'text-[#002C70]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {sec.eyebrow}
                  </span>
                )}
                <ScrollRevealText
                  as="h2"
                  text={sec.title}
                  accentLastWord
                  className="font-display text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-[-0.035em] leading-tight text-balance"
                />
              </div>
              {sec.body(isDark)}
            </div>
          </section>
        );
      })}

      {/* Offices & Direct Contact */}
      {has(shared.offices) && (
        <section className="py-14 bg-[#F2F5FC]/80 backdrop-blur-xs border-t border-[#E3E8F2] text-[#0B0F19]">
          <div className="max-w-8xl box-content mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {shared.offices.map((office) => (
              <TemplateSpotlightCard key={office.city} className="p-6">
                <div className="space-y-1.5">
                  <div className="font-display text-lg font-bold text-[#0B0F19]">{office.city}</div>
                  <p className="text-sm text-[#0B0F19]">{office.address}</p>
                  <p className="text-xs text-[#002C70] font-medium pt-1 tabular-nums">
                    {office.phone} · {office.email}
                  </p>
                </div>
              </TemplateSpotlightCard>
            ))}
            <TemplateSpotlightCard className="p-6">
              <div className="space-y-3 flex flex-col justify-between h-full">
                <div>
                  <div className="font-display text-lg font-bold text-[#0B0F19]">Direct Desk</div>
                  <p className="text-sm text-[#0B0F19] mt-1">{shared.contact.email}</p>
                  <p className="text-sm text-[#0B0F19] tabular-nums">{shared.contact.phone}</p>
                </div>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#002C70] hover:bg-[#001F52] hover:-translate-y-0.5 active:translate-y-0 hover:shadow-[0_12px_28px_-10px_rgba(28,43,255,0.55)] transition-all text-white text-xs font-semibold transition-colors w-fit whitespace-nowrap shrink-0"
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
