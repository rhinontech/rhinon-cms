"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { TbArrowLeft, TbCheck, TbEdit, TbPlus, TbTrash } from "react-icons/tb";
import { apiFetch } from "@/lib/api";
import { ContentImageInput } from "@/components/Admin/Content/ContentImageInput";

interface ServiceOption {
  slug: string;
  nav: string;
  category: string;
}

interface ProjectItem {
  id?: string;
  title: string;
  category: string;
  description?: string;
  image?: string;
  url?: string;
  live: boolean;
  stats: { value: string; label: string }[];
  tags: string[];
  services: string[];
}

interface TestimonialItem {
  id?: string;
  name: string;
  role: string;
  photo?: string;
  quote: string;
  projectUrl?: string;
  services: string[];
}

const EMPTY_PROJECT: ProjectItem = {
  title: "",
  category: "",
  description: "",
  image: "",
  url: "",
  live: true,
  stats: [],
  tags: [],
  services: [],
};

const EMPTY_TESTIMONIAL: TestimonialItem = {
  name: "",
  role: "",
  photo: "",
  quote: "",
  projectUrl: "",
  services: [],
};

export default function ServiceSharedPage() {
  const pathname = usePathname();
  const params = useParams();
  const roleSlug = pathname.split("/")[1];
  const domain = params.domain as string;
  const backPath = `/${roleSlug}/content/${domain}/services`;

  const [tab, setTab] = useState<"settings" | "projects" | "testimonials">("settings");
  const [founder, setFounder] = useState({ name: "Prabhat Patra", role: "Founder @ Rhinon Labs", photo: "/images/photos/founder.jfif", linkedin: "", bio: "" });
  const [contact, setContact] = useState({ email: "hello@rhinonlabs.com", phone: "+91 82492 91789", whatsapp: "918249291789" });
  const [offices, setOffices] = useState<{ city: string; address: string; phone: string; email: string }[]>([]);
  const [extraJson, setExtraJson] = useState("");
  const [saving, setSaving] = useState(false);

  const [serviceOptions, setServiceOptions] = useState<ServiceOption[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [projForm, setProjForm] = useState<ProjectItem>(EMPTY_PROJECT);

  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [testForm, setTestForm] = useState<TestimonialItem>(EMPTY_TESTIMONIAL);

  const loadAll = () => {
    apiFetch<{ settings: { founder?: typeof founder; contact?: typeof contact; offices?: typeof offices; trustBadges?: string[]; defaultHow?: unknown[]; defaultAfterLaunch?: unknown } }>("/content/services/shared/settings").then((res) => {
      const s = res.settings || {};
      if (s.founder) setFounder((prev) => ({ ...prev, ...s.founder }));
      if (s.contact) setContact((prev) => ({ ...prev, ...s.contact }));
      if (Array.isArray(s.offices)) setOffices(s.offices);
      setExtraJson(
        JSON.stringify(
          {
            trustBadges: s.trustBadges || [],
            defaultHow: s.defaultHow || [],
            defaultAfterLaunch: s.defaultAfterLaunch || { watch: [], ship: [] },
          },
          null,
          2
        )
      );
    });
    apiFetch<{ services: ServiceOption[] }>("/content/services/admin/list").then((res) => {
      setServiceOptions(res.services || []);
    });
    apiFetch<{ projects: ProjectItem[] }>("/content/services/shared/projects").then((res) => {
      setProjects(res.projects || []);
    });
    apiFetch<{ testimonials: TestimonialItem[] }>("/content/services/shared/testimonials").then((res) => {
      setTestimonials(res.testimonials || []);
    });
  };

  useEffect(() => {
    loadAll();
  }, []);

  const toggleServiceSlug = (list: string[], slug: string) =>
    list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      let extra = {};
      try {
        extra = JSON.parse(extraJson);
      } catch {
        alert("Invalid JSON in Advanced Settings");
        setSaving(false);
        return;
      }
      await apiFetch("/content/services/shared/settings", {
        method: "PUT",
        body: JSON.stringify({ founder, contact, offices, ...extra }),
      });
      alert("Shared settings saved!");
    } finally {
      setSaving(false);
    }
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (projForm.id) {
        await apiFetch(`/content/services/shared/projects/${projForm.id}`, {
          method: "PUT",
          body: JSON.stringify(projForm),
        });
      } else {
        await apiFetch("/content/services/shared/projects", {
          method: "POST",
          body: JSON.stringify(projForm),
        });
      }
      setProjForm(EMPTY_PROJECT);
      loadAll();
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id?: string) => {
    if (!id || !confirm("Delete this project?")) return;
    await apiFetch(`/content/services/shared/projects/${id}`, { method: "DELETE" });
    loadAll();
  };

  const saveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (testForm.id) {
        await apiFetch(`/content/services/shared/testimonials/${testForm.id}`, {
          method: "PUT",
          body: JSON.stringify(testForm),
        });
      } else {
        await apiFetch("/content/services/shared/testimonials", {
          method: "POST",
          body: JSON.stringify(testForm),
        });
      }
      setTestForm(EMPTY_TESTIMONIAL);
      loadAll();
    } finally {
      setSaving(false);
    }
  };

  const deleteTestimonial = async (id?: string) => {
    if (!id || !confirm("Delete this testimonial?")) return;
    await apiFetch(`/content/services/shared/testimonials/${id}`, { method: "DELETE" });
    loadAll();
  };

  const ServicePicker = ({
    selected,
    onChange,
  }: {
    selected: string[];
    onChange: (next: string[]) => void;
  }) => (
    <div className="space-y-2 md:col-span-2">
      <span className="font-medium text-sm block">Show on Pages (click to select) *</span>
      {serviceOptions.length === 0 ? (
        <p className="text-xs text-muted-foreground">No service pages found yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-3 border rounded-lg bg-background">
          {serviceOptions.map((svc) => {
            const active = selected.includes(svc.slug);
            return (
              <button
                key={`${svc.category}:${svc.slug}`}
                type="button"
                onClick={() => onChange(toggleServiceSlug(selected, svc.slug))}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-muted/40 hover:bg-muted"
                }`}
              >
                {active && <TbCheck className="w-3.5 h-3.5" />}
                <span>{svc.nav || svc.slug}</span>
                <span className="opacity-60 text-[10px]">({svc.category})</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b pb-4">
        <Link href={backPath} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <TbArrowLeft className="w-4 h-4" /> Back to Services
        </Link>
        <h1 className="text-xl font-bold">Shared Service Data</h1>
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
        <form onSubmit={saveSettings} className="border rounded-xl p-6 space-y-6 bg-card">
          <div className="space-y-4">
            <h2 className="font-semibold text-base">Founder Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <label className="space-y-1">
                <span className="font-medium">Founder Name *</span>
                <input
                  required
                  value={founder.name}
                  onChange={(e) => setFounder({ ...founder, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium">Role / Title *</span>
                <input
                  required
                  value={founder.role}
                  onChange={(e) => setFounder({ ...founder, role: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium">LinkedIn URL</span>
                <input
                  value={founder.linkedin || ""}
                  onChange={(e) => setFounder({ ...founder, linkedin: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <div className="space-y-1">
                <span className="font-medium">Founder Photo</span>
                <ContentImageInput
                  value={founder.photo || ""}
                  onChange={(url) => setFounder({ ...founder, photo: url })}
                />
              </div>
              <label className="space-y-1 md:col-span-2">
                <span className="font-medium">Short Bio</span>
                <textarea
                  rows={2}
                  value={founder.bio || ""}
                  onChange={(e) => setFounder({ ...founder, bio: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <h2 className="font-semibold text-base">Contact &amp; WhatsApp</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <label className="space-y-1">
                <span className="font-medium">Email *</span>
                <input
                  required
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium">Phone *</span>
                <input
                  required
                  value={contact.phone}
                  onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium">WhatsApp Number *</span>
                <input
                  required
                  value={contact.whatsapp}
                  onChange={(e) => setContact({ ...contact, whatsapp: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-base">Offices</h2>
              <button
                type="button"
                onClick={() => setOffices([...offices, { city: "", address: "", phone: "", email: "" }])}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium hover:bg-muted"
              >
                <TbPlus className="w-3.5 h-3.5" /> Add Office
              </button>
            </div>
            <div className="space-y-3">
              {offices.map((off, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-5 gap-3 p-3 border rounded-lg bg-background text-sm items-end">
                  <label className="space-y-1">
                    <span className="text-xs font-medium">City</span>
                    <input
                      value={off.city}
                      onChange={(e) => {
                        const next = [...offices];
                        next[idx] = { ...off, city: e.target.value };
                        setOffices(next);
                      }}
                      className="w-full px-2.5 py-1.5 border rounded bg-card text-xs"
                    />
                  </label>
                  <label className="space-y-1 md:col-span-2">
                    <span className="text-xs font-medium">Address</span>
                    <input
                      value={off.address}
                      onChange={(e) => {
                        const next = [...offices];
                        next[idx] = { ...off, address: e.target.value };
                        setOffices(next);
                      }}
                      className="w-full px-2.5 py-1.5 border rounded bg-card text-xs"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-xs font-medium">Phone</span>
                    <input
                      value={off.phone}
                      onChange={(e) => {
                        const next = [...offices];
                        next[idx] = { ...off, phone: e.target.value };
                        setOffices(next);
                      }}
                      className="w-full px-2.5 py-1.5 border rounded bg-card text-xs"
                    />
                  </label>
                  <div className="flex gap-2 items-center">
                    <label className="space-y-1 flex-1">
                      <span className="text-xs font-medium">Email</span>
                      <input
                        value={off.email}
                        onChange={(e) => {
                          const next = [...offices];
                          next[idx] = { ...off, email: e.target.value };
                          setOffices(next);
                        }}
                        className="w-full px-2.5 py-1.5 border rounded bg-card text-xs"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => setOffices(offices.filter((_, i) => i !== idx))}
                      className="p-2 border border-red-200 text-red-600 rounded hover:bg-red-50"
                    >
                      <TbTrash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t">
            <h2 className="font-semibold text-base">Trust Badges, Default Process &amp; After Launch (JSON)</h2>
            <textarea
              rows={10}
              value={extraJson}
              onChange={(e) => setExtraJson(e.target.value)}
              className="w-full p-4 border rounded-xl font-mono text-xs bg-background"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
          >
            {saving ? "Saving..." : "Save Shared Settings"}
          </button>
        </form>
      )}

      {tab === "projects" && (
        <div className="space-y-6">
          <form onSubmit={saveProject} className="border rounded-xl p-5 space-y-4 bg-card">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-base">{projForm.id ? "Edit Project" : "Add Project"}</h2>
              {projForm.id && (
                <button
                  type="button"
                  onClick={() => setProjForm(EMPTY_PROJECT)}
                  className="text-xs text-muted-foreground underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <label className="space-y-1">
                <span className="font-medium">Project Name *</span>
                <input
                  required
                  value={projForm.title}
                  onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                  placeholder="FurrCircle"
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium">Category *</span>
                <input
                  required
                  value={projForm.category}
                  onChange={(e) => setProjForm({ ...projForm, category: e.target.value })}
                  placeholder="MVP & Mobile App"
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <div className="space-y-1">
                <span className="font-medium">Project Image (Optional)</span>
                <ContentImageInput
                  value={projForm.image || ""}
                  onChange={(url) => setProjForm({ ...projForm, image: url })}
                />
              </div>
              <label className="space-y-1 md:col-span-3">
                <span className="font-medium">Short Description (Optional)</span>
                <textarea
                  rows={2}
                  value={projForm.description || ""}
                  onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
                  placeholder="Care management software for US payers, providers, and pharmacies."
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
            </div>

            <ServicePicker
              selected={projForm.services || []}
              onChange={(next) => setProjForm({ ...projForm, services: next })}
            />

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
            >
              <TbPlus className="w-4 h-4" /> {projForm.id ? "Update Project" : "Save Project"}
            </button>
          </form>

          <div className="space-y-2">
            {projects.map((p) => (
              <div key={p.id} className="border rounded-xl p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium text-sm">
                    {p.title} <span className="text-xs text-muted-foreground">({p.category})</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Pages: {p.services?.length ? p.services.join(", ") : "None selected"}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setProjForm(p)}
                    className="p-2 border rounded hover:bg-muted"
                  >
                    <TbEdit className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProject(p.id)}
                    className="p-2 border border-red-200 text-red-600 rounded hover:bg-red-50"
                  >
                    <TbTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "testimonials" && (
        <div className="space-y-6">
          <form onSubmit={saveTestimonial} className="border rounded-xl p-5 space-y-4 bg-card">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-base">{testForm.id ? "Edit Testimonial" : "Add Testimonial"}</h2>
              {testForm.id && (
                <button
                  type="button"
                  onClick={() => setTestForm(EMPTY_TESTIMONIAL)}
                  className="text-xs text-muted-foreground underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <label className="space-y-1">
                <span className="font-medium">Client Name *</span>
                <input
                  required
                  value={testForm.name}
                  onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
                  placeholder="Rohan Mehta"
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <label className="space-y-1">
                <span className="font-medium">Role / Company *</span>
                <input
                  required
                  value={testForm.role}
                  onChange={(e) => setTestForm({ ...testForm, role: e.target.value })}
                  placeholder="Co-Founder, SR Fitout"
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
              <div className="space-y-1 md:col-span-2">
                <span className="font-medium">Client Photo (Optional)</span>
                <ContentImageInput
                  value={testForm.photo || ""}
                  onChange={(url) => setTestForm({ ...testForm, photo: url })}
                />
              </div>
              <label className="space-y-1 md:col-span-2">
                <span className="font-medium">Client Quote *</span>
                <textarea
                  required
                  rows={2}
                  value={testForm.quote}
                  onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
                  placeholder="Rhinon Labs delivered our entire client intake portal in 5 weeks."
                  className="w-full px-3 py-2 border rounded-lg bg-background"
                />
              </label>
            </div>

            <ServicePicker
              selected={testForm.services || []}
              onChange={(next) => setTestForm({ ...testForm, services: next })}
            />

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
            >
              <TbPlus className="w-4 h-4" /> {testForm.id ? "Update Testimonial" : "Save Testimonial"}
            </button>
          </form>

          <div className="space-y-2">
            {testimonials.map((t) => (
              <div key={t.id} className="border rounded-xl p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium text-sm">
                    {t.name} <span className="text-xs text-muted-foreground">({t.role})</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 line-clamp-1">“{t.quote}”</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    Pages: {t.services?.length ? t.services.join(", ") : "None selected"}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTestForm(t)}
                    className="p-2 border rounded hover:bg-muted"
                  >
                    <TbEdit className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTestimonial(t.id)}
                    className="p-2 border border-red-200 text-red-600 rounded hover:bg-red-50"
                  >
                    <TbTrash className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
