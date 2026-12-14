"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

// One editor for Service / Solution / Industry pages. Each resource supplies
// its section list and empty structures; this file owns load, validation, save
// and layout so the three screens stay identical.

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import {
  EditorCard,
  EditorShell,
  Field,
  JsonField,
  inputClass,
  useContentPaths,
  type PageResource,
  type PageStatus,
} from "./PageEditorUi";

type Rec = Record<string, any>;

export interface StructuredPageConfig {
  resource: PageResource;
  /** Singular label: "Service" */
  label: string;
  /** Key the admin GET returns the row under: "service" */
  apiKey: string;
  /** Fixed category sent on save (services), or a choice for new pages (solutions). */
  categories?: { value: string; label: string }[];
  /**
   * "sections": blocks live in row.sections (solutions, industries).
   * "root": blocks are top-level columns (services); cleared blocks are sent
   * as [] / null so the column is actually emptied.
   */
  storage: "sections" | "root";
  /**
   * Website mega-menu columns this page can sit under. Must match the column
   * titles in rhinonlabs-v2/data/navData.ts (compared case-insensitively).
   */
  menuGroups: string[];
  heroText: { key: string; label: string; rows: number; required?: boolean }[];
  heroJson: string[];
  skeleton: Rec;
  groups: [string, string[]][];
  slugPlaceholder: string;
  navPlaceholder: string;
}

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");

/** Drop empty strings / arrays / objects so blank skeleton rows never reach the site. */
function prune(v: any): any {
  if (typeof v === "string") return v.trim() === "" ? undefined : v;
  if (Array.isArray(v)) {
    const a = v.map(prune).filter((x) => x !== undefined);
    return a.length ? a : undefined;
  }
  if (v && typeof v === "object") {
    const o: Rec = {};
    for (const [k, x] of Object.entries(v)) {
      const p = prune(x);
      if (p !== undefined) o[k] = p;
    }
    return Object.keys(o).length ? o : undefined;
  }
  return v === false || v === null ? undefined : v;
}

const counter = (value: string, limit: number) => (
  <span className={value.length > limit ? "text-amber-600 dark:text-amber-300" : undefined}>
    {value.length}/{limit}
  </span>
);

export function StructuredPageEditor({ id, config }: { id?: string; config: StructuredPageConfig }) {
  const router = useRouter();
  const { listPath } = useContentPaths(config.resource);
  const sectionKeys = useMemo(() => config.groups.flatMap(([, keys]) => keys), [config.groups]);
  const tabs = useMemo(() => ["Basics & SEO", "Hero", ...config.groups.map(([name]) => name)], [config.groups]);

  const empty: Rec = useMemo(
    () => ({
      slug: "",
      nav: "",
      menuGroup: "",
      showInMenu: false,
      status: "draft",
      category: config.categories?.[0]?.value,
      seo: { metaTitle: "", metaDesc: "", ogImage: "" },
      hero: Object.fromEntries(config.heroText.map((f) => [f.key, ""])),
      blocks: {},
    }),
    [config]
  );

  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState<PageStatus | null>(null);
  const [error, setError] = useState("");
  const [data, setData] = useState<Rec>(empty);

  useEffect(() => {
    if (!id) return;
    apiFetch<Rec>(`/content/${config.resource}/admin/${id}`)
      .then((res) => {
        const r = res[config.apiKey];
        if (!r) return;
        const blocks =
          config.storage === "sections"
            ? { ...(r.sections || {}) }
            : Object.fromEntries(sectionKeys.filter((k) => r[k] !== undefined && r[k] !== null).map((k) => [k, r[k]]));
        setData({
          ...empty,
          slug: r.slug || "",
          nav: r.nav || "",
          menuGroup: r.menuGroup || "",
          showInMenu: Boolean(r.showInMenu),
          status: r.status || "draft",
          category: r.category ?? empty.category,
          seo: { ...empty.seo, ...r.seo },
          hero: { ...empty.hero, ...r.hero },
          blocks,
        });
      })
      .catch(() => setError("Could not load this page."))
      .finally(() => setLoading(false));
  }, [id, config, empty, sectionKeys]);

  const setSeo = (p: Rec) => setData((d) => ({ ...d, seo: { ...d.seo, ...p } }));
  const setHero = (p: Rec) => setData((d) => ({ ...d, hero: { ...d.hero, ...p } }));
  const setBlock = (k: string, v: any) =>
    setData((d) => {
      const blocks = { ...d.blocks };
      if (v === undefined) delete blocks[k];
      else blocks[k] = v;
      return { ...d, blocks };
    });

  const save = async (status: PageStatus) => {
    const slug = slugify(data.slug);
    const problems: string[] = [];
    if (!slug) problems.push("Slug is required");
    if (!data.nav.trim()) problems.push("Short name is required");
    if (status === "published") {
      for (const f of config.heroText.filter((x) => x.required)) {
        if (!String(data.hero[f.key] || "").trim()) problems.push(`${f.label} is required to publish`);
      }
    }
    if (problems.length) {
      setError(problems.join(" · "));
      return;
    }

    setSaving(status);
    setError("");
    const base: Rec = {
      slug,
      status,
      nav: data.nav.trim(),
      menuGroup: data.menuGroup || null,
      showInMenu: Boolean(data.showInMenu),
      seo: prune(data.seo) ?? {},
      hero: prune(data.hero) ?? {},
      ...(config.categories ? { category: data.category } : {}),
    };
    const payload =
      config.storage === "sections"
        ? { ...base, sections: prune(data.blocks) ?? {} }
        : {
            ...base,
            ...Object.fromEntries(
              sectionKeys.map((k) => [k, prune(data.blocks[k]) ?? (Array.isArray(config.skeleton[k]) ? [] : null)])
            ),
          };

    try {
      await apiFetch(id ? `/content/${config.resource}/${id}` : `/content/${config.resource}`, {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });
      router.push(listPath);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(null);
    }
  };

  const chooseCategory = config.categories && config.categories.length > 1;

  return (
    <EditorShell
      resource={config.resource}
      label={config.label}
      isNew={!id}
      status={data.status}
      slug={slugify(data.slug)}
      loading={loading}
      saving={saving}
      error={error}
      sections={tabs}
      activeSection={tab}
      onSection={setTab}
      onSave={save}
    >
      {tab === 0 && (
        <>
          <EditorCard title="Page" description="The short name and menu group decide where the page appears in the website menu.">
            <div className="grid gap-4 md:grid-cols-2">
              {chooseCategory && (
                <Field label="Category" hint={id ? "Category cannot change after creation." : undefined}>
                  <select
                    value={data.category}
                    disabled={!!id}
                    onChange={(e) => setData({ ...data, category: e.target.value })}
                    className={inputClass}
                  >
                    {config.categories!.map((c) => (
                      <option key={c.value} value={c.value}>{c.label}</option>
                    ))}
                  </select>
                </Field>
              )}
              <Field label="Short name *" className={chooseCategory ? undefined : "md:col-span-2"}>
                <input
                  value={data.nav}
                  onChange={(e) => setData({ ...data, nav: e.target.value })}
                  placeholder={config.navPlaceholder}
                  className={inputClass}
                />
              </Field>
              <Field
                label="Menu group"
                hint={data.menuGroup ? undefined : "Not set: the page appears under “More” in the website menu."}
                className="md:col-span-2"
              >
                <select value={data.menuGroup} onChange={(e) => setData({ ...data, menuGroup: e.target.value })} className={inputClass}>
                  <option value="">None (More)</option>
                  {config.menuGroups.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                  {data.menuGroup && !config.menuGroups.includes(data.menuGroup) && (
                    <option value={data.menuGroup}>{data.menuGroup} (unknown)</option>
                  )}
                </select>
                <label className="mt-2 flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={Boolean(data.showInMenu)}
                    onChange={(e) => setData({ ...data, showInMenu: e.target.checked })}
                  />
                  Show in website menu (up to 6 per column; the rest stay on the hub pages)
                </label>
              </Field>
              <Field label="Slug *" hint={`Page URL: /${slugify(data.slug) || "slug"}`} className="md:col-span-2">
                <input
                  value={data.slug}
                  onChange={(e) => setData({ ...data, slug: e.target.value })}
                  onBlur={(e) => setData((d) => ({ ...d, slug: slugify(e.target.value) }))}
                  placeholder={config.slugPlaceholder}
                  className={inputClass}
                />
              </Field>
            </div>
          </EditorCard>

          <EditorCard title="Search & sharing">
            <Field label="SEO title" hint={undefined}>
              <input value={data.seo.metaTitle || ""} onChange={(e) => setSeo({ metaTitle: e.target.value })} className={inputClass} />
              <span className="text-right text-2xs font-semibold tabular-nums text-muted-foreground">{counter(data.seo.metaTitle || "", 60)}</span>
            </Field>
            <Field label="SEO description">
              <textarea rows={3} value={data.seo.metaDesc || ""} onChange={(e) => setSeo({ metaDesc: e.target.value })} className={inputClass} />
              <span className="text-right text-2xs font-semibold tabular-nums text-muted-foreground">{counter(data.seo.metaDesc || "", 160)}</span>
            </Field>
            <Field label="Share image URL" hint="Shown when the page is shared on LinkedIn, Slack, etc.">
              <input value={data.seo.ogImage || ""} onChange={(e) => setSeo({ ogImage: e.target.value })} className={inputClass} />
            </Field>
          </EditorCard>
        </>
      )}

      {tab === 1 && (
        <>
          <EditorCard title="Hero" description="The first screen of the page.">
            {config.heroText.map((f) => (
              <Field key={f.key} label={f.required ? `${f.label} *` : f.label}>
                {f.rows === 1 ? (
                  <input value={data.hero[f.key] || ""} onChange={(e) => setHero({ [f.key]: e.target.value })} className={inputClass} />
                ) : (
                  <textarea rows={f.rows} value={data.hero[f.key] || ""} onChange={(e) => setHero({ [f.key]: e.target.value })} className={inputClass} />
                )}
              </Field>
            ))}
          </EditorCard>
          {config.heroJson.length > 0 && (
            <EditorCard title="Hero extras" description="Optional badges and pillars under the hero. Leave empty to hide.">
              {config.heroJson.map((k) => (
                <JsonField
                  key={`hero-${k}`}
                  name={`hero.${k}`}
                  value={data.hero[k]}
                  skeleton={config.skeleton[`hero.${k}`]}
                  onChange={(v) => setHero({ [k]: v })}
                />
              ))}
            </EditorCard>
          )}
        </>
      )}

      {tab >= 2 && (
        <EditorCard
          title={config.groups[tab - 2][0]}
          description="Structured blocks, edited as JSON. An empty block is hidden on the page."
        >
          {config.groups[tab - 2][1].map((k) => (
            <JsonField
              key={`${tab}-${k}`}
              name={k}
              value={data.blocks[k]}
              skeleton={config.skeleton[k]}
              onChange={(v) => setBlock(k, v)}
            />
          ))}
        </EditorCard>
      )}
    </EditorShell>
  );
}
