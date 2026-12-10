"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { TbArrowLeft, TbLoader } from "react-icons/tb";
import { apiFetch } from "@/lib/api";

type Rec = Record<string, any>;
const CATS = [
  { v: "solutions", label: "Solutions", url: (s: string) => `/${s}` },
];
const SITE = process.env.NEXT_PUBLIC_WEBSITE_URL || "https://www.rhinonlabs.com";

const E = (n: number, o: Rec) => Array.from({ length: n }, () => ({ ...o }));
const SKELETON: Rec = {
  "hero.badges": [{ value: "", label: "" }],
  "hero.pillars": E(3, { title: "", text: "" }),
  proof: E(5, { name: "", value: "", label: "" }),
  answersTitle: "",
  answers: E(6, { title: "", text: "" }),
  overview: { title: "", paragraphs: ["", ""], callout: { text: "", cta: "" } },
  tracks: { title: "", intro: "", items: E(2, { label: "Track 01", title: "", problem: "", bullets: ["", ""], success: "", cta: "" }) },
  beforeAfter: { title: "", intro: "", withLabel: "", rows: E(5, { step: "", today: "", withUs: "" }) },
  howItWorks: { title: "", intro: "", steps: E(4, { label: "Step 01", title: "", bullets: ["", ""] }) },
  workflows: { title: "", intro: "", items: [{ tag: "", title: "", software: "", team: "", watch: "" }] },
  capabilities: { title: "", intro: "", items: E(6, { title: "", text: "", linkLabel: "", linkHref: "" }), banner: { text: "", cta: "" } },
  caseStudies: [{ tag: "", title: "", problem: "", built: "", human: "", url: "", image: "" }],
  delivery: { title: "", intro: "", stages: E(5, { title: "", text: "", deliverable: "" }) },
  compliance: { title: "", intro: "", cards: E(4, { title: "", text: "" }), wontDo: { title: "What we will not do", items: ["", ""] }, cta: "" },
  integrity: { title: "", intro: "", columns: E(4, { heading: "", bullets: ["", "", "", ""] }) },
  options: { title: "", intro: "", note: "", items: E(3, { tag: "", title: "", when: "", adds: "", watch: "", best: "" }) },
  pricing: { title: "", range: "", paragraphs: [""], factors: E(3, { title: "", text: "" }), cta: { text: "", label: "" } },
  integrations: { title: "", intro: "", items: E(8, { title: "", text: "" }) },
  models: E(3, { title: "", text: "", bestFor: "", featured: false }),
  related: E(3, { title: "", text: "", href: "" }),
  faqs: E(12, { q: "", a: "" }),
  finalCta: { title: "", text: "", bullets: ["", "", "", ""] },
};
const GROUPS: [string, string[]][] = [
  ["Proof + Answers + Overview", ["proof", "answersTitle", "answers", "overview"]],
  ["Tracks + Before/After", ["tracks", "beforeAfter"]],
  ["How it works + Workflows", ["howItWorks", "workflows"]],
  ["Capabilities + Case studies", ["capabilities", "caseStudies"]],
  ["Delivery + Compliance + Safety", ["delivery", "compliance", "integrity"]],
  ["Options + Pricing + Integrations", ["options", "pricing", "integrations"]],
  ["Models + Related + FAQs + CTA", ["models", "related", "faqs", "finalCta"]],
];
const TABS = ["Basics + SEO", "Hero", ...GROUPS.map(g => g[0])];

const EMPTY: Rec = {
  slug: "", category: "solutions", status: "draft", nav: "",
  seo: { metaTitle: "", metaDesc: "", ogImage: "" },
  hero: { title: "", intro: "", ctaLabel: "", auditNote: "", image: "" },
  sections: {},
};

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");

function prune(v: any): any {
  if (typeof v === "string") return v.trim() === "" ? undefined : v;
  if (Array.isArray(v)) { const a = v.map(prune).filter(x => x !== undefined); return a.length ? a : undefined; }
  if (v && typeof v === "object") {
    const o: Rec = {};
    for (const [k, x] of Object.entries(v)) { const p = prune(x); if (p !== undefined) o[k] = p; }
    return Object.keys(o).length ? o : undefined;
  }
  return v === false || v === null ? undefined : v;
}

function JsonField({ name, value, onChange }: { name: string; value: any; onChange: (v: any) => void }) {
  const [text, setText] = useState(value === undefined ? "" : JSON.stringify(value, null, 2));
  const [err, setErr] = useState("");
  const apply = (t: string) => {
    setText(t);
    if (!t.trim()) { onChange(undefined); setErr(""); return; }
    try { onChange(JSON.parse(t)); setErr(""); } catch { setErr("Invalid JSON. Not applied yet."); }
  };
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-semibold">{name}</span>
        <span className="space-x-2 text-xs">
          <button type="button" className="underline" onClick={() => apply(JSON.stringify(SKELETON[name], null, 2))}>Insert empty structure</button>
          <button type="button" className="text-red-600 underline" onClick={() => apply("")}>Clear (hides section)</button>
        </span>
      </div>
      <textarea rows={value === undefined ? 3 : 12} value={text} onChange={e => apply(e.target.value)}
        placeholder="Empty = section hidden" className="w-full rounded-lg border bg-background px-3 py-2 font-mono text-xs" />
      {err && <p className="text-xs text-red-600">{err}</p>}
    </div>
  );
}

const input = "w-full px-3 py-2 border rounded-lg bg-background text-sm";

export function SolutionPageEditor({ id }: { id?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const listPath = `/${pathname.split("/")[1]}/content/${params.domain as string}/solutions`;

  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");
  const [data, setData] = useState<Rec>(EMPTY);

  useEffect(() => {
    if (!id) return;
    apiFetch<{ solution: Rec }>(`/content/solutions/admin/${id}`)
      .then(res => {
        const r = res.solution;
        if (r) setData({ ...EMPTY, ...r, seo: { ...EMPTY.seo, ...r.seo }, hero: { ...EMPTY.hero, ...r.hero }, sections: r.sections || {} });
      })
      .catch(() => setMsg("Could not load this page."))
      .finally(() => setLoading(false));
  }, [id]);

  const setHero = (p: Rec) => setData((d: Rec) => ({ ...d, hero: { ...d.hero, ...p } }));
  const setSeo = (p: Rec) => setData((d: Rec) => ({ ...d, seo: { ...d.seo, ...p } }));
  const setSection = (k: string, v: any) => setData((d: Rec) => {
    const sections = { ...d.sections };
    if (v === undefined) delete sections[k]; else sections[k] = v;
    return { ...d, sections };
  });

  const save = async (status: "draft" | "published") => {
    const slug = slugify(data.slug);
    const problems: string[] = [];
    if (!slug) problems.push("Slug is required");
    if (!data.nav.trim()) problems.push("Short name is required");
    if (status === "published") {
      if (!data.hero.title.trim()) problems.push("Hero title is required to publish");
      if (!data.hero.intro.trim()) problems.push("Hero intro is required to publish");
    }
    if (problems.length) { setMsg(problems.join(" · ")); return; }
    setSaving(true); setMsg("");
    const payload = {
      slug, category: data.category, status, nav: data.nav.trim(),
      seo: prune(data.seo) ?? {}, hero: prune(data.hero) ?? {}, sections: prune(data.sections) ?? {},
    };
    try {
      await apiFetch(id ? `/content/solutions/${id}` : "/content/solutions", { method: id ? "PUT" : "POST", body: JSON.stringify(payload) });
      router.push(listPath);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Save failed");
    } finally { setSaving(false); }
  };

  if (loading) return <div className="flex items-center justify-center gap-2 p-12 text-sm text-muted-foreground"><TbLoader className="h-4 w-4 animate-spin" /> Loading…</div>;

  const cat = CATS.find(c => c.v === data.category) || CATS[0];
  const liveUrl = `${SITE}${cat.url(slugify(data.slug))}`;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <button type="button" onClick={() => router.push(listPath)} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"><TbArrowLeft className="h-4 w-4" /> Back to Solutions</button>
        <div className="flex items-center gap-2">
          {id && data.status === "published" && <a href={liveUrl} target="_blank" rel="noreferrer" className="rounded-lg border px-3.5 py-2 text-sm font-medium hover:bg-muted">View live page</a>}
          <button type="button" disabled={saving} onClick={() => save("draft")} className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50">Save Draft</button>
          <button type="button" disabled={saving} onClick={() => save("published")} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-50">{saving ? "Saving…" : "Publish"}</button>
        </div>
      </div>
      {msg && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{msg}</p>}

      <div className="flex flex-wrap gap-1.5 border-b pb-3">
        {TABS.map((t, i) => (
          <button key={t} type="button" onClick={() => setTab(i)} className={`rounded-lg px-3 py-1.5 text-xs font-medium ${tab === i ? "bg-primary text-primary-foreground" : "bg-muted/50 hover:bg-muted"}`}>{t}</button>))}
      </div>

      <div className="space-y-5 rounded-xl border bg-card p-6">
        {tab === 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-1 text-sm"><span className="font-medium">Category *</span>
              <select value={data.category} disabled={!!id} onChange={e => setData({ ...data, category: e.target.value })} className={input}>
                {CATS.map(c => <option key={c.v} value={c.v}>{c.label}</option>)}</select></label>
            <label className="space-y-1 text-sm"><span className="font-medium">Slug *</span>
              <input value={data.slug} onChange={e => setData({ ...data, slug: e.target.value })} onBlur={e => setData((d: Rec) => ({ ...d, slug: slugify(e.target.value) }))} placeholder="ai-voice-agent" className={input} /></label>
            <p className="text-xs text-muted-foreground md:col-span-2">Page URL: <code>{cat.url(slugify(data.slug) || "slug")}</code>. Category cannot change after creation.</p>
            <label className="space-y-1 text-sm md:col-span-2"><span className="font-medium">Short name * (breadcrumb + default headings)</span>
              <input value={data.nav} onChange={e => setData({ ...data, nav: e.target.value })} className={input} /></label>
            <label className="space-y-1 text-sm md:col-span-2"><span className="font-medium">SEO title</span>
              <input value={data.seo.metaTitle} onChange={e => setSeo({ metaTitle: e.target.value })} className={input} /></label>
            <label className="space-y-1 text-sm md:col-span-2"><span className="font-medium">SEO description</span>
              <textarea rows={3} value={data.seo.metaDesc} onChange={e => setSeo({ metaDesc: e.target.value })} className={input} /></label>
            <label className="space-y-1 text-sm md:col-span-2"><span className="font-medium">Share image URL</span>
              <input value={data.seo.ogImage || ""} onChange={e => setSeo({ ogImage: e.target.value })} className={input} /></label>
          </div>)}

        {tab === 1 && (
          <div className="space-y-4">
            {([["title", "Hero title *", 1], ["intro", "Hero intro *", 4], ["ctaLabel", "CTA button label", 1], ["auditNote", "Small note under the CTA (what happens within a week)", 2], ["image", "Hero image URL (optional)", 1]] as const).map(([k, label, rows]) => (
              <label key={k} className="block space-y-1 text-sm"><span className="font-medium">{label}</span>
                {rows === 1 ? <input value={data.hero[k] || ""} onChange={e => setHero({ [k]: e.target.value })} className={input} />
                  : <textarea rows={rows} value={data.hero[k] || ""} onChange={e => setHero({ [k]: e.target.value })} className={input} />}</label>))}
            <JsonField key="hb" name="hero.badges" value={data.hero.badges} onChange={v => setHero({ badges: v })} />
            <JsonField key="hp" name="hero.pillars" value={data.hero.pillars} onChange={v => setHero({ pillars: v })} />
          </div>)}

        {tab >= 2 && GROUPS[tab - 2][1].map(k => (
          <JsonField key={`${tab}-${k}`} name={k} value={data.sections[k]} onChange={v => setSection(k, v)} />))}
      </div>
    </div>
  );
}
