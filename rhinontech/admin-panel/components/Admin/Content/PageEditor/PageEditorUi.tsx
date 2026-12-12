"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

// Shared chrome for the Services / Solutions / Industries screens, matching the
// Blogs list and editor (glass panel, 16-unit header, bordered cards).

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useParams, usePathname, useRouter } from "next/navigation";
import { TbArrowLeft, TbExternalLink, TbLoader, TbPlus, TbSettings, TbTrash } from "react-icons/tb";
import type { IconType } from "react-icons";
import { cn } from "@/lib/utils";
import { apiFetch } from "@/lib/api";
import { SubNavToggle } from "@/components/Admin/Common/CollapsibleSubNav/CollapsibleSubNav";
import { useSideNav } from "@/context/SideNavContext";
import { useDomainConfig } from "../domains";
import { confirmDialog, alertDialog } from "@/components/ui/dialogs";

export type PageStatus = "draft" | "published";
export type PageResource = "services" | "solutions" | "industries";

export const inputClass =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/15";

/** Base paths for one resource inside the current role + content domain. */
export function useContentPaths(resource: PageResource) {
  const pathname = usePathname();
  const params = useParams();
  const roleSlug = pathname.split("/")[1];
  const domain = params.domain as string;
  const { config } = useDomainConfig(domain);
  const domainPath = `/${roleSlug}/content/${domain}`;
  return { domainPath, listPath: `${domainPath}/${resource}`, siteUrl: config?.siteUrl || "" };
}

export function Panel({ children, className }: { children: ReactNode; className?: string }) {
  const { isExpanded } = useSideNav();
  return (
    <main
      className={cn(
        "flex h-full min-h-0 w-full flex-col overflow-hidden glass-panel",
        isExpanded ? "rounded-r-xl" : "rounded-xl",
        className
      )}
    >
      {children}
    </main>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const published = status.toLowerCase() === "published";
  return (
    <span
      className={cn(
        "shrink-0 rounded border px-1.5 py-0.5 text-2xs font-semibold uppercase tracking-widest",
        published
          ? "border-emerald-100 bg-emerald-50 text-emerald-600 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300"
          : "border-amber-100 bg-amber-50 text-amber-600 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300"
      )}
    >
      {status}
    </span>
  );
}

// ─── List screen ──────────────────────────────────────────────────────────────

export interface PageRow {
  id: string;
  slug: string;
  nav: string;
  status: PageStatus;
  category?: string;
  updatedAt?: string;
}

interface PageListProps {
  resource: PageResource;
  title: string;
  subtitle: string;
  newLabel: string;
  empty: string;
  icon: IconType;
  /** Admin list endpoint, e.g. /content/services/admin/list?category=services */
  listUrl: string;
  showCategory?: boolean;
}

export function ContentPageList({ resource, title, subtitle, newLabel, empty, icon: Icon, listUrl, showCategory }: PageListProps) {
  const router = useRouter();
  const { domainPath, listPath, siteUrl } = useContentPaths(resource);
  const [rows, setRows] = useState<PageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const data = await apiFetch<Record<string, PageRow[]>>(listUrl);
      setRows(data[resource] || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : `Could not load ${title.toLowerCase()}`);
    } finally {
      setLoading(false);
    }
  }, [listUrl, resource, title]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (row: PageRow) => {
    if (!(await confirmDialog(`Delete "${row.nav}"? It is removed from the website immediately.`))) return;
    try {
      await apiFetch(`/content/${resource}/${row.id}`, { method: "DELETE" });
      load();
    } catch {
      alertDialog("Delete failed");
    }
  };

  return (
    <Panel>
      <div className="flex h-16 shrink-0 items-center justify-between border-b px-4">
        <div className="flex items-center gap-3">
          <SubNavToggle />
          <div>
            <h1 className="text-base font-semibold tracking-tight text-foreground">{title}</h1>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`${domainPath}/shared`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
          >
            <TbSettings size={14} /> Shared data
          </Link>
          <button
            onClick={() => router.push(`${listPath}/new`)}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {newLabel} <TbPlus size={14} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="grid grid-cols-1 gap-2">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-16 animate-pulse rounded-xl border border-border bg-card" />
            ))
          ) : error ? (
            <div className="flex flex-col items-center gap-3 py-20 text-sm text-muted-foreground">
              <span>{error}</span>
              <button onClick={() => { setLoading(true); load(); }} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
                Try again
              </button>
            </div>
          ) : rows.length === 0 ? (
            <div className="py-20 text-center text-sm text-muted-foreground">{empty}</div>
          ) : (
            rows.map((row) => (
              <div
                key={row.id}
                onClick={() => router.push(`${listPath}/${row.id}`)}
                className="group flex cursor-pointer items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:bg-muted/40"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-border bg-muted">
                    <Icon size={18} className="text-muted-foreground/70" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-foreground">{row.nav}</h3>
                    <div className="mt-0.5 flex items-center gap-2">
                      <StatusBadge status={row.status} />
                      {showCategory && row.category && (
                        <span className="truncate rounded border border-border bg-muted/40 px-1.5 py-0.5 text-2xs font-semibold uppercase tracking-widest text-muted-foreground">
                          {row.category}
                        </span>
                      )}
                      <span className="truncate text-xs text-muted-foreground">/{row.slug}</span>
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1 opacity-0 transition-all group-hover:opacity-100">
                  {row.status === "published" && siteUrl && (
                    <a
                      href={`${siteUrl}/${row.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded p-1.5 text-muted-foreground/70 hover:text-foreground/85"
                      title="View live"
                    >
                      <TbExternalLink size={17} />
                    </a>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(row); }}
                    className="rounded p-1.5 text-muted-foreground/70 hover:text-red-600 dark:hover:text-red-300"
                    title="Delete"
                  >
                    <TbTrash size={17} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Panel>
  );
}

// ─── Editor screen ────────────────────────────────────────────────────────────

interface EditorShellProps {
  resource: PageResource;
  /** "Service", "Solution", "Industry" */
  label: string;
  isNew: boolean;
  status: PageStatus;
  slug: string;
  loading: boolean;
  saving: PageStatus | null;
  error: string;
  sections: readonly string[];
  activeSection: number;
  onSection: (index: number) => void;
  onSave: (status: PageStatus) => void;
  children: ReactNode;
}

export function EditorShell({
  resource, label, isNew, status, slug, loading, saving, error,
  sections, activeSection, onSection, onSave, children,
}: EditorShellProps) {
  const router = useRouter();
  const { listPath, siteUrl } = useContentPaths(resource);

  if (loading) {
    return (
      <Panel className="items-center justify-center">
        <TbLoader size={22} className="animate-spin text-muted-foreground" />
      </Panel>
    );
  }

  return (
    <Panel>
      <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button onClick={() => router.push(listPath)} className="rounded-lg p-2 text-foreground/70 hover:bg-muted" title={`Back to ${resource}`}>
            <TbArrowLeft size={18} />
          </button>
          <SubNavToggle />
          <h1 className="truncate text-base font-semibold tracking-tight text-foreground">
            {isNew ? `New ${label}` : `Edit ${label}`}
          </h1>
          <span className="ml-2"><StatusBadge status={status} /></span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {!isNew && status === "published" && siteUrl && slug && (
            <a
              href={`${siteUrl}/${slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
            >
              <TbExternalLink size={14} /> View live
            </a>
          )}
          <button
            onClick={() => onSave("draft")}
            disabled={!!saving}
            className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted disabled:opacity-60"
          >
            {saving === "draft" ? "Saving…" : "Save as Draft"}
          </button>
          <button
            onClick={() => onSave("published")}
            disabled={!!saving}
            className="rounded-lg bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {saving === "published" ? "Publishing…" : status === "published" ? "Update" : "Publish"}
          </button>
        </div>
      </div>

      {error && (
        <div className="border-b border-red-100 bg-red-50 px-4 py-2 text-xs font-medium text-red-600 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300">
          {error}
        </div>
      )}

      <EditorBody sections={sections} active={activeSection} onSelect={onSection}>
        {children}
      </EditorBody>
    </Panel>
  );
}

/**
 * Fixed left rail of sections (full height, own scroll) beside a scrolling form.
 * Below lg the rail becomes a horizontal strip above the form.
 */
export function EditorBody({
  sections, active, onSelect, children,
}: { sections: readonly string[]; active: number; onSelect: (index: number) => void; children: ReactNode }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <nav
        aria-label="Sections"
        className="flex shrink-0 gap-1 overflow-x-auto border-b p-2 lg:w-56 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-3"
      >
        <span className="hidden px-2.5 pb-2 pt-1 text-2xs font-semibold uppercase tracking-widest text-muted-foreground lg:block">
          Sections
        </span>
        {sections.map((name, i) => (
          <button
            key={name}
            onClick={() => onSelect(i)}
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors",
              active === i ? "bg-primary/10 text-primary" : "text-foreground/75 hover:bg-muted"
            )}
          >
            <span
              className={cn(
                "hidden w-5 text-2xs tabular-nums lg:inline",
                active === i ? "text-primary" : "text-muted-foreground"
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            {name}
          </button>
        ))}
      </nav>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-4xl space-y-5 p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

export function EditorCard({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{title}</h2>
        {description && <p className="mt-1 text-xs text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export function Field({ label, hint, className, children }: { label: string; hint?: string; className?: string; children: ReactNode }) {
  return (
    <label className={cn("flex flex-col gap-1 text-sm font-medium text-foreground/85", className)}>
      {label}
      {children}
      {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
    </label>
  );
}

/**
 * Edits one structured block as JSON. Keeps its own text so half-typed JSON is
 * never thrown away; the parsed value is only applied once it is valid.
 */
export function JsonField({ name, value, skeleton, onChange }: { name: string; value: any; skeleton?: any; onChange: (v: any) => void }) {
  const [text, setText] = useState(value === undefined ? "" : JSON.stringify(value, null, 2));
  const [err, setErr] = useState("");
  const apply = (t: string) => {
    setText(t);
    if (!t.trim()) { onChange(undefined); setErr(""); return; }
    try { onChange(JSON.parse(t)); setErr(""); } catch { setErr("Invalid JSON — not applied yet."); }
  };
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-semibold text-foreground">{name}</span>
        <span className="flex items-center gap-3 text-xs">
          {skeleton !== undefined && (
            <button type="button" className="text-primary hover:underline" onClick={() => apply(JSON.stringify(skeleton, null, 2))}>
              Insert empty structure
            </button>
          )}
          <button type="button" className="text-red-600 hover:underline dark:text-red-300" onClick={() => apply("")}>
            Clear (hides section)
          </button>
        </span>
      </div>
      <textarea
        rows={value === undefined ? 3 : 12}
        value={text}
        onChange={(e) => apply(e.target.value)}
        placeholder="Empty = section hidden on the page"
        className={cn(inputClass, "font-mono text-xs", err && "border-red-300 dark:border-red-400/40")}
      />
      {err && <p className="text-xs text-red-600 dark:text-red-300">{err}</p>}
    </div>
  );
}
