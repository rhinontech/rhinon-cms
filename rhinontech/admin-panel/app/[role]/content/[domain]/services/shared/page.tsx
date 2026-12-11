"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { TbArrowLeft, TbPlus, TbTrash } from "react-icons/tb";
import { apiFetch } from "@/lib/api";
import { ContentImageInput } from "@/components/Admin/Content/ContentImageInput";

interface SlugOption {
  slug: string;
  nav: string;
  category: string;
}

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  photo?: string;
  companyLogo?: string;
  referenceUrl?: string;
  projectUrl?: string;
  videoUrl?: string;
  services: string[];
}

export default function ServiceSharedPage() {
  const pathname = usePathname();
  const params = useParams();
  const roleSlug = pathname.split("/")[1];
  const domain = params.domain as string;
  const backPath = `/${roleSlug}/content/${domain}/services`;

  const [tab, setTab] = useState<"settings" | "testimonials">("settings");
  const [settingsJson, setSettingsJson] = useState("");
  const [saving, setSaving] = useState(false);
  const [settingsError, setSettingsError] = useState("");

  const [slugOptions, setSlugOptions] = useState<SlugOption[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [editingTestimonial, setEditingTestimonial] = useState<string | null>(null);
  const [jsonEditingTestimonial, setJsonEditingTestimonial] = useState<string | null>(null);
  const [testimonialJson, setTestimonialJson] = useState("");
  const [testimonialJsonError, setTestimonialJsonError] = useState("");
  const [savingTestimonialJson, setSavingTestimonialJson] = useState(false);
  const [tPhoto, setTPhoto] = useState("");
  const [tCompanyLogo, setTCompanyLogo] = useState("");

  // New testimonial form
  const [tName, setTName] = useState("");
  const [tRole, setTRole] = useState("");
  const [tQuote, setTQuote] = useState("");
  const [tSlugs, setTSlugs] = useState<string[]>([]);

  const loadAll = async () => {
    const [settingsRes, testRes, svcRes, solRes, indRes] = await Promise.all([
      apiFetch<{ settings: unknown }>("/content/services/shared/settings").catch(() => ({ settings: {} })),
      apiFetch<{ testimonials: TestimonialItem[] }>("/content/services/shared/testimonials").catch(() => ({ testimonials: [] })),
      apiFetch<{ services: SlugOption[] }>("/content/services/admin/list").catch(() => ({ services: [] })),
      apiFetch<{ solutions: SlugOption[] }>("/content/solutions/admin/list").catch(() => ({ solutions: [] })),
      apiFetch<{ industries: SlugOption[] }>("/content/industries/admin/list").catch(() => ({ industries: [] })),
    ]);

    setSettingsJson(JSON.stringify(settingsRes.settings, null, 2));
    setTestimonials(testRes.testimonials || []);
    const allOptions = [
      ...(svcRes.services || []),
      ...(solRes.solutions || []),
      ...(indRes.industries || []).map((i) => ({ ...i, category: "industries" })),
    ];
    const uniqueOptions = new Map<string, SlugOption>();
    allOptions.forEach((option) => {
      if (option.slug && !uniqueOptions.has(option.slug)) uniqueOptions.set(option.slug, option);
    });
    const duplicateWebOptions = new Set(["web-development", "website-design-and-development", "web-and-mobile"]);
    setSlugOptions(Array.from(uniqueOptions.values()).filter((option) =>
      !duplicateWebOptions.has(option.slug.toLowerCase()) &&
      !["web development", "website design and development", "web and mobile"].includes((option.nav || "").trim().toLowerCase())
    ));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const saveSettings = async () => {
    setSaving(true);
    setSettingsError("");
    try {
      const parsed = JSON.parse(settingsJson);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Settings JSON must be an object.");
      }
      await apiFetch("/content/services/shared/settings", {
        method: "PUT",
        body: JSON.stringify(parsed),
      });
      alert("Shared settings saved!");
    } catch (error) {
      setSettingsError(error instanceof Error ? error.message : "Invalid settings JSON.");
    } finally {
      setSaving(false);
    }
  };

  const startJsonTestimonialEdit = (testimonial: TestimonialItem) => {
    const { name, role, quote, photo, companyLogo, referenceUrl, projectUrl, videoUrl, services } = testimonial;
    setJsonEditingTestimonial(testimonial.id);
    setTestimonialJson(JSON.stringify({ name, role, quote, photo, companyLogo, referenceUrl, projectUrl, videoUrl, services }, null, 2));
    setTestimonialJsonError("");
  };

  const saveJsonTestimonial = async (id: string) => {
    setTestimonialJsonError("");
    let parsed: unknown;
    try {
      parsed = JSON.parse(testimonialJson);
    } catch (error) {
      setTestimonialJsonError(error instanceof Error ? error.message : "Invalid JSON.");
      return;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      setTestimonialJsonError("Testimonial JSON must be an object.");
      return;
    }

    const value = parsed as Record<string, unknown>;
    if (typeof value.name !== "string" || !value.name.trim() || typeof value.role !== "string" || typeof value.quote !== "string" || !value.quote.trim()) {
      setTestimonialJsonError("Provide name, role, and quote as strings. Name and quote cannot be empty.");
      return;
    }
    if (!Array.isArray(value.services) || value.services.some((slug) => typeof slug !== "string")) {
      setTestimonialJsonError("Services must be an array of page slugs.");
      return;
    }

    const payload = {
      name: value.name.trim(),
      role: value.role,
      quote: value.quote,
      photo: typeof value.photo === "string" ? value.photo : "",
      companyLogo: typeof value.companyLogo === "string" ? value.companyLogo : "",
      referenceUrl: typeof value.referenceUrl === "string" ? value.referenceUrl : "",
      projectUrl: typeof value.projectUrl === "string" ? value.projectUrl : "",
      videoUrl: typeof value.videoUrl === "string" ? value.videoUrl : "",
      services: value.services,
    };
    setSavingTestimonialJson(true);
    try {
      await apiFetch(`/content/services/shared/testimonials/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setJsonEditingTestimonial(null);
      setTestimonialJson("");
      await loadAll();
    } catch (error) {
      setTestimonialJsonError(error instanceof Error ? error.message : "Unable to save testimonial JSON.");
    } finally {
      setSavingTestimonialJson(false);
    }
  };

  const toggleSlug = (list: string[], setList: (v: string[]) => void, slug: string) => {
    setList(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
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
        photo: tPhoto || undefined,
        companyLogo: tCompanyLogo || undefined,
        services: tSlugs,
      }),
    });
    setTName("");
    setTRole("");
    setTQuote("");
    setTSlugs([]);
    setTPhoto("");
    setTCompanyLogo("");
    loadAll();
  };

  const startTestimonialEdit = (testimonial: TestimonialItem) => {
    setEditingTestimonial(testimonial.id);
    setTName(testimonial.name); setTRole(testimonial.role); setTQuote(testimonial.quote);
    setTPhoto(testimonial.photo || ""); setTSlugs(testimonial.services || []);
    setTCompanyLogo(testimonial.companyLogo || "");
  };

  const saveTestimonialEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial || !tName.trim() || !tQuote.trim()) return;
    await apiFetch(`/content/services/shared/testimonials/${editingTestimonial}`, {
      method: "PUT",
      body: JSON.stringify({ name: tName.trim(), role: tRole.trim(), quote: tQuote.trim(), photo: tPhoto, companyLogo: tCompanyLogo, services: tSlugs }),
    });
    setEditingTestimonial(null);
    setTName(""); setTRole(""); setTQuote(""); setTPhoto(""); setTCompanyLogo(""); setTSlugs([]);
    await loadAll();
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
        <h1 className="text-xl font-bold">Shared Data</h1>
      </div>

      <div className="flex gap-2">
        {(["settings", "testimonials"] as const).map((t) => (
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
          <p className="text-sm text-muted-foreground">Edit the shared Founder &amp; Settings data as JSON.</p>
          <textarea
            rows={18}
            value={settingsJson}
            onChange={(e) => { setSettingsJson(e.target.value); setSettingsError(""); }}
            className="w-full p-4 border rounded-xl font-mono text-xs bg-background"
          />
          {settingsError && <p role="alert" className="text-sm text-red-600">{settingsError}</p>}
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

      {tab === "testimonials" && (
        <div className="space-y-6">
          <form onSubmit={editingTestimonial ? saveTestimonialEdit : addTestimonial} className="p-5 border rounded-xl space-y-4 bg-card">
            <h2 className="font-semibold text-sm">{editingTestimonial ? "Edit Client Testimonial" : "Add Client Testimonial"}</h2>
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
            <ContentImageInput label="Client photo" value={tPhoto} onChange={setTPhoto} />
            <ContentImageInput label="Company logo" value={tCompanyLogo} onChange={setTCompanyLogo} />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-muted-foreground">
                  Show on Services, Solutions &amp; Industries pages (select slugs):
                </span>
                <button
                  type="button"
                  disabled={slugOptions.length === 0}
                  onClick={() => {
                    const allSlugs = slugOptions.map((option) => option.slug);
                    const allSelected = allSlugs.every((slug) => tSlugs.includes(slug));
                    setTSlugs(allSelected ? [] : allSlugs);
                  }}
                  className="shrink-0 rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted disabled:opacity-50"
                >
                  {slugOptions.length > 0 && slugOptions.every((option) => tSlugs.includes(option.slug))
                    ? "Unselect all"
                    : "Select all"}
                </button>
              </div>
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
              {editingTestimonial ? "Save Testimonial" : <><TbPlus className="w-4 h-4" /> Add Testimonial</>}
            </button>
            {editingTestimonial && <button type="button" onClick={() => { setEditingTestimonial(null); setTName(""); setTRole(""); setTQuote(""); setTPhoto(""); setTCompanyLogo(""); setTSlugs([]); }} className="ml-2 px-4 py-2 rounded-lg border text-sm">Cancel</button>}
          </form>
          <div className="space-y-2">
            {testimonials.map((t) => (
              <div key={t.id} className="space-y-3 rounded-xl border p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="break-words text-sm font-semibold">{t.name} <span className="text-xs text-muted-foreground">({t.role})</span></div>
                    <p className="mt-1 line-clamp-2 break-words text-xs text-muted-foreground" title={t.quote}>&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button type="button" onClick={() => startTestimonialEdit(t)} className="rounded-lg border px-3 py-2 text-sm hover:bg-muted">Edit</button>
                    <button
                      type="button"
                      onClick={() => jsonEditingTestimonial === t.id ? setJsonEditingTestimonial(null) : startJsonTestimonialEdit(t)}
                      className="rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                    >
                      {jsonEditingTestimonial === t.id ? "Close JSON" : "Edit JSON"}
                    </button>
                    <button type="button" onClick={() => deleteTestimonial(t.id)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" aria-label={`Delete testimonial by ${t.name}`}>
                      <TbTrash className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {jsonEditingTestimonial === t.id && (
                  <div className="space-y-2 border-t pt-3">
                    <textarea
                      rows={12}
                      value={testimonialJson}
                      onChange={(e) => { setTestimonialJson(e.target.value); setTestimonialJsonError(""); }}
                      spellCheck={false}
                      aria-label={`JSON for testimonial by ${t.name}`}
                      className="w-full rounded-lg border bg-background p-3 font-mono text-xs"
                    />
                    {testimonialJsonError && <p role="alert" className="text-sm text-red-600">{testimonialJsonError}</p>}
                    <div className="flex gap-2">
                      <button type="button" disabled={savingTestimonialJson} onClick={() => saveJsonTestimonial(t.id)} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50">
                        {savingTestimonialJson ? "Saving..." : "Save JSON"}
                      </button>
                      <button type="button" onClick={() => { setJsonEditingTestimonial(null); setTestimonialJsonError(""); }} className="rounded-lg border px-4 py-2 text-sm">Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
