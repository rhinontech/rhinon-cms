"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { TbArrowLeft, TbPlus, TbTrash } from "react-icons/tb";
import { apiFetch } from "@/lib/api";
import { ContentImageInput } from "@/components/Admin/Content/ContentImageInput";
import { EditorBody, EditorCard, Field, Panel, inputClass } from "@/components/Admin/Content/PageEditor/PageEditorUi";
import { SubNavToggle } from "@/components/Admin/Common/CollapsibleSubNav/CollapsibleSubNav";
import { confirmDialog, alertDialog } from "@/components/ui/dialogs";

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
  const [settingsSaved, setSettingsSaved] = useState(false);

  const [slugOptions, setSlugOptions] = useState<SlugOption[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [editingTestimonial, setEditingTestimonial] = useState<string | null>(null);
  const [tPhoto, setTPhoto] = useState("");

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
    let body: string;
    try {
      body = JSON.stringify(JSON.parse(settingsJson));
    } catch {
      setSettingsError("Invalid JSON. Fix it before saving.");
      return;
    }
    setSaving(true);
    setSettingsError("");
    try {
      await apiFetch("/content/services/shared/settings", { method: "PUT", body });
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 2500);
    } catch (e) {
      setSettingsError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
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
        services: tSlugs,
      }),
    });
    setTName("");
    setTRole("");
    setTQuote("");
    setTSlugs([]);
    setTPhoto("");
    loadAll();
  };

  const startTestimonialEdit = (testimonial: TestimonialItem) => {
    setEditingTestimonial(testimonial.id);
    setTName(testimonial.name); setTRole(testimonial.role); setTQuote(testimonial.quote);
    setTPhoto(testimonial.photo || ""); setTSlugs(testimonial.services || []);
  };

  const saveTestimonialEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial || !tName.trim() || !tQuote.trim()) return;
    await apiFetch(`/content/services/shared/testimonials/${editingTestimonial}`, {
      method: "PUT",
      body: JSON.stringify({ name: tName.trim(), role: tRole.trim(), quote: tQuote.trim(), photo: tPhoto, services: tSlugs }),
    });
    setEditingTestimonial(null);
    setTName(""); setTRole(""); setTQuote(""); setTPhoto(""); setTSlugs([]);
    await loadAll();
  };

  const deleteTestimonial = async (t: TestimonialItem) => {
    if (!(await confirmDialog(`Delete the testimonial from ${t.name}? It is removed from every page that shows it.`))) return;
    try {
      await apiFetch(`/content/services/shared/testimonials/${t.id}`, { method: "DELETE" });
      loadAll();
    } catch {
      alertDialog("Delete failed");
    }
  };

  const resetForm = () => {
    setEditingTestimonial(null);
    setTName(""); setTRole(""); setTQuote(""); setTPhoto(""); setTSlugs([]);
  };

  const allSelected = slugOptions.length > 0 && slugOptions.every((o) => tSlugs.includes(o.slug));

  return (
    <Panel>
      <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b px-4">
        <div className="flex min-w-0 items-center gap-2">
          <Link href={backPath} className="rounded-lg p-2 text-foreground/70 hover:bg-muted" title="Back to services">
            <TbArrowLeft size={18} />
          </Link>
          <SubNavToggle />
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold tracking-tight text-foreground">Shared data</h1>
            <p className="truncate text-xs text-muted-foreground">Founder, contact details and testimonials used across Services, Solutions and Industries pages.</p>
          </div>
        </div>
        {tab === "settings" && (
          <button
            onClick={saveSettings}
            disabled={saving}
            className="shrink-0 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {saving ? "Saving…" : settingsSaved ? "Saved" : "Save settings"}
          </button>
        )}
      </div>

      {settingsError && tab === "settings" && (
        <div className="border-b border-red-100 bg-red-50 px-4 py-2 text-xs font-medium text-red-600 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300">
          {settingsError}
        </div>
      )}

      <EditorBody
        sections={["Founder & contact", `Testimonials (${testimonials.length})`]}
        active={tab === "settings" ? 0 : 1}
        onSelect={(i) => setTab(i === 0 ? "settings" : "testimonials")}
      >
            {tab === "settings" && (
              <EditorCard
                title="Founder & contact"
                description="Founder card, trust badges, default process steps, offices and the contact email / phone / WhatsApp shown on every page. Edited as JSON."
              >
                <textarea
                  rows={22}
                  value={settingsJson}
                  onChange={(e) => { setSettingsJson(e.target.value); setSettingsError(""); }}
                  className={`${inputClass} font-mono text-xs`}
                />
              </EditorCard>
            )}

            {tab === "testimonials" && (
              <>
                <EditorCard title={editingTestimonial ? "Edit testimonial" : "Add testimonial"} description="Only add quotes the client has approved for publication.">
                  <form onSubmit={editingTestimonial ? saveTestimonialEdit : addTestimonial} className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <Field label="Client name *">
                        <input required value={tName} onChange={(e) => setTName(e.target.value)} placeholder="Full name" className={inputClass} />
                      </Field>
                      <Field label="Role / company">
                        <input value={tRole} onChange={(e) => setTRole(e.target.value)} placeholder="Co-founder, Company" className={inputClass} />
                      </Field>
                    </div>
                    <Field label="Quote *">
                      <textarea required rows={3} value={tQuote} onChange={(e) => setTQuote(e.target.value)} placeholder="What the client said, word for word" className={inputClass} />
                    </Field>
                    <ContentImageInput label="Client photo" value={tPhoto} onChange={setTPhoto} />

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-foreground/85">Show on these pages</span>
                        <button
                          type="button"
                          disabled={slugOptions.length === 0}
                          onClick={() => setTSlugs(allSelected ? [] : slugOptions.map((o) => o.slug))}
                          className="shrink-0 rounded-lg border border-border px-2.5 py-1 text-xs font-medium hover:bg-muted disabled:opacity-50"
                        >
                          {allSelected ? "Unselect all" : "Select all"}
                        </button>
                      </div>
                      <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto rounded-lg border border-border p-2">
                        {slugOptions.length === 0 ? (
                          <span className="px-1 py-0.5 text-xs text-muted-foreground">No pages yet. Create a service, solution or industry page first.</span>
                        ) : (
                          slugOptions.map((opt) => {
                            const active = tSlugs.includes(opt.slug);
                            return (
                              <button
                                key={`${opt.category}-${opt.slug}`}
                                type="button"
                                onClick={() => toggleSlug(tSlugs, setTSlugs, opt.slug)}
                                className={`rounded-full border px-2.5 py-1 text-xs ${
                                  active ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"
                                }`}
                              >
                                {opt.nav || opt.slug} <span className="opacity-60">· {opt.category}</span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90">
                        {editingTestimonial ? "Save testimonial" : <><TbPlus size={14} /> Add testimonial</>}
                      </button>
                      {editingTestimonial && (
                        <button type="button" onClick={resetForm} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>
                </EditorCard>

                <div className="grid grid-cols-1 gap-2">
                  {testimonials.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">No testimonials yet.</div>
                  ) : (
                    testimonials.map((t) => (
                      <div key={t.id} className="group flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-4">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-foreground">
                            {t.name} {t.role && <span className="font-normal text-muted-foreground">· {t.role}</span>}
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">“{t.quote}”</p>
                          <p className="mt-1.5 text-2xs font-semibold uppercase tracking-widest text-muted-foreground">
                            On {t.services?.length || 0} page{(t.services?.length || 0) === 1 ? "" : "s"}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          <button type="button" onClick={() => startTestimonialEdit(t)} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                            Edit
                          </button>
                          <button type="button" onClick={() => deleteTestimonial(t)} className="rounded p-1.5 text-muted-foreground/70 hover:text-red-600 dark:hover:text-red-300" title="Delete">
                            <TbTrash size={17} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </>
            )}
      </EditorBody>
    </Panel>
  );
}
