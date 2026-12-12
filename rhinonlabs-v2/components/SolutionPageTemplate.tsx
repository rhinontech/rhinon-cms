import type { ReactNode } from "react";
import { inAnswers } from '@/lib/utils';
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { SolutionPageData } from "@/types/solutionPage";
import type { SharedData } from "@/types/servicePage";
import SolutionLeadForm from "./SolutionLeadForm";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import {
  SplitHeroTitle,
  TemplateFaqList,
  TemplateInteractiveSteps,
  TemplateProjectSlider,
  TemplateTestimonialSlider,
  TemplateSpotlightCard,
} from "./TemplateInteractiveUI";

const filled = (x: unknown): boolean =>
  typeof x === "string" ? x.trim() !== "" :
  Array.isArray(x) ? x.some(filled) :
  x && typeof x === "object" ? Object.values(x).some(filled) : false;
const items = <T,>(a?: T[] | null): T[] => (a ?? []).filter(filled);
const ini = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");
const CAT: Record<string, string> = { solutions: "Solutions", healthcare: "Healthcare", "ai-ml": "AI Solutions" };

function Btn({
  href,
  ghost,
  dark,
  children,
}: {
  href: string;
  ghost?: boolean;
  dark?: boolean;
  children: ReactNode;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
    ghost
      ? dark
        ? "bg-white/10 hover:bg-white/15 border border-white/20 text-white"
        : "bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 text-[#0B0F19]"
      : "bg-[#1C2BFF] hover:bg-[#1522D9] text-white shadow-[0_12px_28px_-14px_rgba(28,43,255,0.6)]"
  }`;
  return href.startsWith("/") || href.startsWith("#")
    ? <Link href={href} className={cls}>{children}</Link>
    : <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function Banner({
  text,
  cta,
  href = "#contact",
  dark = false,
}: {
  text: string;
  cta: string;
  href?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border p-6 sm:p-7 ${
        dark
          ? "border-white/15 bg-white/[0.06]"
          : "border-white/10 bg-[#0B0F19] text-white shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)]"
      }`}
    >
      <p className="max-w-2xl font-display text-lg font-extrabold tracking-[-0.02em] text-white">
        {text}
      </p>
      <Btn href={href}>{cta}</Btn>
    </div>
  );
}

function Checks({ list, dark = false }: { list: string[]; dark?: boolean }) {
  return (
    <ul className={`mt-3 space-y-2.5 text-sm ${dark ? "text-[#CBD5E1]" : "text-[#4A5670]"}`}>
      {items(list).map((i) => (
        <li key={i} className="flex items-start gap-2.5">
          <Check
            className={`w-4 h-4 shrink-0 mt-0.5 ${dark ? "text-[#7C97FF]" : "text-[#1C2BFF]"}`}
            aria-hidden="true"
          />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

const Grid = ({ cols = 3, children }: { cols?: 2 | 3 | 4; children: ReactNode }) => (
  <div className={`grid gap-6 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : cols === 4 ? "lg:grid-cols-4" : ""}`}>
    {children}
  </div>
);

function Card({
  title,
  text,
  dark = false,
  children,
}: {
  title?: string;
  text?: string;
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <TemplateSpotlightCard dark={dark} className="p-7">
      {title && (
        <h3 className={`font-display text-lg font-extrabold tracking-[-0.02em] ${dark ? "text-white" : "text-[#0B0F19]"}`}>
          {title}
        </h3>
      )}
      {text && (
        <p className={`mt-2 text-sm sm:text-[15px] leading-relaxed ${dark ? "text-[#CBD5E1]" : "text-[#4A5670]"}`}>
          {text}
        </p>
      )}
      {children}
    </TemplateSpotlightCard>
  );
}

type Sec = { key: string; eyebrow?: string; title: string; intro?: string; dark?: boolean; body: (dark: boolean) => ReactNode };

export default function SolutionPageTemplate({ s, shared }: { s: SolutionPageData; shared: SharedData }) {
  const wa = `https://wa.me/${shared.contact.whatsapp}`;
  const secs: Sec[] = [];
  const add = (cond: unknown, x: Sec) => { if (cond) secs.push(x); };

  const answers = items(s.answers);
  add(answers.length, {
    key: "answers",
    eyebrow: "In Brief",
    title: s.answersTitle || `${s.nav}, ${inAnswers(answers.length)}`,
    body: () => (
      <>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {answers.map((a, idx) => (
            <TemplateSpotlightCard key={a.title} className="p-7">
              <div className="space-y-2.5">
                <span className="font-label text-xs font-semibold tabular-nums text-[#1C2BFF]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                  {a.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5670]">{a.text}</p>
              </div>
            </TemplateSpotlightCard>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#0B0F19] text-white border border-white/10 shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)] p-6 sm:p-7">
          <div className="flex items-center gap-3.5">
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] font-bold text-white shrink-0 ring-2 ring-white/15">
              {shared.founder.photo ? (
                <img src={shared.founder.photo} alt={shared.founder.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              ) : (
                ini(shared.founder.name)
              )}
            </span>
            <div>
              <div className="font-display font-bold text-sm text-white">{shared.founder.name}</div>
              <div className="text-xs text-[#CBD5E1]">
                {shared.founder.role}
                {shared.founder.linkedin && (
                  <>
                    {" · "}
                    <a href={shared.founder.linkedin} className="text-[#7C97FF] hover:underline">LinkedIn</a>
                  </>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn href="#contact">{s.hero.ctaLabel || "Get My Quote"}</Btn>
            <Btn href={wa} ghost dark>Chat on WhatsApp</Btn>
          </div>
        </div>
      </>
    ),
  });

  const ov = s.overview;
  add(ov && (items(ov.paragraphs).length || ov.title), {
    key: "overview",
    eyebrow: "Overview",
    title: ov?.title ?? "",
    body: () => (
      <>
        {items(ov?.paragraphs).map((t, i) => (
          <p key={i} className="mb-4 max-w-3xl text-base sm:text-lg leading-relaxed text-[#4A5670]">{t}</p>
        ))}
        {filled(ov?.callout) && <Banner text={ov!.callout!.text} cta={ov!.callout!.cta} />}
      </>
    ),
  });

  const tr = s.tracks, trItems = items(tr?.items);
  add(trItems.length, {
    key: "tracks",
    eyebrow: "Two Ways In",
    title: tr?.title ?? "",
    intro: tr?.intro,
    body: () => (
      <Grid cols={2}>
        {trItems.map((t) => (
          <Card key={t.title}>
            <div className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">{t.label}</div>
            <h3 className="mt-2 font-display text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">{t.title}</h3>
            <p className="mt-2 text-sm italic text-[#4A5670]">{t.problem}</p>
            <Checks list={t.bullets} />
            <p className="mt-5 pt-4 border-t border-gray-100 text-sm font-semibold text-[#0B0F19]">
              Success metric: <span className="font-normal text-[#4A5670]">{t.success}</span>
            </p>
            {t.cta && (
              <Link href="#contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF] hover:underline">
                {t.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </Card>
        ))}
      </Grid>
    ),
  });

  const ba = s.beforeAfter, baRows = items(ba?.rows);
  add(baRows.length, {
    key: "beforeAfter",
    eyebrow: "What Changes",
    title: ba?.title ?? "",
    intro: ba?.intro,
    body: () => (
      <div className="overflow-x-auto rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-[#F8FAFF]">
              <th className="p-5 font-display font-extrabold text-[#0B0F19]">Step</th>
              <th className="p-5 font-display font-extrabold text-[#0B0F19]">Today</th>
              <th className="bg-[#1C2BFF] p-5 font-display font-extrabold text-white">With {ba?.withLabel || s.nav}</th>
            </tr>
          </thead>
          <tbody>
            {baRows.map((r) => (
              <tr key={r.step} className="border-t border-gray-200/70 hover:bg-[#F8FAFF] transition-colors">
                <td className="p-5 font-semibold text-[#0B0F19]">{r.step}</td>
                <td className="p-5 text-[#4A5670]">{r.today}</td>
                <td className="p-5 text-[#0B0F19]">
                  <span className="inline-flex items-start gap-2">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#1C2BFF]" aria-hidden="true" />
                    <span>{r.withUs}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  });

  const hw = s.howItWorks, hwSteps = items(hw?.steps);
  add(hwSteps.length, {
    key: "how",
    eyebrow: "How It Works",
    title: hw?.title ?? "",
    intro: hw?.intro,
    body: () => (
      <TemplateInteractiveSteps
        columns={4}
        items={hwSteps.map((st) => ({
          stepLabel: st.label,
          title: st.title,
          text: items(st.bullets).join(" · "),
        }))}
      />
    ),
  });

  const wf = s.workflows, wfItems = items(wf?.items);
  add(wfItems.length, {
    key: "workflows",
    eyebrow: "Workflows",
    title: wf?.title ?? "",
    intro: wf?.intro,
    body: () => (
      <Grid>
        {wfItems.map((w) => (
          <Card key={w.title}>
            {w.tag && <div className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">{w.tag}</div>}
            <h3 className="mt-2 font-display text-lg font-extrabold text-[#0B0F19]">{w.title}</h3>
            {([["Software", w.software], ["Your team", w.team], ["Watch", w.watch]] as const).map(([k, v]) =>
              v ? (
                <p key={k} className="mt-3 text-sm text-[#4A5670]">
                  <b className="text-[#0B0F19]">{k}: </b>{v}
                </p>
              ) : null,
            )}
          </Card>
        ))}
      </Grid>
    ),
  });

  const cp = s.capabilities, cpItems = items(cp?.items);
  add(cpItems.length, {
    key: "capabilities",
    eyebrow: "What It Handles",
    title: cp?.title ?? "",
    intro: cp?.intro,
    body: () => (
      <>
        <Grid>
          {cpItems.map((c) => (
            <Card key={c.title} title={c.title} text={c.text}>
              {c.linkLabel && c.linkHref && (
                <Link href={c.linkHref} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF] hover:underline">
                  {c.linkLabel} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </Card>
          ))}
        </Grid>
        {filled(cp?.banner) && <Banner text={cp!.banner!.text} cta={cp!.banner!.cta} />}
      </>
    ),
  });

  const cs = items(s.caseStudies);
  add(cs.length, {
    key: "cases",
    eyebrow: "Case Studies",
    title: "Products our engineers built, and who stays in charge.",
    body: () => (
      <Grid>
        {cs.map((c) => (
          <Card key={c.title}>
            {c.image && (
              <div className="mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#F2F5FC]">
                <img src={c.image} alt={c.title} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </div>
            )}
            <div className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">{c.tag}</div>
            <h3 className="mt-2 font-display text-lg font-extrabold text-[#0B0F19]">{c.title}</h3>
            {([["The problem", c.problem], ["What we built", c.built], ["Who stays in charge", c.human]] as const).map(([k, v]) =>
              v ? (
                <p key={k} className="mt-3 text-sm text-[#4A5670]">
                  <b className="text-[#0B0F19]">{k}: </b>{v}
                </p>
              ) : null,
            )}
            {c.url && (
              <Link href={c.url} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C2BFF] hover:underline">
                Read the case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </Card>
        ))}
      </Grid>
    ),
  });

  const dl = s.delivery, dlStages = items(dl?.stages);
  add(dlStages.length, {
    key: "delivery",
    eyebrow: "How We Deliver",
    title: dl?.title ?? "",
    intro: dl?.intro,
    body: () => (
      <TemplateInteractiveSteps
        columns={5}
        items={dlStages.map((st, i) => ({
          stepLabel: `Stage ${String(i + 1).padStart(2, "0")}`,
          title: st.title,
          text: st.text,
          footer: st.deliverable ? `You get: ${st.deliverable}` : undefined,
        }))}
      />
    ),
  });

  const co = s.compliance, coCards = items(co?.cards);
  add(coCards.length, {
    key: "compliance",
    eyebrow: "Compliance",
    title: co?.title ?? "",
    intro: co?.intro,
    dark: true,
    body: (dark) => (
      <>
        <Grid cols={2}>
          {coCards.map((c, i) => (
            <Card key={c.title} dark={dark}>
              <div className="font-label text-xs font-bold tabular-nums text-[#7C97FF]">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-2 font-display text-lg font-extrabold text-white">{c.title}</h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#CBD5E1]">{c.text}</p>
            </Card>
          ))}
        </Grid>
        {filled(co?.wontDo) && (
          <div className="mt-8 rounded-3xl border border-dashed border-[#5B7BFF]/45 bg-white/[0.05] p-7">
            <h3 className="font-display text-lg font-extrabold text-white">
              {co!.wontDo!.title || "What we will not do"}
            </h3>
            <Checks list={co!.wontDo!.items} dark />
          </div>
        )}
        {co?.cta && <div className="mt-6"><Btn href="#contact">{co.cta}</Btn></div>}
      </>
    ),
  });

  const ig = s.integrity, igCols = items(ig?.columns);
  add(igCols.length, {
    key: "integrity",
    eyebrow: "Safety & Trust",
    title: ig?.title ?? "",
    intro: ig?.intro,
    body: () => (
      <Grid cols={4}>
        {igCols.map((c) => (
          <Card key={c.heading} title={c.heading}>
            <Checks list={c.bullets} />
          </Card>
        ))}
      </Grid>
    ),
  });

  const op = s.options, opItems = items(op?.items);
  add(opItems.length, {
    key: "options",
    eyebrow: "Build or Buy",
    title: op?.title ?? "",
    intro: op?.intro,
    body: () => (
      <>
        <Grid>
          {opItems.map((o) => (
            <Card key={o.title}>
              <div className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">{o.tag}</div>
              <h3 className="mt-2 font-display text-lg font-extrabold text-[#0B0F19]">{o.title}</h3>
              <p className="mt-2 text-sm text-[#4A5670]">{o.when}</p>
              {([["We add", o.adds], ["Watch for", o.watch], ["Best for", o.best]] as const).map(([k, v]) =>
                v ? (
                  <p key={k} className="mt-2.5 text-sm text-[#4A5670]">
                    <b className="text-[#0B0F19]">{k}: </b>{v}
                  </p>
                ) : null,
              )}
            </Card>
          ))}
        </Grid>
        {op?.note && <p className="mt-6 text-sm text-[#4A5670]">{op.note}</p>}
      </>
    ),
  });

  const projects = items(shared.projects);
  add(projects.length, {
    key: "projects",
    eyebrow: "In Production",
    title: "Products we have shipped, and the numbers behind them.",
    dark: true,
    body: (dark) => (
      <>
        <TemplateProjectSlider projects={projects} dark={dark} align="6xl" />
        <Banner text="Want to see a build like yours?" cta="Book a Walkthrough" dark={dark} />
      </>
    ),
  });

  const tm = items(shared.testimonials);
  add(tm.length, {
    key: "refs",
    eyebrow: "Client References",
    title: "Signed references from teams we built for.",
    body: (dark) => <TemplateTestimonialSlider testimonials={tm} dark={dark} />,
  });

  const pr = s.pricing;
  add(pr && (items(pr.paragraphs).length || pr.range), {
    key: "pricing",
    eyebrow: "Pricing",
    title: pr?.title ?? "",
    body: () => (
      <>
        {pr?.range && (
          <p className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums text-[#1C2BFF]">
            {pr.range}
          </p>
        )}
        {items(pr?.paragraphs).map((t, i) => (
          <p key={i} className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A5670]">{t}</p>
        ))}
        {items(pr?.factors).length > 0 && (
          <div className="mt-8">
            <Grid>
              {items(pr?.factors).map((f) => <Card key={f.title} title={f.title} text={f.text} />)}
            </Grid>
          </div>
        )}
        {filled(pr?.cta) && <Banner text={pr!.cta!.text} cta={pr!.cta!.label} />}
      </>
    ),
  });

  const it = s.integrations, itItems = items(it?.items);
  add(itItems.length, {
    key: "integrations",
    eyebrow: "Integration",
    title: it?.title ?? "",
    intro: it?.intro,
    body: () => (
      <Grid cols={4}>
        {itItems.map((i) => <Card key={i.title} title={i.title} text={i.text} />)}
      </Grid>
    ),
  });

  const md = items(s.models);
  add(md.length, {
    key: "models",
    eyebrow: "Engagement",
    title: "Ways to work together.",
    body: () => (
      <Grid>
        {md.map((m) => (
          <TemplateSpotlightCard
            key={m.title}
            className={`p-7 ${m.featured ? "border-[#1C2BFF]" : ""}`}
          >
            {m.featured && (
              <div className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF] mb-2">
                Most Chosen
              </div>
            )}
            <h3 className="font-display text-lg font-extrabold text-[#0B0F19]">{m.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5670]">{m.text}</p>
            <p className="mt-4 pt-3 border-t border-gray-100 text-sm text-[#4A5670]">
              <b className="text-[#0B0F19]">Best for: </b>{m.bestFor}
            </p>
          </TemplateSpotlightCard>
        ))}
      </Grid>
    ),
  });

  const rel = items(s.related), offices = items(shared.offices);
  add(rel.length || offices.length, {
    key: "related",
    eyebrow: "Related",
    title: "Where this connects to the rest.",
    body: () => (
      <>
        {rel.length > 0 && (
          <Grid>
            {rel.map((r) => (
              <Link key={r.href} href={r.href} className="block h-full">
                <TemplateSpotlightCard className="p-7 h-full">
                  <h3 className="font-display text-lg font-extrabold text-[#0B0F19]">{r.title}</h3>
                  <p className="mt-2 text-sm text-[#4A5670]">{r.text}</p>
                </TemplateSpotlightCard>
              </Link>
            ))}
          </Grid>
        )}
        {offices.length > 0 && (
          <div className="mt-8">
            <Grid cols={2}>
              {offices.map((o) => (
                <Card key={o.city} title={o.city}>
                  <p className="mt-2 text-sm tabular-nums text-[#4A5670]">
                    {o.address}<br />{o.phone}<br />{o.email}
                  </p>
                </Card>
              ))}
            </Grid>
          </div>
        )}
      </>
    ),
  });

  const faqs = items(s.faqs);
  add(faqs.length, {
    key: "faq",
    eyebrow: "FAQ",
    title: `${s.nav} FAQs.`,
    body: () => <TemplateFaqList items={faqs} />,
  });

  const fc = s.finalCta;
  secs.push({
    key: "contact",
    eyebrow: "Contact",
    title: fc?.title || `Scope your ${s.nav} project.`,
    body: () => (
      <div id="contact" className="scroll-mt-28 grid gap-10 lg:grid-cols-2 items-start">
        <div className="space-y-5">
          {fc?.text && <p className="max-w-xl text-base leading-relaxed text-[#4A5670]">{fc.text}</p>}
          {items(fc?.bullets).length > 0 && (
            <div>
              <p className="font-display font-bold text-[#0B0F19]">What happens next</p>
              <Checks list={fc!.bullets} />
            </div>
          )}
          <div className="pt-2 text-sm tabular-nums text-[#4A5670]">
            <p className="font-semibold text-[#0B0F19]">{shared.contact.email}</p>
            <p>{shared.contact.phone}</p>
          </div>
          <div>
            <Btn href={wa} ghost>Chat on WhatsApp</Btn>
          </div>
        </div>
        <div className="rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-7 sm:p-8 shadow-[0_24px_60px_-38px_rgba(11,15,25,0.18)]">
          <SolutionLeadForm needs={[s.nav]} current={s.nav} />
        </div>
      </div>
    ),
  });

  const badges = items(shared.trustBadges);

  return (
    <div className="font-body text-[#0B0F19]">
      {/* Hero with Newly Generated Right-Aligned Solutions Background Image */}
      <section className="relative overflow-hidden bg-[#EEF8FF] pt-14 sm:pt-20 pb-16 sm:pb-24 border-b border-gray-200/70">
        <img
          src="/images/photos/template-solutions-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF8FF]/95 via-[#EEF8FF]/75 to-transparent lg:from-[#EEF8FF]/85 lg:via-[#EEF8FF]/35 lg:to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className={`grid gap-10 ${s.hero.image ? "lg:grid-cols-2" : ""} items-center`}>
            <div className="max-w-2xl space-y-5">
              <EyebrowPill>
                {CAT[s.category] ?? "Solutions"} · {s.nav}
              </EyebrowPill>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0B0F19]">
                <SplitHeroTitle title={s.hero.title} />
              </h1>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#364156]">
                {s.hero.intro}
              </p>

              {items(s.hero.badges).length > 0 && (
                <div className="flex flex-wrap gap-6 pt-1 tabular-nums">
                  {items(s.hero.badges).map((b) => (
                    <div key={b.label} className="text-sm text-[#0B0F19]">
                      <b className="font-display text-lg font-extrabold text-[#1C2BFF]">{b.value}</b>{" "}
                      <span className="text-[#364156]">{b.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Btn href="#contact">
                  <span>{s.hero.ctaLabel || "Book a Discovery Call"}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Btn>
                <Btn href={wa} ghost>Chat on WhatsApp</Btn>
              </div>
              {s.hero.auditNote && <p className="text-xs text-[#4A5670]">{s.hero.auditNote}</p>}
            </div>

            {s.hero.image && (
              <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white/90 shadow-[0_24px_60px_-36px_rgba(11,15,25,0.22)]">
                <img
                  src={s.hero.image}
                  alt={s.hero.title}
                  referrerPolicy="no-referrer"
                  className="w-full object-cover"
                />
              </div>
            )}
          </div>

          {items(s.hero.pillars).length > 0 && (
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {items(s.hero.pillars).map((p) => (
                <div key={p.title} className="rounded-3xl bg-white/90 backdrop-blur-sm border border-gray-200/80 p-6 shadow-[0_14px_34px_-24px_rgba(11,15,25,0.18)]">
                  <b className="font-display text-base font-extrabold text-[#0B0F19] block">{p.title}</b>
                  <p className="mt-1.5 text-sm text-[#4A5670] leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {items(s.proof).length > 0 && (
        <div className="border-b border-gray-200/70 bg-white/80 backdrop-blur-sm py-10 px-5 sm:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-5 tabular-nums">
            {items(s.proof).map((x) => (
              <div key={x.name}>
                <div className="font-label text-[11px] uppercase tracking-[0.12em] text-[#6B7891]">{x.name}</div>
                <b className="font-display text-3xl font-extrabold text-[#1C2BFF] mt-1 block">{x.value}</b>
                <div className="text-xs text-[#4A5670] mt-0.5">{x.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {secs.map((x, i) => {
        const isDark = Boolean(x.dark);
        const isSoft = !isDark && i % 2 === 0;
        return (
          <section
            key={x.key}
            id={`sec-${x.key}`}
            className={`scroll-mt-28 py-20 sm:py-24 ${
              isDark
                ? "bg-[#0B0F19] text-white relative overflow-hidden"
                : isSoft
                  ? "bg-[#F2F5FC]/70 border-y border-gray-200/70"
                  : ""
            }`}
          >
            {isDark && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(28,43,255,0.65), transparent 70%)" }}
              />
            )}
            <div className="mx-auto max-w-7xl px-5 sm:px-8 relative z-10">
              {x.eyebrow && (
                <EyebrowPill tone={isDark ? "dark" : "light"}>
                  {String(i + 1).padStart(2, "0")} · {x.eyebrow}
                </EyebrowPill>
              )}
              <ScrollRevealText
                text={x.title}
                dimOpacity={isDark ? 0.28 : 0.16}
                className={`mt-4 max-w-3xl font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-[-0.03em] ${
                  isDark ? "text-white" : "text-[#0B0F19]"
                }`}
              />
              {x.intro && (
                <p
                  className={`mt-3 max-w-3xl text-base sm:text-lg leading-relaxed ${
                    isDark ? "text-[#CBD5E1]" : "text-[#4A5670]"
                  }`}
                >
                  {x.intro}
                </p>
              )}
              <div className="mt-10">{x.body(isDark)}</div>
            </div>
          </section>
        );
      })}

      {badges.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm border-t border-gray-200/70 px-5 py-8">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-5 gap-y-2 font-label text-xs uppercase tracking-[0.1em] text-[#6B7891]">
            {badges.map((b, i) => (
              <span key={b} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">·</span>}
                <span>{b}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
