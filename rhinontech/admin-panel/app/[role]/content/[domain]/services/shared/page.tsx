"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { TbArrowLeft, TbPlus, TbTrash } from "react-icons/tb";
import { apiFetch } from "@/lib/api";

interface SlugOption {
  slug: string;
  nav: string;
  category: string;
}

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  url?: string;
  services: string[];
}

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  services: string[];
}

export default function ServiceSharedPage() {
  const pathname = usePathname();
  const params = useParams();
  const roleSlug = pathname.split("/")[1];
  const domain = params.domain as string;
  const backPath = `/${roleSlug}/content/${domain}/services`;

  const [tab, setTab] = useState<"settings" | "projects" | "testimonials">("settings");
  const [settingsJson, setSettingsJson] = useState("");
  const [saving, setSaving] = useState(false);

  const [slugOptions, setSlugOptions] = useState<SlugOption[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);

  // New project form
  const [pTitle, setPTitle] = useState("");
  const [pCat, setPCat] = useState("Web Application");
  const [pUrl, setPUrl] = useState("");
  const [pSlugs, setPSlugs] = useState<string[]>([]);

  // New testimonial form
  const [tName, setTName] = useState("");
  const [tRole, setTRole] = useState("");
  const [tQuote, setTQuote] = useState("");
  const [tSlugs, setTSlugs] = useState<string[]>([]);

  const loadAll = async () => {
    const [settingsRes, projRes, testRes, svcRes, solRes, indRes] = await Promise.all([
      apiFetch<{ settings: unknown }>("/content/services/shared/settings").catch(() => ({ settings: {} })),
      apiFetch<{ projects: ProjectItem[] }>("/content/services/shared/projects").catch(() => ({ projects: [] })),
      apiFetch<{ testimonials: TestimonialItem[] }>("/content/services/shared/testimonials").catch(() => ({ testimonials: [] })),
      apiFetch<{ services: SlugOption[] }>("/content/services/admin/list").catch(() => ({ services: [] })),
      apiFetch<{ solutions: SlugOption[] }>("/content/solutions/admin/list").catch(() => ({ solutions: [] })),
      apiFetch<{ industries: SlugOption[] }>("/content/industries/admin/list").catch(() => ({ industries: [] })),
    ]);

    setSettingsJson(JSON.stringify(settingsRes.settings, null, 2));
    setProjects(projRes.projects || []);
    setTestimonials(testRes.testimonials || []);
    setSlugOptions([
      ...(svcRes.services || []),
      ...(solRes.solutions || []),
      ...(indRes.industries || []).map((i) => ({ ...i, category: "industries" })),
    ]);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    try {
      await apiFetch("/content/services/shared/settings", {
        method: "PUT",
        body: settingsJson,
      });
      alert("Shared settings saved!");
    } finally {
      setSaving(false);
    }
  };

  const toggleSlug = (list: string[], setList: (v: string[]) => void, slug: string) => {
    setList(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
  };

  const addProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim()) return;
    await apiFetch("/content/services/shared/projects", {
      method: "POST",
      body: JSON.stringify({
        title: pTitle.trim(),
        category: pCat.trim(),
        url: pUrl.trim() || undefined,
        live: true,
        stats: [],
        tags: [],
        services: pSlugs,
      }),
    });
    setPTitle("");
    setPUrl("");
    setPSlugs([]);
    loadAll();
  };

  const deleteProject = async (id: string) => {
    await apiFetch(`/content/services/shared/projects/${id}`, { method: "DELETE" });
    loadAll();
  };

  const addTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tName.trim() || !tQuote.trim()) return;
    await apiFetch("/content/services/shared/testimonials", {
      method: "POST",
      body: JSON.stringify({
        name: tName.trim(),
        role: tRole.trim(),
        quote: tQuote.trim(),
        services: tSlugs,
      }),
    });
    setTName("");
    setTRole("");
    setTQuote("");
    setTSlugs([]);
    loadAll();
  };

  const deleteTestimonial = async (id: string) => {
    await apiFetch(`/content/services/shared/testimonials/${id}`, { method: "DELETE" });
    loadAll();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <Link href={backPath} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <TbArrowLeft className="w-4 h-4" /> Back to Services
        </Link>
        <h1 className="text-xl font-bold">Shared Service &amp; Solution Data</h1>
      </div>

      <div className="flex gap-2">
        {(["settings", "projects", "testimonials"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize ${
              tab === t ? "bg-primary text-primary-foreground" : "border hover:bg-muted"
            }`}
          >
            {t === "settings" ? "Founder & Settings" : t}
          </button>
        ))}
      </div>

      {tab === "settings" && (
        <div className="space-y-4">
          <textarea
            rows={18}
            value={settingsJson}
            onChange={(e) => setSettingsJson(e.target.value)}
            className="w-full p-4 border rounded-xl font-mono text-xs bg-background"
          />
          <button
            type="button"
            disabled={saving}
            onClick={saveSettings}
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
          >
            {saving ? "Saving..." : "Save Shared Settings"}
          </button>
        </div>
      )}

      {tab === "projects" && (
        <div className="space-y-6">
          <form onSubmit={addProject} className="p-5 border rounded-xl space-y-4 bg-card">
            <h2 className="font-semibold text-sm">Add Delivered Project</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                required
                value={pTitle}
                onChange={(e) => setPTitle(e.target.value)}
                placeholder="Project Title (e.g. SR Fitout)"
                className="px-3 py-2 border rounded-lg text-sm bg-background"
              />
              <input
                value={pCat}
                onChange={(e) => setPCat(e.target.value)}
                placeholder="Category (e.g. Web Application)"
                className="px-3 py-2 border rounded-lg text-sm bg-background"
              />
              <input
                value={pUrl}
                onChange={(e) => setPUrl(e.target.value)}
                placeholder="URL (e.g. /case-studies/srfitout)"
                className="px-3 py-2 border rounded-lg text-sm bg-background"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-muted-foreground">
                Show on Services &amp; Solutions pages (select slugs):
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-2 border rounded-lg">
                {slugOptions.map((opt) => {
                  const active = pSlugs.includes(opt.slug);
                  return (
                    <button
                      key={`${opt.category}-${opt.slug}`}
                      type="button"
                      onClick={() => toggleSlug(pSlugs, setPSlugs, opt.slug)}
                      className={`px-2.5 py-1 rounded-full text-xs border ${
                        active ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                      }`}
                    >
                      {opt.nav || opt.slug} ({opt.category})
                    </button>
                  );
                })}
              </div>
            </div>

            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
              <TbPlus className="w-4 h-4" /> Add Project
            </button>
          </form>

          <div className="space-y-2">
            {projects.map((p) => (
              <div key={p.id} className="p-4 border rounded-xl flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-sm">{p.title} <span className="text-xs text-muted-foreground">({p.category})</span></div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Pages: {(p.services || []).join(", ") || "None"}
                  </div>
                </div>
                <button type="button" onClick={() => deleteProject(p.id)} className="text-red-600 p-2 hover:bg-red-50 rounded-lg">
                  <TbTrash className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "testimonials" && (
        <div className="space-y-6">
          <form onSubmit={addTestimonial} className="p-5 border rounded-xl space-y-4 bg-card">
            <h2 className="font-semibold text-sm">Add Client Testimonial</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                required
                value={tName}
                onChange={(e) => setTName(e.target.value)}
                placeholder="Client Name (e.g. Rohan Mehta)"
                className="px-3 py-2 border rounded-lg text-sm bg-background"
              />
              <input
                value={tRole}
                onChange={(e) => setTRole(e.target.value)}
                placeholder="Role / Company"
                className="px-3 py-2 border rounded-lg text-sm bg-background"
              />
            </div>
            <textarea
              required
              rows={3}
              value={tQuote}
              onChange={(e) => setTQuote(e.target.value)}
              placeholder="Client quote..."
              className="w-full px-3 py-2 border rounded-lg text-sm bg-background"
            />

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-muted-foreground">
                Show on Services &amp; Solutions pages (select slugs):
              </span>
              <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-2 border rounded-lg">
                {slugOptions.map((opt) => {
                  const active = tSlugs.includes(opt.slug);
                  return (
                    <button
                      key={`${opt.category}-${opt.slug}`}
                      type="button"
                      onClick={() => toggleSlug(tSlugs, setTSlugs, opt.slug)}
                      className={`px-2.5 py-1 rounded-full text-xs border ${
                        active ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                      }`}
                    >
                      {opt.nav || opt.slug} ({opt.category})
                    </button>
                  );
                })}
              </div>
            </div>

            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
              <TbPlus className="w-4 h-4" /> Add Testimonial
            </button>
          </form>

          <div className="space-y-2">
            {testimonials.map((t) => (
              <div key={t.id} className="p-4 border rounded-xl flex items-center justify-between gap-4">
                <div>
                  <div className="font-semibold text-sm">{t.name} <span className="text-xs text-muted-foreground">({t.role})</span></div>
                  <p className="text-xs text-muted-foreground mt-1">“{t.quote}”</p>
                  <div className="text-xs text-muted-foreground mt-1">
                    Pages: {(t.services || []).join(", ") || "None"}
                  </div>
                </div>
                <button type="button" onClick={() => deleteTestimonial(t.id)} className="text-red-600 p-2 hover:bg-red-50 rounded-lg">
                  <TbTrash className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
