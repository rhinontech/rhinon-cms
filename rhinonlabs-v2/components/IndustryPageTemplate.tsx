import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { IndustryPageData } from "@/types/industryPage";
import type { SharedData } from "@/types/servicePage";
import SolutionLeadForm from "./SolutionLeadForm";
import {
  TemplateFaqList,
  TemplateInteractiveSteps,
  TemplateSectionNav,
  TemplateSpotlightCard,
} from "./TemplateInteractiveUI";

const filled = (x: unknown): boolean =>
  typeof x === "string" ? x.trim() !== "" :
  Array.isArray(x) ? x.some(filled) :
  x && typeof x === "object" ? Object.values(x).some(filled) : false;
const items = <T,>(a?: T[] | null): T[] => (a ?? []).filter(filled);
const ini = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

const pal = (d: boolean) => ({
  h: d ? "text-white" : "text-[#0B0F19]",
  p: d ? "text-[#A3B8CC]" : "text-[#4A5670]",
  ac: d ? "text-[#8FA6FF]" : "text-[#1C2BFF]",
  ghost: d ? "border-[#2A3555] text-white hover:bg-white/5" : "border-[#CBD5E1] text-[#0B0F19] hover:bg-[#F2F5FC]",
  tint: d ? "bg-[#0F1626]/90 border-[#1F2A44]" : "bg-white/88 backdrop-blur-md border-[#E3E8F2]",
});

function Btn({ href, d, ghost, children }: { href: string; d?: boolean; ghost?: boolean; children: ReactNode }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
    ghost ? `border ${pal(!!d).ghost}` : "bg-[#1C2BFF] hover:bg-[#1522D9] text-white shadow-sm"
  }`;
  return href.startsWith("/") || href.startsWith("#")
    ? <Link href={href} className={cls}>{children}</Link>
    : <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>;
}

type Sec = { key: string; eyebrow?: string; title: string; intro?: string; body: (d: boolean) => ReactNode };

export default function IndustryPageTemplate({ s, shared }: { s: IndustryPageData; shared: SharedData }) {
  const wa = `https://wa.me/${shared.contact.whatsapp}`;
  const secs: Sec[] = [];
  const add = (cond: unknown, x: Sec) => { if (cond) secs.push(x); };

  const answers = items(s.answers);
  add(answers.length, {
    key: "answers",
    eyebrow: "In brief",
    title: `${s.nav}, in six answers.`,
    body: (d) => {
      const p = pal(d);
      return (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {answers.map((a, idx) => (
              <TemplateSpotlightCard key={a.title} dark={d} className="p-6">
                <div className="space-y-2">
                  <span className={`font-label text-[11px] font-semibold tabular-nums ${p.ac}`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className={`font-display text-lg font-bold tracking-tight ${p.h}`}>{a.title}</h3>
                  <p className={`text-sm leading-relaxed ${p.p}`}>{a.text}</p>
                </div>
              </TemplateSpotlightCard>
            ))}
          </div>
          <div className={`mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 sm:p-6 ${p.tint}`}>
            <div className="flex items-center gap-3.5">
              <span className="grid h-13 w-13 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] font-bold text-white shrink-0">
                {shared.founder.photo ? (
                  <img src={shared.founder.photo} alt={shared.founder.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                ) : (
                  ini(shared.founder.name)
                )}
              </span>
              <div>
                <div className={`font-semibold text-sm ${p.h}`}>{shared.founder.name}</div>
                <div className={`text-xs ${p.p}`}>{shared.founder.role}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Btn href="#contact" d={d}>{s.hero.ctaLabel || "Get my estimate"}</Btn>
              <Btn href={wa} d={d} ghost>Chat on WhatsApp</Btn>
            </div>
          </div>
        </>
      );
    },
  });

  const wu = s.whoUsesIt;
  add(wu && items(wu.items).length, {
    key: "whoUsesIt",
    eyebrow: "Who uses it",
    title: wu?.title ?? "",
    intro: wu?.intro,
    body: (d) => (
      <TemplateInteractiveSteps
        dark={d}
        columns={3}
        items={items(wu?.items).map((item) => ({
          stepLabel: item.step,
          badge: item.role,
          title: item.title,
          text: item.text,
          footer: item.humanNote ? `Staff take over: ${item.humanNote}` : undefined,
        }))}
      />
    ),
  });

  const ov = s.overview;
  add(ov && (items(ov.paragraphs).length || ov.title), {
    key: "overview",
    eyebrow: "Overview",
    title: ov?.title ?? "",
    body: (d) => (
      <div className="space-y-4 max-w-3xl">
        {items(ov?.paragraphs).map((t, i) => (
          <p key={i} className={`leading-relaxed ${pal(d).p}`}>{t}</p>
        ))}
      </div>
    ),
  });

  const rs = s.rulesAndStandards;
  add(rs && items(rs.rows).length, {
    key: "rules",
    eyebrow: "Rules & standards",
    title: rs?.title ?? "",
    intro: rs?.intro,
    body: (d) => (
      <div className={`overflow-x-auto rounded-2xl border ${pal(d).tint}`}>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr>
              <th className={`p-4 font-display ${pal(d).h}`}>Rule</th>
              <th className={`p-4 font-display ${pal(d).h}`}>What it requires</th>
              <th className="bg-[#1C2BFF] p-4 font-display text-white">What we build into the app</th>
            </tr>
          </thead>
          <tbody>
            {items(rs?.rows).map((r) => (
              <tr
                key={r.rule}
                className={`border-t transition-colors ${
                  d ? "border-[#1F2A44] hover:bg-white/[0.03]" : "border-[#E3E8F2] hover:bg-[#F7F9FF]"
                }`}
              >
                <td className={`p-4 font-semibold ${pal(d).h}`}>{r.rule}</td>
                <td className={`p-4 ${pal(d).p}`}>{r.requirement}</td>
                <td className={`p-4 ${pal(d).h}`}>{r.whatWeBuild}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  });

  const of = s.offerings;
  add(of && items(of.items).length, {
    key: "offerings",
    eyebrow: "Capabilities",
    title: of?.title ?? "",
    intro: of?.intro,
    body: (d) => (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items(of?.items).map((item, idx) => (
          <TemplateSpotlightCard key={item.title} dark={d} className="p-6">
            <span className={`font-label text-[11px] font-semibold tabular-nums block mb-2 ${pal(d).ac}`}>
              {String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className={`font-display text-lg font-bold ${pal(d).h}`}>{item.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${pal(d).p}`}>{item.text}</p>
          </TemplateSpotlightCard>
        ))}
      </div>
    ),
  });

  const projects = items(shared.projects);
  add(projects.length, {
    key: "projects",
    eyebrow: "Case studies",
    title: "Platforms we built and run.",
    body: (d) => (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <Link key={p.title} href={p.url || "#"} className="block h-full">
            <TemplateSpotlightCard dark={d} className="p-5 sm:p-6 h-full flex flex-col justify-between">
              <div>
                <div className={`text-xs font-semibold uppercase tracking-wider ${pal(d).ac}`}>{p.category}</div>
                <h3 className={`mt-1.5 font-display text-lg font-bold ${pal(d).h}`}>{p.title}</h3>
              </div>
              <div className="mt-4 pt-3 border-t border-current/10 flex gap-5 tabular-nums">
                {items(p.stats).slice(0, 2).map((x) => (
                  <div key={x.label}>
                    <b className={`block text-lg ${pal(d).ac}`}>{x.value}</b>
                    <span className={`text-xs ${pal(d).p}`}>{x.label}</span>
                  </div>
                ))}
              </div>
            </TemplateSpotlightCard>
          </Link>
        ))}
      </div>
    ),
  });

  const tm = items(shared.testimonials);
  add(tm.length, {
    key: "refs",
    eyebrow: "Client references",
    title: "What our clients say.",
    body: (d) => (
      <div className="grid gap-5 md:grid-cols-2">
        {tm.map((t) => (
          <TemplateSpotlightCard key={t.name + t.role} dark={d} className="p-6 sm:p-7">
            <p className={`leading-relaxed ${pal(d).h}`}>“{t.quote}”</p>
            <div className="mt-4 pt-3 border-t border-current/10 text-sm">
              <b className={pal(d).h}>{t.name}</b> · <span className={pal(d).p}>{t.role}</span>
            </div>
          </TemplateSpotlightCard>
        ))}
      </div>
    ),
  });

  const pr = s.pricing;
  add(pr && (items(pr.paragraphs).length || pr.range), {
    key: "pricing",
    eyebrow: "Pricing",
    title: pr?.title ?? "",
    body: (d) => (
      <>
        {pr?.range && <p className={`font-display text-3xl sm:text-4xl font-extrabold tabular-nums ${pal(d).ac}`}>{pr.range}</p>}
        {items(pr?.paragraphs).map((t, i) => (
          <p key={i} className={`mt-4 max-w-3xl leading-relaxed ${pal(d).p}`}>{t}</p>
        ))}
      </>
    ),
  });

  const faqs = items(s.faqs);
  add(faqs.length, {
    key: "faq",
    eyebrow: "FAQ",
    title: `${s.nav} FAQs.`,
    body: (d) => <TemplateFaqList items={faqs} dark={d} />,
  });

  secs.push({
    key: "contact",
    eyebrow: "Contact",
    title: s.finalCta?.title || `Talk to our ${s.nav} team.`,
    body: (d) => (
      <div id="contact" className="scroll-mt-32 grid gap-10 lg:grid-cols-2 items-start">
        <div>
          {s.finalCta?.text && <p className={`max-w-xl leading-relaxed ${pal(d).p}`}>{s.finalCta.text}</p>}
          <p className={`mt-6 text-sm tabular-nums ${pal(d).p}`}>
            <b className={pal(d).h}>{shared.contact.email}</b>
            <br />
            {shared.contact.phone}
          </p>
          <div className="mt-4">
            <Btn href={wa} d={d} ghost>Chat on WhatsApp</Btn>
          </div>
        </div>
        <div className="rounded-2xl border border-[#E3E8F2] bg-white p-6 sm:p-7 shadow-[0_18px_42px_-28px_rgba(11,15,25,0.28)]">
          <SolutionLeadForm needs={[s.nav]} current={s.nav} />
        </div>
      </div>
    ),
  });

  return (
    <main className="bg-transparent font-body text-[#0B0F19]">
      {/* Hero with clean flat vector SaaS illustration background */}
      <section className="relative overflow-hidden bg-[#EEF8FF] border-b border-[#E3E8F2] px-5 py-24 sm:py-32 text-[#0B0F19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-right bg-no-repeat"
          style={{ backgroundImage: "url('/images/photos/template-industries-bg.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF8FF]/88 via-[#EEF8FF]/45 via-45% to-transparent max-lg:from-[#EEF8FF]/92 max-lg:via-[#EEF8FF]/70"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1C2BFF]">
              Home · Industries · {s.nav}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-[64px] text-[#0B0F19] text-balance">
              {s.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#4A5670]">{s.hero.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Btn href="#contact">
                {s.hero.ctaLabel || "Book a 30-minute technical call"}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Btn>
            </div>
            {s.hero.auditNote && <p className="mt-3 max-w-xl text-sm text-[#4A5670]">{s.hero.auditNote}</p>}
          </div>
          {items(s.hero.pillars).length > 0 && (
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {items(s.hero.pillars).map((p) => (
                <TemplateSpotlightCard key={p.title} className="p-5">
                  <b className="font-display text-[#0B0F19] block">{p.title}</b>
                  <p className="mt-1.5 text-sm text-[#4A5670] leading-relaxed">{p.text}</p>
                </TemplateSpotlightCard>
              ))}
            </div>
          )}
        </div>
      </section>

      <TemplateSectionNav
        items={secs.map((x) => ({
          key: x.key,
          label: x.eyebrow || x.key,
        }))}
      />

      {secs.map((x, i) => {
        const d = i % 2 === 1;
        return (
          <section
            key={x.key}
            id={`sec-${x.key}`}
            className={`scroll-mt-32 px-5 ${i === 0 ? 'pt-0 pb-20' : 'py-20'} ${d ? "bg-[#0B0F19]" : "bg-transparent"}`}
          >
            <div className="mx-auto max-w-6xl">
              {x.eyebrow && (
                <span className={`font-label text-xs uppercase tracking-[0.14em] font-semibold block ${pal(d).ac}`}>
                  {String(i + 1).padStart(2, "0")} · {x.eyebrow}
                </span>
              )}
              <h2 className={`mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.035em] sm:text-4xl lg:text-5xl text-balance ${pal(d).h}`}>
                {x.title}
              </h2>
              {x.intro && <p className={`mt-3 max-w-3xl leading-relaxed ${pal(d).p}`}>{x.intro}</p>}
              <div className="mt-8">{x.body(d)}</div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
