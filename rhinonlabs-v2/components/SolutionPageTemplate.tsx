import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import type { SolutionPageData } from "@/types/solutionPage";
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
const CAT: Record<string, string> = { solutions: "Solutions", healthcare: "Healthcare", "ai-ml": "AI Solutions" };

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

function Banner({ d, text, cta, href = "#contact" }: { d: boolean; text: string; cta: string; href?: string }) {
  return (
    <div className={`mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6 ${pal(d).tint}`}>
      <p className={`max-w-2xl text-base font-semibold ${pal(d).h}`}>{text}</p>
      <Btn href={href} d={d}>{cta}</Btn>
    </div>
  );
}

function Checks({ d, list }: { d: boolean; list: string[] }) {
  return (
    <ul className={`mt-3 space-y-2 text-sm ${pal(d).p}`}>
      {items(list).map((i) => (
        <li key={i} className="flex items-start gap-2.5">
          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pal(d).ac}`} aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

const Grid = ({ cols = 3, children }: { cols?: 2 | 3 | 4; children: ReactNode }) => (
  <div className={`grid gap-5 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : cols === 4 ? "lg:grid-cols-4" : ""}`}>{children}</div>
);

function Card({ d, title, text, children }: { d: boolean; title?: string; text?: string; children?: ReactNode }) {
  const p = pal(d);
  return (
    <TemplateSpotlightCard dark={d} className="p-6 sm:p-7">
      {title && <h3 className={`font-display text-lg font-bold tracking-tight ${p.h}`}>{title}</h3>}
      {text && <p className={`mt-2 text-[15px] leading-7 ${p.p}`}>{text}</p>}
      {children}
    </TemplateSpotlightCard>
  );
}

type Sec = { key: string; eyebrow?: string; title: string; intro?: string; body: (d: boolean) => ReactNode };

export default function SolutionPageTemplate({ s, shared }: { s: SolutionPageData; shared: SharedData }) {
  const wa = `https://wa.me/${shared.contact.whatsapp}`;
  const secs: Sec[] = [];
  const add = (cond: unknown, x: Sec) => { if (cond) secs.push(x); };

  const answers = items(s.answers);
  add(answers.length, {
    key: "answers",
    eyebrow: "In brief",
    title: s.answersTitle || `${s.nav}, in six answers.`,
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
                <div className={`text-xs ${p.p}`}>
                  {shared.founder.role}
                  {shared.founder.linkedin && (
                    <>
                      {" · "}
                      <a href={shared.founder.linkedin} className={`${p.ac} hover:underline`}>LinkedIn</a>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Btn href="#contact" d={d}>{s.hero.ctaLabel || "Get my quote"}</Btn>
              <Btn href={wa} d={d} ghost>Chat on WhatsApp</Btn>
            </div>
          </div>
        </>
      );
    },
  });

  const ov = s.overview;
  add(ov && (items(ov.paragraphs).length || ov.title), {
    key: "overview",
    eyebrow: "Overview",
    title: ov?.title ?? "",
    body: (d) => (
      <>
        {items(ov?.paragraphs).map((t, i) => (
          <p key={i} className={`mb-4 max-w-3xl leading-relaxed ${pal(d).p}`}>{t}</p>
        ))}
        {filled(ov?.callout) && <Banner d={d} text={ov!.callout!.text} cta={ov!.callout!.cta} />}
      </>
    ),
  });

  const tr = s.tracks, trItems = items(tr?.items);
  add(trItems.length, {
    key: "tracks",
    eyebrow: "Two ways in",
    title: tr?.title ?? "",
    intro: tr?.intro,
    body: (d) => (
      <Grid cols={2}>
        {trItems.map((t) => (
          <Card key={t.title} d={d}>
            <div className={`text-xs font-semibold uppercase tracking-wider ${pal(d).ac}`}>{t.label}</div>
            <h3 className={`mt-1.5 font-display text-xl font-bold ${pal(d).h}`}>{t.title}</h3>
            <p className={`mt-2 text-sm italic ${pal(d).p}`}>{t.problem}</p>
            <Checks d={d} list={t.bullets} />
            <p className={`mt-4 pt-3 border-t ${d ? "border-[#1F2A44]" : "border-[#E3E8F2]"} text-sm font-semibold ${pal(d).h}`}>
              Success metric: <span className="font-normal">{t.success}</span>
            </p>
            {t.cta && (
              <Link href="#contact" className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${pal(d).ac} hover:underline`}>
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
    eyebrow: "What changes",
    title: ba?.title ?? "",
    intro: ba?.intro,
    body: (d) => (
      <div className={`overflow-x-auto rounded-2xl border ${pal(d).tint}`}>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr>
              <th className={`p-4 font-display ${pal(d).h}`}>Step</th>
              <th className={`p-4 font-display ${pal(d).h}`}>Today</th>
              <th className="bg-[#1C2BFF] p-4 font-display text-white">With {ba?.withLabel || s.nav}</th>
            </tr>
          </thead>
          <tbody>
            {baRows.map((r) => (
              <tr
                key={r.step}
                className={`border-t transition-colors ${
                  d ? "border-[#1F2A44] hover:bg-white/[0.03]" : "border-[#E3E8F2] hover:bg-[#F7F9FF]"
                }`}
              >
                <td className={`p-4 font-semibold ${pal(d).h}`}>{r.step}</td>
                <td className={`p-4 ${pal(d).p}`}>{r.today}</td>
                <td className={`p-4 ${pal(d).h}`}>
                  <span className="inline-flex items-start gap-2">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pal(d).ac}`} aria-hidden="true" />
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
    eyebrow: "How it works",
    title: hw?.title ?? "",
    intro: hw?.intro,
    body: (d) => (
      <TemplateInteractiveSteps
        dark={d}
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
    body: (d) => (
      <Grid>
        {wfItems.map((w) => (
          <Card key={w.title} d={d}>
            {w.tag && <div className={`text-xs font-semibold uppercase tracking-wider ${pal(d).ac}`}>{w.tag}</div>}
            <h3 className={`mt-1.5 font-display text-lg font-bold ${pal(d).h}`}>{w.title}</h3>
            {([["Software", w.software], ["Your team", w.team], ["Watch", w.watch]] as const).map(([k, v]) =>
              v ? (
                <p key={k} className={`mt-3 text-sm ${pal(d).p}`}>
                  <b className={pal(d).h}>{k}: </b>{v}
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
    eyebrow: "What it handles",
    title: cp?.title ?? "",
    intro: cp?.intro,
    body: (d) => (
      <>
        <Grid>
          {cpItems.map((c) => (
            <Card key={c.title} d={d} title={c.title} text={c.text}>
              {c.linkLabel && c.linkHref && (
                <Link href={c.linkHref} className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${pal(d).ac} hover:underline`}>
                  {c.linkLabel} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </Card>
          ))}
        </Grid>
        {filled(cp?.banner) && <Banner d={d} text={cp!.banner!.text} cta={cp!.banner!.cta} />}
      </>
    ),
  });

  const cs = items(s.caseStudies);
  add(cs.length, {
    key: "cases",
    eyebrow: "Case studies",
    title: "Products our engineers built, and who stays in charge.",
    body: (d) => (
      <Grid>
        {cs.map((c) => (
          <Card key={c.title} d={d}>
            {c.image && (
              <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F2F5FC]">
                <img src={c.image} alt={c.title} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              </div>
            )}
            <div className={`text-xs font-semibold uppercase tracking-wider ${pal(d).ac}`}>{c.tag}</div>
            <h3 className={`mt-1.5 font-display text-lg font-bold ${pal(d).h}`}>{c.title}</h3>
            {([["The problem", c.problem], ["What we built", c.built], ["Who stays in charge", c.human]] as const).map(([k, v]) =>
              v ? (
                <p key={k} className={`mt-3 text-sm ${pal(d).p}`}>
                  <b className={pal(d).h}>{k}: </b>{v}
                </p>
              ) : null,
            )}
            {c.url && (
              <Link href={c.url} className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${pal(d).ac} hover:underline`}>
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
    eyebrow: "How we deliver",
    title: dl?.title ?? "",
    intro: dl?.intro,
    body: (d) => (
      <TemplateInteractiveSteps
        dark={d}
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
    body: (d) => (
      <>
        <Grid cols={2}>
          {coCards.map((c, i) => (
            <Card key={c.title} d={d}>
              <div className={`font-label text-xs font-bold tabular-nums ${pal(d).ac}`}>{String(i + 1).padStart(2, "0")}</div>
              <h3 className={`mt-1.5 font-display text-lg font-bold ${pal(d).h}`}>{c.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${pal(d).p}`}>{c.text}</p>
            </Card>
          ))}
        </Grid>
        {filled(co?.wontDo) && (
          <div className="mt-8 rounded-2xl border border-dashed border-[#1C2BFF]/60 p-6">
            <h3 className={`font-display text-lg font-bold ${pal(d).h}`}>{co!.wontDo!.title || "What we will not do"}</h3>
            <Checks d={d} list={co!.wontDo!.items} />
          </div>
        )}
        {co?.cta && <div className="mt-6"><Btn href="#contact" d={d}>{co.cta}</Btn></div>}
      </>
    ),
  });

  const ig = s.integrity, igCols = items(ig?.columns);
  add(igCols.length, {
    key: "integrity",
    eyebrow: "Safety and trust",
    title: ig?.title ?? "",
    intro: ig?.intro,
    body: (d) => (
      <Grid cols={4}>
        {igCols.map((c) => (
          <Card key={c.heading} d={d} title={c.heading}>
            <Checks d={d} list={c.bullets} />
          </Card>
        ))}
      </Grid>
    ),
  });

  const op = s.options, opItems = items(op?.items);
  add(opItems.length, {
    key: "options",
    eyebrow: "Build or buy",
    title: op?.title ?? "",
    intro: op?.intro,
    body: (d) => (
      <>
        <Grid>
          {opItems.map((o) => (
            <Card key={o.title} d={d}>
              <div className={`text-xs font-semibold uppercase tracking-wider ${pal(d).ac}`}>{o.tag}</div>
              <h3 className={`mt-1.5 font-display text-lg font-bold ${pal(d).h}`}>{o.title}</h3>
              <p className={`mt-2 text-sm ${pal(d).p}`}>{o.when}</p>
              {([["We add", o.adds], ["Watch for", o.watch], ["Best for", o.best]] as const).map(([k, v]) =>
                v ? (
                  <p key={k} className={`mt-2.5 text-sm ${pal(d).p}`}>
                    <b className={pal(d).h}>{k}: </b>{v}
                  </p>
                ) : null,
              )}
            </Card>
          ))}
        </Grid>
        {op?.note && <p className={`mt-6 text-sm ${pal(d).p}`}>{op.note}</p>}
      </>
    ),
  });

  const projects = items(shared.projects);
  add(projects.length, {
    key: "projects",
    eyebrow: "In production",
    title: "Products we have shipped, and the numbers behind them.",
    body: (d) => (
      <>
        <div className="flex snap-x gap-5 overflow-x-auto pb-3">
          {projects.map((p) => (
            <Link
              key={p.title}
              href={p.url || "#"}
              className="w-[310px] shrink-0 snap-start block"
            >
              <TemplateSpotlightCard dark={d} className="p-5 h-full flex flex-col justify-between">
                <div>
                  <div className={`flex justify-between text-xs ${pal(d).p}`}>
                    <span>{p.category}</span>
                    {p.live && <span className={`font-semibold ${d ? "text-emerald-400" : "text-emerald-600"}`}>Live</span>}
                  </div>
                  <div className={`my-3 grid aspect-[16/10] place-items-center overflow-hidden rounded-xl text-xs ${pal(d).tint} ${pal(d).p}`}>
                    {p.image ? (
                      <img src={p.image} alt={p.title} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                    ) : (
                      p.title
                    )}
                  </div>
                  <h3 className={`font-display font-bold ${pal(d).h}`}>{p.title}</h3>
                  <div className="mt-2.5 flex gap-5 tabular-nums">
                    {items(p.stats).slice(0, 2).map((x) => (
                      <div key={x.label}>
                        <b className={`block text-xl ${pal(d).ac}`}>{x.value}</b>
                        <span className={`text-xs ${pal(d).p}`}>{x.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {items(p.tags).length > 0 && (
                  <div className={`mt-3 pt-3 border-t ${d ? "border-[#1F2A44]" : "border-[#E3E8F2]"} text-xs ${pal(d).p}`}>
                    {items(p.tags).join(" · ")}
                  </div>
                )}
              </TemplateSpotlightCard>
            </Link>
          ))}
        </div>
        <Banner d={d} text="Want to see a build like yours?" cta="Book a walkthrough" />
      </>
    ),
  });

  const tm = items(shared.testimonials);
  add(tm.length, {
    key: "refs",
    eyebrow: "Client references",
    title: "Signed references from teams we built for.",
    body: (d) => (
      <Grid cols={2}>
        {tm.map((t) => (
          <Card key={t.name + t.role} d={d}>
            <p className={`leading-relaxed ${pal(d).h}`}>“{t.quote}”</p>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] text-sm font-bold text-white shrink-0">
                {t.photo ? (
                  <img src={t.photo} alt={t.name} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                ) : (
                  ini(t.name)
                )}
              </span>
              <div className="text-sm">
                <b className={pal(d).h}>{t.name}</b>
                <br />
                <span className={pal(d).p}>{t.role}</span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
              {t.referenceUrl && <Link href={t.referenceUrl} className={`${pal(d).ac} hover:underline`}>Read the reference</Link>}
              {t.projectUrl && <Link href={t.projectUrl} className={`${pal(d).ac} hover:underline`}>See the project</Link>}
              {t.videoUrl && <Link href={t.videoUrl} className={`${pal(d).ac} hover:underline`}>Watch story</Link>}
            </div>
          </Card>
        ))}
      </Grid>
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
        {items(pr?.factors).length > 0 && (
          <div className="mt-8">
            <Grid>
              {items(pr?.factors).map((f) => <Card key={f.title} d={d} title={f.title} text={f.text} />)}
            </Grid>
          </div>
        )}
        {filled(pr?.cta) && <Banner d={d} text={pr!.cta!.text} cta={pr!.cta!.label} />}
      </>
    ),
  });

  const it = s.integrations, itItems = items(it?.items);
  add(itItems.length, {
    key: "integrations",
    eyebrow: "Integration",
    title: it?.title ?? "",
    intro: it?.intro,
    body: (d) => (
      <Grid cols={4}>
        {itItems.map((i) => <Card key={i.title} d={d} title={i.title} text={i.text} />)}
      </Grid>
    ),
  });

  const md = items(s.models);
  add(md.length, {
    key: "models",
    eyebrow: "Engagement",
    title: "Ways to work together.",
    body: (d) => (
      <Grid>
        {md.map((m) => (
          <TemplateSpotlightCard
            key={m.title}
            dark={d}
            className={`p-6 sm:p-7 ${m.featured ? "!border-[#1C2BFF]" : ""}`}
          >
            {m.featured && (
              <div className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${pal(d).ac}`}>
                Most chosen
              </div>
            )}
            <h3 className={`font-display text-lg font-bold ${pal(d).h}`}>{m.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${pal(d).p}`}>{m.text}</p>
            <p className={`mt-3 pt-3 border-t ${d ? "border-[#1F2A44]" : "border-[#E3E8F2]"} text-sm ${pal(d).p}`}>
              <b className={pal(d).h}>Best for: </b>{m.bestFor}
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
    body: (d) => (
      <>
        {rel.length > 0 && (
          <Grid>
            {rel.map((r) => (
              <Link key={r.href} href={r.href} className="block h-full">
                <TemplateSpotlightCard dark={d} className="p-6 h-full">
                  <h3 className={`font-display font-bold ${pal(d).h}`}>{r.title}</h3>
                  <p className={`mt-2 text-sm ${pal(d).p}`}>{r.text}</p>
                </TemplateSpotlightCard>
              </Link>
            ))}
          </Grid>
        )}
        {offices.length > 0 && (
          <div className="mt-8">
            <Grid cols={2}>
              {offices.map((o) => (
                <Card key={o.city} d={d} title={o.city}>
                  <p className={`mt-2 text-sm tabular-nums ${pal(d).p}`}>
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
    body: (d) => <TemplateFaqList items={faqs} dark={d} />,
  });

  const fc = s.finalCta;
  secs.push({
    key: "contact",
    eyebrow: "Contact",
    title: fc?.title || `Scope your ${s.nav} project.`,
    body: (d) => (
      <div id="contact" className="scroll-mt-32 grid gap-10 lg:grid-cols-2 items-start">
        <div>
          {fc?.text && <p className={`max-w-xl leading-relaxed ${pal(d).p}`}>{fc.text}</p>}
          {items(fc?.bullets).length > 0 && (
            <>
              <p className={`mt-6 font-semibold ${pal(d).h}`}>What happens next</p>
              <Checks d={d} list={fc!.bullets} />
            </>
          )}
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

  const badges = items(shared.trustBadges);

  return (
    <main className="bg-transparent font-body text-[#0B0F19]">
      {/* Hero with clean flat vector SaaS illustration background */}
      <section className="relative overflow-hidden bg-[#EEF8FF] border-b border-[#E3E8F2] px-5 py-24 sm:py-32 text-[#0B0F19]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-right bg-no-repeat"
          style={{ backgroundImage: "url('/images/photos/template-solutions-bg.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF8FF]/88 via-[#EEF8FF]/45 via-45% to-transparent max-lg:from-[#EEF8FF]/92 max-lg:via-[#EEF8FF]/70"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className={`grid gap-10 ${s.hero.image ? "lg:grid-cols-2" : ""} items-center`}>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#1C2BFF]">
                Home · {CAT[s.category] ?? "Solutions"} · {s.nav}
              </p>
              <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-[64px] text-[#0B0F19] text-balance">
                {s.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#4A5670]">{s.hero.intro}</p>
              {items(s.hero.badges).length > 0 && (
                <div className="mt-6 flex flex-wrap gap-6 tabular-nums">
                  {items(s.hero.badges).map((b) => (
                    <div key={b.label} className="text-sm text-[#0B0F19]">
                      <b className="text-[#1C2BFF] font-bold">{b.value}</b>{" "}
                      <span className="text-[#4A5670]">{b.label}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Btn href="#contact">
                  {s.hero.ctaLabel} <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Btn>
              </div>
              {s.hero.auditNote && <p className="mt-3 max-w-xl text-sm text-[#4A5670]">{s.hero.auditNote}</p>}
            </div>
            {s.hero.image && (
              <div className="overflow-hidden rounded-2xl border border-[#E3E8F2] bg-white/88 shadow-xl">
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

      {items(s.proof).length > 0 && (
        <div className="border-b border-[#E3E8F2] bg-white/85 backdrop-blur-md px-5 py-8">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-5 tabular-nums">
            {items(s.proof).map((x) => (
              <div key={x.name}>
                <div className="text-sm text-[#4A5670]">{x.name}</div>
                <b className="font-display text-3xl text-[#1C2BFF]">{x.value}</b>
                <div className="text-xs text-[#4A5670]">{x.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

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

      {badges.length > 0 && (
        <div className="bg-[#0B0F19] border-t border-[#1F2A44] px-5 py-7">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#A3B8CC]">
            {badges.map((b, i) => (
              <span key={b} className="inline-flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-[#2A3555]">·</span>}
                <span>{b}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
