'use client';

import type { ReactNode } from 'react';
import type { ServicePageData, SharedData, Titled } from '@/types/servicePage';

const has = <T,>(a?: T[]) => !!a && a.length > 0;
const initials = (n: string) =>
  n
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');

const Img = ({ src, alt, fallback }: { src?: string; alt: string; fallback: ReactNode }) =>
  src ? <img src={src} alt={alt} loading="lazy" className="w-full h-full object-cover" /> : <>{fallback}</>;

export default function ServicePageTemplate({ s, shared }: { s: ServicePageData; shared: SharedData }) {
  const how = has(s.how) ? s.how! : shared.defaultHow;
  const after = s.afterLaunch ?? shared.defaultAfterLaunch;
  const wa = `https://wa.me/${shared.contact.whatsapp}`;

  const sections: { key: string; eyebrow?: string; title: string; body: ReactNode }[] = [];
  const add = (cond: unknown, sec: (typeof sections)[number]) => {
    if (cond) sections.push(sec);
  };

  add(has(s.answers), {
    key: 'answers',
    eyebrow: 'In brief',
    title: `${s.hero.title}, in six answers.`,
    body: (
      <div className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {s.answers?.map((a) => (
            <div key={a.title} className="p-6 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-2">
              <h3 className="font-display text-lg font-bold">{a.title}</h3>
              <p className="text-[15px] opacity-85 leading-7">{a.text}</p>
            </div>
          ))}
        </div>
        <div className="p-6 rounded-3xl border border-current/15 bg-current/[0.04] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-[#1C2BFF]/15 text-[#1C2BFF] flex items-center justify-center font-bold shrink-0">
              <Img src={shared.founder.photo} alt={shared.founder.name} fallback={initials(shared.founder.name)} />
            </div>
            <div>
              <div className="font-bold text-sm">{shared.founder.name}</div>
              <div className="text-xs opacity-70">{shared.founder.role}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/schedule-call" className="px-5 py-2.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors">
              Get my quote
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full border border-current/20 text-sm font-semibold hover:opacity-80 transition-opacity">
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
    body: (
      <div className="space-y-8">
        <div className="space-y-4 max-w-3xl">
          {s.overview?.paragraphs.map((p, i) => (
            <p key={i} className="text-base opacity-80 leading-relaxed">{p}</p>
          ))}
        </div>
        {s.workflow && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl font-bold">{s.workflow.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {s.workflow.steps.map((x) => (
                <div key={x.title} className="p-6 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-2">
                  <h4 className="font-display text-lg font-bold">{x.title}</h4>
                  <p className="text-[15px] opacity-85 leading-7">{x.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    ),
  });

  add(s.offerings && has(s.offerings.items), {
    key: 'offerings',
    eyebrow: 'Services',
    title: s.offerings?.title ?? '',
    body: (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {s.offerings?.items.map((item) => (
          <div key={item.title} className="p-6 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#1C2BFF]/10 text-[#1C2BFF] flex items-center justify-center font-bold text-xs">
              {initials(item.title)}
            </div>
            <h3 className="font-display text-lg font-bold">{item.title}</h3>
            <p className="text-[15px] opacity-85 leading-7">{item.text}</p>
          </div>
        ))}
      </div>
    ),
  });

  add(s.edge && has(s.edge.items), {
    key: 'edge',
    eyebrow: 'Capabilities',
    title: s.edge?.title ?? '',
    body: (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {s.edge?.items.map((item) => (
          <div key={item.title} className="p-6 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-2">
            <h3 className="font-display text-lg font-bold">{item.title}</h3>
            <p className="text-[15px] opacity-85 leading-7">{item.text}</p>
          </div>
        ))}
      </div>
    ),
  });

  add(s.pilot && has(s.pilot.columns), {
    key: 'pilot',
    eyebrow: 'Trial / Discovery',
    title: s.pilot?.title ?? '',
    body: (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.pilot?.columns.map((col) => (
            <div key={col.heading} className="p-7 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-3">
              <h3 className="font-display text-xl font-bold">{col.heading}</h3>
              <ul className="space-y-2 text-sm opacity-80 list-disc pl-5">
                {col.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {s.pilot?.cta && (
          <a
            href="/schedule-call"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors"
          >
            {s.pilot.cta}
          </a>
        )}
      </div>
    ),
  });

  add(has(shared.projects), {
    key: 'work',
    eyebrow: 'Delivered work',
    title: 'Platforms we built and run.',
    body: (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shared.projects.map((p, idx) => {
          const panelColors = ['bg-[#0D4F4B]', 'bg-[#4338CA]', 'bg-[#1E293B]', 'bg-[#1C2BFF]', 'bg-[#0F766E]', 'bg-[#6D28D9]'];
          const panelBg = panelColors[idx % panelColors.length];
          return (
            <a
              key={p.title}
              href={p.url ?? '#'}
              className="group overflow-hidden min-h-[410px] rounded-3xl border border-gray-200 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col bg-white"
            >
              {/* Top Image Half */}
              <div className="w-full h-52 overflow-hidden bg-gray-50 relative">
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-[#0B0F19] text-[11px] font-semibold shadow-sm">
                  {p.category}
                </span>
                {p.live && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 text-emerald-600 text-[11px] font-semibold shadow-sm">
                    ● Live
                  </span>
                )}
              </div>

              {/* Bottom Colored Panel */}
              <div className={`${panelBg} text-white p-6 flex-1 flex flex-col justify-between gap-5`}>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-bold text-white leading-snug">{p.title}</h3>
                  {p.description && (
                    <p className="text-sm text-white/80 leading-relaxed line-clamp-3">{p.description}</p>
                  )}
                </div>

                {(has(p.stats) || has(p.tags)) && (
                  <div className="space-y-3 pt-3 border-t border-white/15">
                    {has(p.stats) && (
                      <div className="flex gap-6">
                        {p.stats.slice(0, 2).map((x) => (
                          <div key={x.label}>
                            <div className="font-display font-bold text-xl text-white">{x.value}</div>
                            <div className="text-[11px] text-white/75">{x.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    {has(p.tags) && (
                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.map((t) => (
                          <span key={t} className="text-[10px] font-semibold uppercase tracking-wider text-white/80">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </a>
          );
        })}
      </div>
    ),
  });

  add(has(shared.testimonials), {
    key: 'refs',
    eyebrow: 'Client references',
    title: 'Signed references from teams we built for.',
    body: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shared.testimonials.map((t) => (
          <figure key={t.name + t.role} className="p-7 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-4">
            <blockquote className="text-base leading-relaxed">“{t.quote}”</blockquote>
            <figcaption className="text-sm flex items-center gap-3">
              {t.photo && (
                <img src={t.photo} alt={t.name} loading="lazy" className="w-10 h-10 rounded-full object-cover shrink-0" />
              )}
              <div>
                <div className="font-bold">{t.name}</div>
                <div className="opacity-70 text-xs">{t.role}</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    ),
  });

  add(has(how), {
    key: 'how',
    eyebrow: 'How we work',
    title: 'How we work together.',
    body: (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {how.map((step, idx) => (
          <div key={step.title} className="p-6 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-2">
            <div className="text-xs font-bold text-[#1C2BFF]">0{idx + 1}</div>
            <h3 className="font-display text-lg font-bold">{step.title}</h3>
            <p className="text-[15px] opacity-85 leading-7">{step.text}</p>
          </div>
        ))}
      </div>
    ),
  });

  add(has(s.process), {
    key: 'process',
    eyebrow: 'Process',
    title: 'How we deliver.',
    body: (
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {s.process?.map((st, idx) => (
          <div key={st.title} className="p-5 rounded-2xl border border-current/10 bg-current/[0.03] space-y-2">
            <div className="text-xs font-bold text-[#1C2BFF]">0{idx + 1}</div>
            <h3 className="font-display text-base font-bold">{st.title}</h3>
            <p className="text-xs opacity-75">{st.text}</p>
            <div className="text-[11px] font-semibold pt-1">{st.deliverable}</div>
          </div>
        ))}
      </div>
    ),
  });

  add(s.pricing, {
    key: 'pricing',
    eyebrow: 'Pricing',
    title: s.pricing?.title ?? '',
    body: (
      <div className="space-y-6">
        {s.pricing?.range && <div className="font-display text-3xl font-bold text-[#1C2BFF]">{s.pricing.range}</div>}
        {s.pricing?.intro && <p className="opacity-80 max-w-2xl">{s.pricing.intro}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {s.pricing?.factors.map((f) => (
            <div key={f.title} className="p-6 rounded-3xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-2">
              <h3 className="font-display text-lg font-bold">{f.title}</h3>
              <p className="text-[15px] opacity-85 leading-7">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  });

  add(after && (has(after.watch) || has(after.ship)), {
    key: 'afterLaunch',
    eyebrow: 'After launch',
    title: 'What happens after launch.',
    body: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {has(after.watch) && (
          <div className="p-7 rounded-3xl border border-current/10 bg-current/[0.03] space-y-3">
            <h3 className="font-display text-xl font-bold">What we watch</h3>
            <ul className="space-y-2 text-sm opacity-80 list-disc pl-5">
              {after.watch.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        {has(after.ship) && (
          <div className="p-7 rounded-3xl border border-current/10 bg-current/[0.03] space-y-3">
            <h3 className="font-display text-xl font-bold">What we ship</h3>
            <ul className="space-y-2 text-sm opacity-80 list-disc pl-5">
              {after.ship.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    ),
  });

  add(has(s.faqs), {
    key: 'faqs',
    eyebrow: 'FAQs',
    title: 'Frequently asked questions.',
    body: (
      <div className="space-y-3 max-w-3xl">
        {s.faqs?.map((f) => (
          <div key={f.q} className="p-6 rounded-2xl border border-current/10 bg-current/[0.03] shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300 space-y-2">
            <h3 className="font-display text-base font-bold">{f.q}</h3>
            <p className="text-[15px] opacity-85 leading-7">{f.a}</p>
          </div>
        ))}
      </div>
    ),
  });

  return (
    <div className="bg-white text-[#0B0F19] font-body">
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/photos/service-hero-bg.webp')" }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28 relative z-10">
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] font-label text-[11px] uppercase tracking-[0.14em] font-semibold">
            {s.nav}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] text-[#0B0F19] leading-[1.06]">
            {s.hero.title}
          </h1>
          <p className="text-base sm:text-lg text-[#4A5670] leading-8 max-w-2xl">{s.hero.intro}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/schedule-call"
              className="px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold shadow-sm transition-colors"
            >
              {s.hero.ctaLabel || 'Book a Free Discovery Call'}
            </a>
            {s.hero.ndaNote && <span className="text-xs text-[#6B7891]">{s.hero.ndaNote}</span>}
          </div>
          {has(shared.trustBadges) && (
            <div className="flex flex-wrap items-center gap-2.5 pt-3">
              {shared.trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="px-3.5 py-1.5 rounded-full bg-white/80 border border-gray-200 text-xs font-semibold text-[#0B0F19]"
                >
                  {badge}
                </span>
              ))}
            </div>
          )}
        </div>
        </div>
      </section>

      {/* Alternating White / Black Sections */}
      {sections.map((sec, idx) => {
        const isDark = idx % 2 === 1;
        return (
          <section
            key={sec.key}
            className={`py-16 sm:py-20 ${isDark ? 'bg-[#0B0F19] text-white' : 'bg-white text-[#0B0F19] border-t border-gray-100'}`}
          >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8 sm:space-y-10">
              <div className="space-y-2 max-w-2xl">
                {sec.eyebrow && (
                  <span className={`font-label text-xs uppercase tracking-[0.14em] ${isDark ? 'text-[#8FA6FF]' : 'text-[#1C2BFF]'} font-semibold block`}>
                    {sec.eyebrow}
                  </span>
                )}
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.035em] leading-tight">{sec.title}</h2>
              </div>
              {sec.body}
            </div>
          </section>
        );
      })}

      {/* Offices & Direct Contact */}
      {has(shared.offices) && (
        <section className="py-14 bg-[#F2F5FC] border-t border-gray-200 text-[#0B0F19]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {shared.offices.map((office) => (
              <div key={office.city} className="p-6 rounded-2xl bg-white border border-gray-200 space-y-1.5">
                <div className="font-display text-lg font-bold">{office.city}</div>
                <p className="text-sm text-[#4A5670]">{office.address}</p>
                <p className="text-xs text-[#1C2BFF] font-medium pt-1">
                  {office.phone} · {office.email}
                </p>
              </div>
            ))}
            <div className="p-6 rounded-2xl bg-white border border-gray-200 space-y-2 flex flex-col justify-between">
              <div>
                <div className="font-display text-lg font-bold">Direct Desk</div>
                <p className="text-sm text-[#4A5670] mt-1">{shared.contact.email}</p>
                <p className="text-sm text-[#4A5670]">{shared.contact.phone}</p>
              </div>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-xs font-semibold transition-colors w-fit"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
