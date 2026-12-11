"use client";

import { useEffect, useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { TbArrowLeft, TbEye, TbLoader } from "react-icons/tb";
import { apiFetch } from "@/lib/api";

const TABS = [
  "Basics + SEO",
  "Hero",
  "Metrics + Answers",
  "Overview + Workflow",
  "Offerings + Edge",
  "Trial / Discovery",
  "Process + Tech",
  "Industries + Matrix",
  "Pricing + Models",
  "FAQs + Related",
] as const;

const EMPTY_SERVICE = {
  slug: "",
  category: "services",
  status: "draft",
  nav: "",
  seo: { metaTitle: "", metaDesc: "", ogImage: "" },
  hero: {
    title: "",
    intro: "",
    ctaLabel: "Book a Free Discovery Call",
    image: "",
    ndaNote: "NDA signed before we look at anything.",
    badges: [{ value: "4.9", label: "on Clutch" }],
    pillars: [
      { title: "", text: "" },
      { title: "", text: "" },
      { title: "", text: "" },
    ],
  },
  metrics: [{ project: "", value: "", label: "", logo: "" }],
  answers: [{ title: "What you get", text: "" }],
  overview: { title: "", paragraphs: [""] },
  workflow: {
    title: "",
    steps: [{ title: "", text: "" }],
    banner: { text: "", cta: "Schedule 30-Min Call" },
  },
  offerings: { title: "", items: [{ title: "", text: "" }] },
  caseStudies: [
    {
      tag: "",
      title: "",
      image: "",
      url: "",
      workflow: "",
      built: "",
      fit: "",
      documented: "",
    },
  ],
  caseStudyBanner: { text: "", cta: "Book a Walkthrough" },
  edge: { title: "", items: [{ title: "", text: "" }] },
  pilot: {
    title: "",
    columns: [{ heading: "", items: [""] }],
    cta: "Start a Pilot",
  },
  how: [{ title: "", text: "" }],
  process: [{ title: "", text: "", deliverable: "" }],
  tech: [{ name: "", icon: "" }],
  afterLaunch: { watch: [""], ship: [""] } as { watch: string[]; ship: string[] } | null,
  industries: [""] as string[],
  matrix: { title: "", columns: ["Feature", "MVP", "Enterprise"], rows: [["", "", ""]] as string[][] },
  pricing: {
    title: "",
    range: "",
    intro: "",
    factors: [{ title: "", text: "" }],
  },
  models: [{ title: "", text: "", bestFor: "", featured: false }],
  faqs: [{ q: "", a: "" }],
  relatedSlugs: [""] as string[],
};

function ServiceSectionJsonEditor({
  value,
  onApply,
  onValidityChange,
}: {
  value: Record<string, unknown>;
  onApply: (value: Record<string, unknown>) => void;
  onValidityChange: (isValid: boolean) => void;
}) {
  const [text, setText] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState("");

  return (
    <div className="space-y-2">
      <textarea
        rows={16}
        value={text}
        spellCheck={false}
        onChange={(e) => {
          const next = e.target.value;
          setText(next);
          try {
            const parsed: unknown = JSON.parse(next);
            if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
            onApply(parsed as Record<string, unknown>);
            setError("");
            onValidityChange(true);
          } catch {
            setError("Invalid JSON. Keep editing; valid JSON will be applied automatically.");
            onValidityChange(false);
          }
        }}
        className="w-full px-3 py-2 border rounded-lg font-mono text-xs bg-background"
      />
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

export function ServicePageEditor({ id }: { id?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const roleSlug = pathname.split("/")[1];
  const domain = params.domain as string;
  const listPath = `/${roleSlug}/content/${domain}/services`;

  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const [data, setData] = useState(EMPTY_SERVICE);
  const [sectionJsonInvalid, setSectionJsonInvalid] = useState(false);

  useEffect(() => {
    if (!id) return;
    apiFetch<{ service: typeof EMPTY_SERVICE }>(`/content/services/admin/${id}`)
      .then((res) => {
        if (res.service) setData({ ...EMPTY_SERVICE, ...res.service });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async (status: "draft" | "published") => {
    if (sectionJsonInvalid) return;
    setSaving(true);
    try {
      const payload = { ...data, status };
      if (id) {
        await apiFetch(`/content/services/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
      } else {
        await apiFetch(`/content/services`, {
          method: "POST",
          body: JSON.stringify(payload),
        });
      }
      router.push(listPath);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <TbLoader className="w-4 h-4 animate-spin" /> Loading service...
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <button
          type="button"
          onClick={() => router.push(listPath)}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <TbArrowLeft className="w-4 h-4" /> Back to Services
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPreview((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-sm font-medium hover:bg-muted"
          >
            <TbEye className="w-4 h-4" /> {preview ? "Edit" : "Preview"}
          </button>
          <button
            type="button"
            disabled={saving || sectionJsonInvalid}
            onClick={() => handleSave("draft")}
            className="px-4 py-2 rounded-lg border text-sm font-medium hover:bg-muted disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            type="button"
            disabled={saving || sectionJsonInvalid}
            onClick={() => handleSave("published")}
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Publish"}
          </button>
        </div>
      </div>

      {preview ? (
        <div className="border rounded-2xl p-8 bg-white text-[#0B0F19] space-y-6">
          <div className="text-xs uppercase tracking-wider text-[#1C2BFF] font-semibold">
            {data.category} / {data.slug}
          </div>
          <h1 className="text-3xl font-bold">{data.hero.title || data.nav || "Untitled Service"}</h1>
          <p className="text-[#4A5670]">{data.hero.intro}</p>
          {data.overview?.title && (
            <div className="pt-4 border-t">
              <h2 className="text-xl font-bold">{data.overview.title}</h2>
              {data.overview.paragraphs.map((p, i) => (
                <p key={i} className="mt-2 text-sm text-[#4A5670]">{p}</p>
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-1.5 border-b pb-3">
            {TABS.map((t, idx) => (
              <button
                key={t}
                type="button"
                onClick={() => { setTab(idx); setSectionJsonInvalid(false); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  tab === idx ? "bg-primary text-primary-foreground" : "bg-muted/50 hover:bg-muted"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="border rounded-xl p-6 space-y-4 bg-card">
            {tab === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1 text-sm">
                  <span className="font-medium block">Category</span>
                  <div className="px-3 py-2 border rounded-lg bg-muted/40 text-muted-foreground font-mono text-xs">
                    services
                  </div>
                </div>
                <label className="space-y-1 text-sm">
                  <span className="font-medium">Slug *</span>
                  <input
                    type="text"
                    value={data.slug}
                    onChange={(e) => setData({ ...data, slug: e.target.value })}
                    placeholder="web-application-development"
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  />
                </label>
                <label className="space-y-1 text-sm md:col-span-2">
                  <span className="font-medium">Nav / Short Name *</span>
                  <input
                    type="text"
                    value={data.nav}
                    onChange={(e) => setData({ ...data, nav: e.target.value })}
                    placeholder="Web Application Development"
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  />
                </label>
                <label className="space-y-1 text-sm md:col-span-2">
                  <span className="font-medium">SEO Meta Title</span>
                  <input
                    type="text"
                    value={data.seo.metaTitle}
                    onChange={(e) => setData({ ...data, seo: { ...data.seo, metaTitle: e.target.value } })}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  />
                </label>
                <label className="space-y-1 text-sm md:col-span-2">
                  <span className="font-medium">SEO Meta Description</span>
                  <textarea
                    rows={3}
                    value={data.seo.metaDesc}
                    onChange={(e) => setData({ ...data, seo: { ...data.seo, metaDesc: e.target.value } })}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  />
                </label>
              </div>
            )}

            {tab === 1 && (
              <div className="space-y-4">
                <label className="block space-y-1 text-sm">
                  <span className="font-medium">Hero Title *</span>
                  <input
                    type="text"
                    value={data.hero.title}
                    onChange={(e) => setData({ ...data, hero: { ...data.hero, title: e.target.value } })}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  />
                </label>
                <label className="block space-y-1 text-sm">
                  <span className="font-medium">Hero Intro *</span>
                  <textarea
                    rows={3}
                    value={data.hero.intro}
                    onChange={(e) => setData({ ...data, hero: { ...data.hero, intro: e.target.value } })}
                    className="w-full px-3 py-2 border rounded-lg bg-background"
                  />
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block space-y-1 text-sm">
                    <span className="font-medium">CTA Label</span>
                    <input
                      type="text"
                      value={data.hero.ctaLabel}
                      onChange={(e) => setData({ ...data, hero: { ...data.hero, ctaLabel: e.target.value } })}
                      className="w-full px-3 py-2 border rounded-lg bg-background"
                    />
                  </label>
                  <label className="block space-y-1 text-sm">
                    <span className="font-medium">NDA Note</span>
                    <input
                      type="text"
                      value={data.hero.ndaNote || ""}
                      onChange={(e) => setData({ ...data, hero: { ...data.hero, ndaNote: e.target.value } })}
                      className="w-full px-3 py-2 border rounded-lg bg-background"
                    />
                  </label>
                </div>
              </div>
            )}

            {tab >= 2 && tab < TABS.length && (
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  JSON editor for <strong>{TABS[tab]}</strong> (empty arrays/objects hide the section):
                </p>
                <ServiceSectionJsonEditor
                  key={tab}
                  value={
                    tab === 2 ? { metrics: data.metrics, answers: data.answers }
                    : tab === 3 ? { overview: data.overview, workflow: data.workflow }
                    : tab === 4 ? { offerings: data.offerings, edge: data.edge }
                    : tab === 5 ? { pilot: data.pilot }
                    : tab === 6 ? { how: data.how, process: data.process, tech: data.tech, afterLaunch: data.afterLaunch }
                    : tab === 7 ? { industries: data.industries, matrix: data.matrix }
                    : tab === 8 ? { pricing: data.pricing, models: data.models }
                    : { faqs: data.faqs, relatedSlugs: data.relatedSlugs }
                  }
                  onApply={(parsed) => setData((prev) => ({ ...prev, ...parsed }) as typeof EMPTY_SERVICE)}
                  onValidityChange={(valid) => setSectionJsonInvalid(!valid)}
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
