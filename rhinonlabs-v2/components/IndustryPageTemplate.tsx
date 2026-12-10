import type { ReactNode } from "react";
import Link from "next/link";
import type { IndustryPageData } from "@/types/industryPage";
import type { SharedData } from "@/types/servicePage";
import SolutionLeadForm from "./SolutionLeadForm";

const filled = (x: unknown): boolean =>
  typeof x === "string" ? x.trim() !== "" :
  Array.isArray(x) ? x.some(filled) :
  x && typeof x === "object" ? Object.values(x).some(filled) : false;
const items = <T,>(a?: T[] | null): T[] => (a ?? []).filter(filled);
const ini = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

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
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {answers.map((a) => (
              <div key={a.title} className="border-t-2 border-[#1C2BFF] pt-4">
                <h3 className={`text-lg font-bold ${p.h}`}>{a.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${p.p}`}>{a.text}</p>
              </div>
            ))}
          </div>
          <div className={`mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5 ${p.tint}`}>
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] font-bold text-white">
                {shared.founder.photo ? <img src={shared.founder.photo} alt={shared.founder.name} className="h-full w-full object-cover" /> : ini(shared.founder.name)}
              </span>
              <div>
                <div className={`font-semibold ${p.h}`}>{shared.founder.name}</div>
                <div className={`text-sm ${p.p}`}>{shared.founder.role}</div>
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
      <div className="grid gap-6 md:grid-cols-3">
        {items(wu?.items).map((item) => (
          <div key={item.title} className={`rounded-2xl border p-6 space-y-3 ${pal(d).card}`}>
            <div className={`text-xs font-bold uppercase tracking-wider ${pal(d).ac}`}>{item.step} · {item.role}</div>
            <h3 className={`text-lg font-bold ${pal(d).h}`}>{item.title}</h3>
            <p className={`text-sm leading-relaxed ${pal(d).p}`}>{item.text}</p>
            {item.humanNote && <p className={`text-xs pt-2 border-t ${d ? "border-[#1F2A44]" : "border-[#E3E8F2]"} ${pal(d).p}`}><b>Staff take over:</b> {item.humanNote}</p>}
          </div>
        ))}
      </div>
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
      <div className={`overflow-x-auto rounded-2xl border ${pal(d).card}`}>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr>
              <th className={`p-4 ${pal(d).h}`}>Rule</th>
              <th className={`p-4 ${pal(d).h}`}>What it requires</th>
              <th className="bg-[#1C2BFF] p-4 text-white">What we build into the app</th>
            </tr>
          </thead>
          <tbody>
            {items(rs?.rows).map((r) => (
              <tr key={r.rule} className={`border-t ${d ? "border-[#1F2A44]" : "border-[#E3E8F2]"}`}>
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
        {items(of?.items).map((item) => (
          <div key={item.title} className={`rounded-2xl border p-6 ${pal(d).card}`}>
            <h3 className={`text-lg font-bold ${pal(d).h}`}>{item.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${pal(d).p}`}>{item.text}</p>
          </div>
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
          <Link key={p.title} href={p.url || "#"} className={`rounded-2xl border p-5 block ${pal(d).card}`}>
            <div className={`text-xs font-semibold ${pal(d).ac}`}>{p.category}</div>
            <h3 className={`mt-1 text-lg font-bold ${pal(d).h}`}>{p.title}</h3>
            <div className="mt-3 flex gap-4">
              {items(p.stats).slice(0, 2).map((x) => (
                <div key={x.label}>
                  <b className="block text-lg text-[#1C2BFF]">{x.value}</b>
                  <span className={`text-xs ${pal(d).p}`}>{x.label}</span>
                </div>
              ))}
            </div>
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
          <div key={t.name + t.role} className={`rounded-2xl border p-6 ${pal(d).card}`}>
            <p className={`leading-relaxed ${pal(d).h}`}>“{t.quote}”</p>
            <div className="mt-4 text-sm">
              <b className={pal(d).h}>{t.name}</b> · <span className={pal(d).p}>{t.role}</span>
            </div>
          </div>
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
        {pr?.range && <p className="text-3xl font-extrabold text-[#1C2BFF]">{pr.range}</p>}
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
    body: (d) => (
      <div className="max-w-3xl space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className={`rounded-2xl border px-5 ${pal(d).card}`}>
            <summary className={`cursor-pointer py-4 font-semibold ${pal(d).h}`}>{f.q}</summary>
            <p className={`pb-4 text-sm leading-relaxed ${pal(d).p}`}>{f.a}</p>
          </details>
        ))}
      </div>
    ),
  });

  secs.push({
    key: "contact",
    eyebrow: "Contact",
    title: s.finalCta?.title || `Talk to our ${s.nav} team.`,
    body: (d) => (
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          {s.finalCta?.text && <p className={`max-w-xl leading-relaxed ${pal(d).p}`}>{s.finalCta.text}</p>}
          <p className={`mt-6 text-sm ${pal(d).p}`}><b className={pal(d).h}>{shared.contact.email}</b><br />{shared.contact.phone}</p>
          <div className="mt-4"><Btn href={wa} d={d} ghost>Chat on WhatsApp</Btn></div>
        </div>
        <div className="rounded-2xl border border-[#E3E8F2] bg-white p-6">
          <SolutionLeadForm needs={[s.nav]} current={s.nav} />
        </div>
      </div>
    ),
  });

  return (
    <main className="bg-white font-body text-[#0B0F19]">
      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat px-5 py-20 sm:py-28 text-[#0B0F19]"
        style={{ backgroundImage: "url('/images/photos/service-hero-bg.webp')" }}
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-sm text-[#4A5670]">Home / Industries / {s.nav}</p>
          <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-7xl text-[#0B0F19]">{s.hero.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#4A5670]">{s.hero.intro}</p>
          <div className="mt-7 flex flex-wrap gap-3"><Btn href="#contact">{s.hero.ctaLabel || "Book a 30-minute technical call"}</Btn></div>
          {s.hero.auditNote && <p className="mt-3 max-w-xl text-sm text-[#6B7891]">{s.hero.auditNote}</p>}
          {items(s.hero.pillars).length > 0 && (
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {items(s.hero.pillars).map((p) => (
                <div key={p.title} className="border-l-2 border-[#1C2BFF] pl-4">
                  <b className="text-[#0B0F19]">{p.title}</b>
                  <p className="mt-1 text-sm text-[#4A5670]">{p.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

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
          </section>
        );
      })}
    </main>
  );
}
