import type { ReactNode } from "react";
import Link from "next/link";
import type { SolutionPageData } from "@/types/solutionPage";
import type { SharedData } from "@/types/servicePage";
import SolutionLeadForm from "./SolutionLeadForm";

const filled = (x: unknown): boolean =>
  typeof x === "string" ? x.trim() !== "" :
  Array.isArray(x) ? x.some(filled) :
  x && typeof x === "object" ? Object.values(x).some(filled) : false;
const items = <T,>(a?: T[] | null): T[] => (a ?? []).filter(filled);
const ini = (n: string) => n.split(" ").map(w => w[0]).slice(0, 2).join("");
const CAT: Record<string, string> = { solutions: "Solutions", healthcare: "Healthcare", "ai-ml": "AI Solutions" };

const pal = (d: boolean) => ({
  card: d ? "border-[#1F2A44] bg-[#111827] shadow-sm hover:border-[#3B4B72] hover:shadow-xl transition-all duration-300" : "border-[#E3E8F2] bg-white shadow-sm hover:border-[#B9C5FF] hover:shadow-xl transition-all duration-300",
  h: d ? "text-white" : "text-[#0B0F19]",
  p: d ? "text-[#A3B8CC]" : "text-[#4A5670]",
  ac: d ? "text-[#8A96FF]" : "text-[#1C2BFF]",
  ghost: d ? "border-[#2A3555] text-white" : "border-[#CBD5E1] text-[#0B0F19]",
  tint: d ? "bg-[#0F1626] border-[#1F2A44]" : "bg-[#F5F7FB] border-[#E3E8F2]",
});

function Btn({ href, d, ghost, children }: { href: string; d?: boolean; ghost?: boolean; children: ReactNode }) {
  const cls = `inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-90 ${ghost ? `border ${pal(!!d).ghost}` : "bg-[#1C2BFF] text-white"}`;
  return href.startsWith("/") || href.startsWith("#")
    ? <Link href={href} className={cls}>{children}</Link>
    : <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>;
}
function Banner({ d, text, cta, href = "#contact" }: { d: boolean; text: string; cta: string; href?: string }) {
  return (
    <div className={`mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6 ${pal(d).tint}`}>
      <p className={`max-w-2xl text-base font-semibold ${pal(d).h}`}>{text}</p><Btn href={href} d={d}>{cta}</Btn>
    </div>
  );
}
function Dots({ d, list }: { d: boolean; list: string[] }) {
  return (
    <ul className={`mt-3 space-y-2 text-sm ${pal(d).p}`}>
      {items(list).map(i => (
        <li key={i} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1C2BFF]" /><span>{i}</span></li>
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
    <div className={`rounded-3xl border p-6 sm:p-7 ${p.card}`}>
      {title && <h3 className={`font-display text-lg font-bold tracking-tight ${p.h}`}>{title}</h3>}
      {text && <p className={`mt-2 text-[15px] leading-7 ${p.p}`}>{text}</p>}
      {children}
    </div>
  );
}

type Sec = { key: string; eyebrow?: string; title: string; intro?: string; body: (d: boolean) => ReactNode };

export default function SolutionPageTemplate({ s, shared }: { s: SolutionPageData; shared: SharedData }) {
  const wa = `https://wa.me/${shared.contact.whatsapp}`;
  const secs: Sec[] = [];
  const add = (cond: unknown, x: Sec) => { if (cond) secs.push(x); };

  const answers = items(s.answers);
  add(answers.length, { key: "answers", eyebrow: "In brief", title: s.answersTitle || `${s.nav}, in six answers.`, body: d => {
    const p = pal(d);
    return (<>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{answers.map(a => (
        <div key={a.title} className="border-t-2 border-[#1C2BFF] pt-4">
          <h3 className={`text-lg font-bold ${p.h}`}>{a.title}</h3><p className={`mt-2 text-sm leading-relaxed ${p.p}`}>{a.text}</p></div>))}</div>
      <div className={`mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 ${p.tint}`}>
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] font-bold text-white">
            {shared.founder.photo ? <img src={shared.founder.photo} alt={shared.founder.name} className="h-full w-full object-cover" /> : ini(shared.founder.name)}</span>
          <div><div className={`font-semibold ${p.h}`}>{shared.founder.name}</div>
            <div className={`text-sm ${p.p}`}>{shared.founder.role}{shared.founder.linkedin && <> · <a href={shared.founder.linkedin} className={p.ac}>LinkedIn</a></>}</div></div>
        </div>
        <div className="flex flex-wrap gap-3"><Btn href="#contact" d={d}>{s.hero.ctaLabel || "Get my quote"}</Btn><Btn href={wa} d={d} ghost>Chat on WhatsApp</Btn></div>
      </div></>);
  }});

  const ov = s.overview;
  add(ov && (items(ov.paragraphs).length || ov.title), { key: "overview", eyebrow: "Overview", title: ov?.title ?? "", body: d => (<>
    {items(ov?.paragraphs).map((t, i) => <p key={i} className={`mb-4 max-w-3xl leading-relaxed ${pal(d).p}`}>{t}</p>)}
    {filled(ov?.callout) && <Banner d={d} text={ov!.callout!.text} cta={ov!.callout!.cta} />}</>) });

  const tr = s.tracks, trItems = items(tr?.items);
  add(trItems.length, { key: "tracks", eyebrow: "Two ways in", title: tr?.title ?? "", intro: tr?.intro, body: d => (
    <Grid cols={2}>{trItems.map(t => (
      <Card key={t.title} d={d}>
        <div className={`text-xs font-semibold ${pal(d).ac}`}>{t.label}</div>
        <h3 className={`mt-1 text-xl font-bold ${pal(d).h}`}>{t.title}</h3>
        <p className={`mt-2 text-sm italic ${pal(d).p}`}>{t.problem}</p>
        <Dots d={d} list={t.bullets} />
        <p className={`mt-4 text-sm font-semibold ${pal(d).h}`}>Success metric: <span className="font-normal">{t.success}</span></p>
        {t.cta && <Link href="#contact" className={`mt-3 inline-block text-sm font-semibold ${pal(d).ac}`}>{t.cta} →</Link>}
      </Card>))}</Grid>) });

  const ba = s.beforeAfter, baRows = items(ba?.rows);
  add(baRows.length, { key: "beforeAfter", eyebrow: "What changes", title: ba?.title ?? "", intro: ba?.intro, body: d => (
    <div className={`overflow-x-auto rounded-2xl border ${pal(d).card}`}>
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead><tr><th className={`p-4 ${pal(d).h}`}>Step</th><th className={`p-4 ${pal(d).h}`}>Today</th>
          <th className="bg-[#1C2BFF] p-4 text-white">✓ {ba?.withLabel || `With ${s.nav}`}</th></tr></thead>
        <tbody>{baRows.map(r => (
          <tr key={r.step} className={`border-t ${d ? "border-[#1F2A44]" : "border-[#E3E8F2]"}`}>
            <td className={`p-4 font-semibold ${pal(d).h}`}>{r.step}</td><td className={`p-4 ${pal(d).p}`}>{r.today}</td>
            <td className={`p-4 ${pal(d).h}`}><span className="text-[#1C2BFF]">✓ </span>{r.withUs}</td></tr>))}</tbody>
      </table></div>) });

  const hw = s.howItWorks, hwSteps = items(hw?.steps);
  add(hwSteps.length, { key: "how", eyebrow: "How it works", title: hw?.title ?? "", intro: hw?.intro, body: d => (
    <Grid cols={4}>{hwSteps.map((st, i) => (
      <div key={st.title} className={`rounded-2xl border p-6 ${pal(d).card} ${i === hwSteps.length - 1 ? "!border-[#1C2BFF]" : ""}`}>
        <div className={`text-xs font-semibold ${pal(d).ac}`}>{st.label}</div>
        <h3 className={`mt-1 text-lg font-bold ${pal(d).h}`}>{st.title}</h3><Dots d={d} list={st.bullets} /></div>))}</Grid>) });

  const wf = s.workflows, wfItems = items(wf?.items);
  add(wfItems.length, { key: "workflows", eyebrow: "Workflows", title: wf?.title ?? "", intro: wf?.intro, body: d => (
    <Grid>{wfItems.map(w => (
      <Card key={w.title} d={d}>
        {w.tag && <div className={`text-xs font-semibold ${pal(d).ac}`}>{w.tag}</div>}
        <h3 className={`mt-1 text-lg font-bold ${pal(d).h}`}>{w.title}</h3>
        {([["Software", w.software], ["Your team", w.team], ["Watch", w.watch]] as const).map(([k, v]) => v && (
          <p key={k} className={`mt-3 text-sm ${pal(d).p}`}><b className={pal(d).h}>{k}: </b>{v}</p>))}
      </Card>))}</Grid>) });

  const cp = s.capabilities, cpItems = items(cp?.items);
  add(cpItems.length, { key: "capabilities", eyebrow: "What it handles", title: cp?.title ?? "", intro: cp?.intro, body: d => (<>
    <Grid>{cpItems.map(c => (
      <Card key={c.title} d={d} title={c.title} text={c.text}>
        {c.linkLabel && c.linkHref && <Link href={c.linkHref} className={`mt-3 inline-block text-sm font-semibold ${pal(d).ac}`}>{c.linkLabel} →</Link>}</Card>))}</Grid>
    {filled(cp?.banner) && <Banner d={d} text={cp!.banner!.text} cta={cp!.banner!.cta} />}</>) });

  const cs = items(s.caseStudies);
  add(cs.length, { key: "cases", eyebrow: "Case studies", title: "Products our engineers built, and who stays in charge.", body: d => (
    <Grid>{cs.map(c => (
      <Card key={c.title} d={d}>
        {c.image && <img src={c.image} alt={c.title} className="mb-4 aspect-[16/10] w-full rounded-xl object-cover" />}
        <div className={`text-xs font-semibold ${pal(d).ac}`}>{c.tag}</div>
        <h3 className={`mt-1 text-lg font-bold ${pal(d).h}`}>{c.title}</h3>
        {([["The problem", c.problem], ["What we built", c.built], ["Who stays in charge", c.human]] as const).map(([k, v]) => v && (
          <p key={k} className={`mt-3 text-sm ${pal(d).p}`}><b className={pal(d).h}>{k}: </b>{v}</p>))}
        {c.url && <Link href={c.url} className={`mt-3 inline-block text-sm font-semibold ${pal(d).ac}`}>Read the case study →</Link>}
      </Card>))}</Grid>) });

  const dl = s.delivery, dlStages = items(dl?.stages);
  add(dlStages.length, { key: "delivery", eyebrow: "How we deliver", title: dl?.title ?? "", intro: dl?.intro, body: d => (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{dlStages.map((st, i) => (
      <Card key={st.title} d={d}>
        <div className={`text-xs font-semibold ${pal(d).ac}`}>Stage {String(i + 1).padStart(2, "0")}</div>
        <h3 className={`mt-1 text-lg font-bold ${pal(d).h}`}>{st.title}</h3>
        <p className={`mt-2 text-sm ${pal(d).p}`}>{st.text}</p>
        {st.deliverable && <p className={`mt-3 text-xs font-semibold ${pal(d).ac}`}>You get: {st.deliverable}</p>}</Card>))}</div>) });

  const co = s.compliance, coCards = items(co?.cards);
  add(coCards.length, { key: "compliance", eyebrow: "Compliance", title: co?.title ?? "", intro: co?.intro, body: d => (<>
    <Grid cols={2}>{coCards.map((c, i) => (
      <Card key={c.title} d={d}>
        <div className={`text-sm font-bold ${pal(d).ac}`}>{String(i + 1).padStart(2, "0")}</div>
        <h3 className={`mt-1 text-lg font-bold ${pal(d).h}`}>{c.title}</h3><p className={`mt-2 text-sm ${pal(d).p}`}>{c.text}</p></Card>))}</Grid>
    {filled(co?.wontDo) && (
      <div className="mt-8 rounded-2xl border-2 border-dashed border-[#1C2BFF] p-6">
        <h3 className={`text-lg font-bold ${pal(d).h}`}>{co!.wontDo!.title || "What we will not do"}</h3><Dots d={d} list={co!.wontDo!.items} /></div>)}
    {co?.cta && <div className="mt-6"><Btn href="#contact" d={d}>{co.cta}</Btn></div>}</>) });

  const ig = s.integrity, igCols = items(ig?.columns);
  add(igCols.length, { key: "integrity", eyebrow: "Safety and trust", title: ig?.title ?? "", intro: ig?.intro, body: d => (
    <Grid cols={4}>{igCols.map(c => <Card key={c.heading} d={d} title={c.heading}><Dots d={d} list={c.bullets} /></Card>)}</Grid>) });

  const op = s.options, opItems = items(op?.items);
  add(opItems.length, { key: "options", eyebrow: "Build or buy", title: op?.title ?? "", intro: op?.intro, body: d => (<>
    <Grid>{opItems.map(o => (
      <Card key={o.title} d={d}>
        <div className={`text-xs font-semibold ${pal(d).ac}`}>{o.tag}</div>
        <h3 className={`mt-1 text-lg font-bold ${pal(d).h}`}>{o.title}</h3><p className={`mt-2 text-sm ${pal(d).p}`}>{o.when}</p>
        {([["We add", o.adds], ["Watch for", o.watch], ["Best for", o.best]] as const).map(([k, v]) => v && (
          <p key={k} className={`mt-2 text-sm ${pal(d).p}`}><b className={pal(d).h}>{k}: </b>{v}</p>))}</Card>))}</Grid>
    {op?.note && <p className={`mt-6 text-sm ${pal(d).p}`}>{op.note}</p>}</>) });

  const projects = items(shared.projects);
  add(projects.length, { key: "projects", eyebrow: "In production", title: "Products we have shipped, and the numbers behind them.", body: d => (<>
    <div className="flex snap-x gap-5 overflow-x-auto pb-3">{projects.map(p => (
      <Link key={p.title} href={p.url || "#"} className={`w-[300px] shrink-0 snap-start rounded-2xl border p-5 ${pal(d).card}`}>
        <div className={`flex justify-between text-xs ${pal(d).p}`}><span>{p.category}</span>{p.live && <span className="font-semibold text-green-600">● Live</span>}</div>
        <div className={`my-3 grid aspect-[16/10] place-items-center overflow-hidden rounded-xl text-xs ${pal(d).tint} ${pal(d).p}`}>
          {p.image ? <img src={p.image} alt={p.title} className="h-full w-full object-cover" /> : "App screenshot"}</div>
        <h3 className={`font-bold ${pal(d).h}`}>{p.title}</h3>
        <div className="mt-2 flex gap-5">{items(p.stats).slice(0, 2).map(x => (
          <div key={x.label}><b className="block text-xl text-[#1C2BFF]">{x.value}</b><span className={`text-xs ${pal(d).p}`}>{x.label}</span></div>))}</div>
        <div className="mt-3 flex flex-wrap gap-1.5">{items(p.tags).map(t => <span key={t} className={`rounded border px-2 py-0.5 text-xs ${pal(d).ghost}`}>{t}</span>)}</div>
      </Link>))}</div>
    <Banner d={d} text="Want to see a build like yours?" cta="Book a walkthrough" /></>) });

  const tm = items(shared.testimonials);
  add(tm.length, { key: "refs", eyebrow: "Client references", title: "Signed references from teams we built for.", body: d => (
    <Grid cols={2}>{tm.map(t => (
      <Card key={t.name + t.role} d={d}>
        <p className={`leading-relaxed ${pal(d).h}`}>“{t.quote}”</p>
        <div className="mt-4 flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] text-sm font-bold text-white">
            {t.photo ? <img src={t.photo} alt={t.name} className="h-full w-full object-cover" /> : ini(t.name)}</span>
          <div className="text-sm"><b className={pal(d).h}>{t.name}</b><br /><span className={pal(d).p}>{t.role}</span></div></div>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
          {t.referenceUrl && <Link href={t.referenceUrl} className={pal(d).ac}>Read the reference</Link>}
          {t.projectUrl && <Link href={t.projectUrl} className={pal(d).ac}>See the project</Link>}
          {t.videoUrl && <Link href={t.videoUrl} className={pal(d).ac}>Watch story</Link>}</div></Card>))}</Grid>) });

  const pr = s.pricing;
  add(pr && (items(pr.paragraphs).length || pr.range), { key: "pricing", eyebrow: "Pricing", title: pr?.title ?? "", body: d => (<>
    {pr?.range && <p className="text-3xl font-extrabold text-[#1C2BFF]">{pr.range}</p>}
    {items(pr?.paragraphs).map((t, i) => <p key={i} className={`mt-4 max-w-3xl leading-relaxed ${pal(d).p}`}>{t}</p>)}
    {items(pr?.factors).length > 0 && <div className="mt-8"><Grid>{items(pr?.factors).map(f => <Card key={f.title} d={d} title={f.title} text={f.text} />)}</Grid></div>}
    {filled(pr?.cta) && <Banner d={d} text={pr!.cta!.text} cta={pr!.cta!.label} />}</>) });

  const it = s.integrations, itItems = items(it?.items);
  add(itItems.length, { key: "integrations", eyebrow: "Integration", title: it?.title ?? "", intro: it?.intro, body: d => (
    <Grid cols={4}>{itItems.map(i => <Card key={i.title} d={d} title={i.title} text={i.text} />)}</Grid>) });

  const md = items(s.models);
  add(md.length, { key: "models", eyebrow: "Engagement", title: "Ways to work together.", body: d => (
    <Grid>{md.map(m => (
      <div key={m.title} className={`relative rounded-2xl border p-6 ${pal(d).card} ${m.featured ? "!border-[#1C2BFF]" : ""}`}>
        {m.featured && <span className="absolute -top-3 right-4 rounded-full bg-[#1C2BFF] px-3 py-0.5 text-xs font-semibold text-white">Most chosen</span>}
        <h3 className={`text-lg font-bold ${pal(d).h}`}>{m.title}</h3><p className={`mt-2 text-sm ${pal(d).p}`}>{m.text}</p>
        <p className={`mt-3 text-sm ${pal(d).p}`}><b className={pal(d).h}>Best for: </b>{m.bestFor}</p></div>))}</Grid>) });

  const rel = items(s.related), offices = items(shared.offices);
  add(rel.length || offices.length, { key: "related", eyebrow: "Related", title: "Where this connects to the rest.", body: d => (<>
    {rel.length > 0 && <Grid>{rel.map(r => (
      <Link key={r.href} href={r.href} className={`rounded-2xl border p-6 ${pal(d).card}`}>
        <h3 className={`font-bold ${pal(d).h}`}>{r.title}</h3><p className={`mt-2 text-sm ${pal(d).p}`}>{r.text}</p></Link>))}</Grid>}
    {offices.length > 0 && <div className="mt-8"><Grid cols={2}>{offices.map(o => (
      <Card key={o.city} d={d} title={o.city}><p className={`mt-2 text-sm ${pal(d).p}`}>{o.address}<br />{o.phone}<br />{o.email}</p></Card>))}</Grid></div>}</>) });

  const faqs = items(s.faqs);
  add(faqs.length, { key: "faq", eyebrow: "FAQ", title: `${s.nav} FAQs.`, body: d => (
    <div className="max-w-3xl space-y-3">{faqs.map(f => (
      <details key={f.q} className={`rounded-2xl border px-5 ${pal(d).card}`}>
        <summary className={`cursor-pointer py-4 font-semibold ${pal(d).h}`}>{f.q}</summary><p className={`pb-4 text-sm leading-relaxed ${pal(d).p}`}>{f.a}</p></details>))}</div>) });

  const fc = s.finalCta;
  secs.push({ key: "contact", eyebrow: "Contact", title: fc?.title || `Scope your ${s.nav} project.`, body: d => (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>{fc?.text && <p className={`max-w-xl leading-relaxed ${pal(d).p}`}>{fc.text}</p>}
        {items(fc?.bullets).length > 0 && <><p className={`mt-6 font-semibold ${pal(d).h}`}>What happens next</p><Dots d={d} list={fc!.bullets} /></>}
        <p className={`mt-6 text-sm ${pal(d).p}`}><b className={pal(d).h}>{shared.contact.email}</b><br />{shared.contact.phone}</p>
        <div className="mt-4"><Btn href={wa} d={d} ghost>Chat on WhatsApp</Btn></div></div>
      <div className="rounded-2xl border border-[#E3E8F2] bg-white p-6"><SolutionLeadForm needs={[s.nav]} current={s.nav} /></div></div>) });

  const badges = items(shared.trustBadges);
  return (
    <main className="bg-white font-body text-[#0B0F19]">
      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat px-5 py-20 sm:py-28 text-[#0B0F19]"
        style={{ backgroundImage: "url('/images/photos/service-hero-bg.webp')" }}
      >
        <div className={`mx-auto grid max-w-7xl gap-10 ${s.hero.image ? "lg:grid-cols-2" : ""} items-center`}>
          <div>
            <p className="text-sm text-[#4A5670]">Home / {CAT[s.category] ?? "Solutions"} / {s.nav}</p>
            <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-7xl text-[#0B0F19]">{s.hero.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4A5670]">{s.hero.intro}</p>
            {items(s.hero.badges).length > 0 && <div className="mt-5 flex flex-wrap gap-3">{items(s.hero.badges).map(b => (
              <span key={b.label} className="rounded-full border border-[#1C2BFF]/20 bg-white/80 px-4 py-1.5 text-sm text-[#0B0F19]"><b className="text-[#1C2BFF]">{b.value}</b> {b.label}</span>))}</div>}
            <div className="mt-7 flex flex-wrap gap-3"><Btn href="#contact">{s.hero.ctaLabel}</Btn></div>
            {s.hero.auditNote && <p className="mt-3 max-w-xl text-sm text-[#6B7891]">{s.hero.auditNote}</p>}
          </div>
          {s.hero.image && <img src={s.hero.image} alt={s.hero.title} className="w-full rounded-2xl" />}
        </div>
        {items(s.hero.pillars).length > 0 && <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">{items(s.hero.pillars).map(p => (
          <div key={p.title} className="border-l-2 border-[#1C2BFF] pl-4"><b className="text-[#0B0F19]">{p.title}</b><p className="mt-1 text-sm text-[#4A5670]">{p.text}</p></div>))}</div>}
      </section>

      {items(s.proof).length > 0 && (
        <div className="border-b border-[#E3E8F2] bg-white px-5 py-8"><div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-5">
          {items(s.proof).map(x => (<div key={x.name}><div className="text-sm text-[#4A5670]">{x.name}</div>
            <b className="text-3xl text-[#1C2BFF]">{x.value}</b><div className="text-xs text-[#4A5670]">{x.label}</div></div>))}</div></div>)}

      {secs.map((x, i) => {
        const d = i % 2 === 1;
        return (
          <section key={x.key} id={x.key === "contact" ? "contact" : undefined} className={`px-5 py-20 ${d ? "bg-[#0B0F19]" : "bg-white"}`}>
            <div className="mx-auto max-w-6xl">
              {x.eyebrow && <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${pal(d).ghost} ${pal(d).ac}`}>{x.eyebrow}</span>}
          <h2 className={`mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-[-0.035em] sm:text-4xl lg:text-5xl ${pal(d).h}`}>{x.title}</h2>
              {x.intro && <p className={`mt-3 max-w-3xl leading-relaxed ${pal(d).p}`}>{x.intro}</p>}
              <div className="mt-8">{x.body(d)}</div>
            </div>
          </section>);
      })}

      {badges.length > 0 && <div className="bg-[#0B0F19] px-5 py-8"><div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-3">
        {badges.map(b => <span key={b} className="rounded-lg border border-[#2A3555] px-4 py-2 text-sm text-[#A3B8CC]">{b}</span>)}</div></div>}
    </main>
  );
}
