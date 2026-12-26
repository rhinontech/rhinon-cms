"use client";

import { toast } from "sonner";
import { usePermissions } from "@/context/PermissionsContext";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import {
  TbSearch, TbPlus, TbUpload, TbTrash, TbX, TbBulb, TbRefresh, TbLoader,
  TbExternalLink, TbTargetArrow, TbChevronDown, TbBuilding, TbDownload, TbCopyCheck, TbArrowsSplit,
} from "react-icons/tb";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { apiFetch, apiDownload } from "@/lib/api";
import { SubNavToggle } from "@/components/Admin/Common/CollapsibleSubNav/CollapsibleSubNav";
import { useSideNav } from "@/context/SideNavContext";
import { LeadImportModal } from "./LeadImportModal";
import { SplitLeadsModal } from "./SplitLeadsModal";
import { AddToGroupMenu } from "@/components/Admin/Outreach/contacts/AddToGroupMenu";
import { ConvertDealDialog } from "./ConvertDealDialog";
import { BulkConvertDialog } from "./BulkConvertDialog";
import { DuplicatesDialog } from "./DuplicatesDialog";
import { Timeline } from "./Timeline";
import { SavedViews, type SavedView } from "./SavedViews";
import { RelatedTasks } from "./RelatedTasks";
import { LeadVisits } from "./LeadVisits";
import { LIFECYCLE_STAGES, type Lead, type LifecycleStage, type UserRef } from "./types";
import {
  Avatar, DataRow, EmptyState, HeaderRow, LIFECYCLE_TINT, OutreachStatus,
  Pagination, SkeletonRows, TableShell, TBtn, relativeTime,
} from "./ui";
import { useModuleBase } from "@/lib/sites";

import { NativeSelect } from "@/components/ui/native-select";
import { confirmDialog } from "@/components/ui/dialogs";
/**
 * Two column sets. With the detail panel open the table has roughly 550px to
 * work with, so the full set overflows and clips the right-hand edge. The
 * lower-priority ones (account, source, outreach state, last touch) drop out instead —
 * they're still on the record, just not worth a scrollbar.
 */
const COLS_FULL = "26px minmax(200px,2.2fr) minmax(140px,1.2fr) minmax(150px,1.3fr) minmax(120px,1fr) 118px 150px 104px 84px 32px";
const COLS_COMPACT = "26px minmax(150px,2.4fr) 104px 34px 28px";
const LIMIT = 50;

type PanelMode = "view" | "create" | "edit";

export function LeadsPage() {
  const { isExpanded: isSubNavExpanded, toggleSideNav } = useSideNav();
  const searchParams = useSearchParams();
  const canExport = usePermissions().has("crm:export");
  const crmBase = useModuleBase();
  // Scoped from an account row: /crm?accountId=… lists just that company.
  const accountFilter = searchParams.get("accountId");
  // Outreach is a sibling module under the same brand: /admin/crm/x -> /admin/outreach/x.
  const outreachBase = crmBase.replace(/\/crm(\/|$)/, "/outreach$1");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [count, setCount] = useState(0);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [debounced, setDebounced] = useState("");
  const [lifecycleFilter, setLifecycleFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");
  const [industryFilter, setIndustryFilter] = useState("All");
  const [ownerFilter, setOwnerFilter] = useState("All");
  const [sources, setSources] = useState<string[]>([]);
  const [industries, setIndustries] = useState<{ value: string; count: number }[]>([]);
  const [showSplit, setShowSplit] = useState(false);
  // Deep-linkable from Outreach: /crm?listId=… or ?campaignId=…
  const [listFilter, setListFilter] = useState(searchParams.get("listId") || "All");
  const [campaignFilter, setCampaignFilter] = useState(searchParams.get("campaignId") || "All");
  const [lists, setLists] = useState<{ id: string; name: string }[]>([]);
  const [campaigns, setCampaigns] = useState<{ id: string; name: string }[]>([]);
  const [owners, setOwners] = useState<UserRef[]>([]);
  const [activeViewId, setActiveViewId] = useState<string | null>(null);

  const [selected, setSelected] = useState<Lead | null>(null);
  const [panelMode, setPanelMode] = useState<PanelMode>("view");
  const [panelOpen, setPanelOpen] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const [enriching, setEnriching] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [converting, setConverting] = useState<Lead | null>(null);
  const [bulkConverting, setBulkConverting] = useState(false);
  const [showDuplicates, setShowDuplicates] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({ name: "", company: "", email: "", title: "", phone: "", linkedinUrl: "", instagramUrl: "", notes: "" });

  // A view is just the filter values the list endpoint already accepts, so
  // applying one is a straight assignment rather than a separate query path.
  const currentFilters = {
    search: debounced,
    lifecycleStage: lifecycleFilter === "All" ? "" : lifecycleFilter,
    source: sourceFilter === "All" ? "" : sourceFilter,
    industry: industryFilter === "All" ? "" : industryFilter,
    ownerId: ownerFilter === "All" ? "" : ownerFilter,
  };

  const applyView = (view: SavedView | null) => {
    const f = view?.filters || {};
    setSearch(f.search || "");
    setDebounced(f.search || "");
    setLifecycleFilter(f.lifecycleStage || "All");
    setSourceFilter(f.source || "All");
    setIndustryFilter(f.industry || "All");
    setOwnerFilter(f.ownerId || "All");
    setActiveViewId(view?.id ?? null);
    setOffset(0);
  };

  const panelVisible = Boolean((selected || panelMode === "create") && panelOpen);
  const compact = panelVisible;
  const COLS = compact ? COLS_COMPACT : COLS_FULL;

  // The CRM sub-nav holds three links but costs 15% of the shell. Reclaim it
  // while the detail panel is open, and hand it back when the panel closes —
  // but only if we were the ones who collapsed it.
  const autoCollapsed = useRef(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (panelVisible && isSubNavExpanded && !autoCollapsed.current) {
      autoCollapsed.current = true;
      toggleSideNav();
    } else if (!panelVisible && autoCollapsed.current) {
      autoCollapsed.current = false;
      if (!isSubNavExpanded) toggleSideNav();
    }
  }, [panelVisible, isSubNavExpanded, toggleSideNav]);

  useEffect(() => {
    const t = setTimeout(() => { setDebounced(search); setOffset(0); }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams({ limit: String(LIMIT), offset: String(offset) });
      if (debounced) q.set("search", debounced);
      if (lifecycleFilter !== "All") q.set("lifecycleStage", lifecycleFilter);
      if (sourceFilter !== "All") q.set("source", sourceFilter);
      if (industryFilter !== "All") q.set("industry", industryFilter);
      if (ownerFilter !== "All") q.set("ownerId", ownerFilter);
      if (accountFilter) q.set("accountId", accountFilter);
      if (listFilter !== "All") q.set("listId", listFilter);
      if (campaignFilter !== "All") q.set("campaignId", campaignFilter);
      const data = await apiFetch<{ rows: Lead[]; count: number }>(`/leads?${q}`);
      setLeads(data.rows);
      setCount(data.count);
      setSelected((cur) => {
        if (!cur) return cur;
        const matching = data.rows.find((r) => r.id === cur.id);
        return matching ? { ...cur, ...matching } : cur;
      });
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load leads");
    } finally {
      setLoading(false);
    }
  }, [debounced, lifecycleFilter, sourceFilter, industryFilter, ownerFilter, accountFilter, listFilter, campaignFilter, offset]);

  useEffect(() => { load(); }, [load]);

  /** The industries in use, with how many people each has; refreshed after an import or a split. */
  const loadIndustries = useCallback(() => {
    apiFetch<{ value: string; count: number }[]>("/leads/facets?field=industry").then(setIndustries).catch(() => {});
  }, []);

  useEffect(() => {
    apiFetch<string[]>("/leads/sources").then(setSources).catch(() => {});
    loadIndustries();
    apiFetch<UserRef[]>("/crm/users").then(setOwners).catch(() => {});
    apiFetch<{ id: string; name: string }[]>("/contact-groups").then(setLists).catch(() => {});
    apiFetch<{ id: string; name: string }[]>("/campaigns").then(setCampaigns).catch(() => {});
  }, []);

  // Deep link from an account or deal: ?leadId=… opens that record directly,
  // so records can address each other instead of being dead ends.
  const deepLinkId = searchParams.get("leadId");
  const deepLinked = useRef<string | null>(null);
  useEffect(() => {
    if (!deepLinkId || deepLinked.current === deepLinkId) return;
    deepLinked.current = deepLinkId;
    apiFetch<Lead>(`/leads/${deepLinkId}`)
      .then((lead) => { setSelected(lead); setPanelMode("view"); setPanelOpen(true); })
      .catch(() => {});
  }, [deepLinkId]);

  const openLead = async (lead: Lead) => {
    setSelected(lead);
    setPanelMode("view");
    setPanelOpen(true);
    try {
      setSelected(await apiFetch<Lead>(`/leads/${lead.id}`));
    } catch { /* fall back to the row we already have */ }
  };

  /** Inline field edit from the row — patches locally, then persists. */
  const patchLead = async (id: string, patch: Partial<Lead>, isUndo = false) => {
    const snapshot = leads;
    const before = leads.find((l) => l.id === id) ?? (selected?.id === id ? selected : undefined);
    setLeads((cur) => cur.map((l) => (l.id === id ? { ...l, ...patch } : l)));
    if (selected?.id === id) setSelected((s) => (s ? { ...s, ...patch } : s));
    try {
      const updated = await apiFetch<Lead>(`/leads/${id}`, { method: "PUT", body: JSON.stringify(patch) });
      setLeads((cur) => cur.map((l) => (l.id === id ? { ...l, ...updated } : l)));
      if (selected?.id === id) setSelected((s) => (s ? { ...s, ...updated } : s));
      // Reversible change: say what happened and offer Undo instead of asking first (D10).
      if (!isUndo && patch.lifecycleStage && before && before.lifecycleStage !== patch.lifecycleStage) {
        const previous = before.lifecycleStage;
        toast(`${before.name} moved to ${patch.lifecycleStage}`, {
          action: { label: "Undo", onClick: () => void patchLead(id, { lifecycleStage: previous }, true) },
        });
      }
    } catch (err) {
      setLeads(snapshot);
      setError(err instanceof Error ? err.message : "Update failed");
    }
  };

  const enrich = async (id: string) => {
    setEnriching(true);
    try {
      const data = await apiFetch<Record<string, unknown>>(`/leads/${id}/enrich`, { method: "POST" });
      setSelected((s) => (s && s.id === id ? { ...s, enrichment: data } : s));
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enrichment failed");
    } finally {
      setEnriching(false);
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (panelMode === "create") {
        const created = await apiFetch<Lead>("/leads", { method: "POST", body: JSON.stringify(form) });
        setSelected(created);
      } else if (selected) {
        const updated = await apiFetch<Lead>(`/leads/${selected.id}`, { method: "PUT", body: JSON.stringify(form) });
        setSelected((cur) => (cur ? { ...cur, ...updated, ...form } : updated));
        try {
          const fresh = await apiFetch<Lead>(`/leads/${selected.id}`);
          setSelected(fresh);
        } catch { /* keep updated state */ }
      }
      setPanelMode("view");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!(await confirmDialog("Delete this lead?"))) return;
    try {
      await apiFetch(`/leads/${id}`, { method: "DELETE" });
      if (selected?.id === id) setSelected(null);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  const bulkDelete = async () => {
    if (!(await confirmDialog(`Delete ${selectedIds.size} lead(s)? This cannot be undone.`))) return;
    try {
      await apiFetch("/leads/bulk-delete", { method: "POST", body: JSON.stringify({ ids: [...selectedIds] }) });
      setSelectedIds(new Set());
      setSelected(null);
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bulk delete failed");
    }
  };

  /** One request for the whole selection — see POST /leads/bulk-update. */
  const bulkPatch = async (patch: { ownerId?: string | null; lifecycleStage?: LifecycleStage }) => {
    try {
      await apiFetch("/leads/bulk-update", {
        method: "POST",
        body: JSON.stringify({ ids: [...selectedIds], patch }),
      });
      setSelectedIds(new Set());
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bulk update failed");
    }
  };

  const allSelected = leads.length > 0 && leads.every((l) => selectedIds.has(l.id));
  const toggleAll = () => setSelectedIds(allSelected ? new Set() : new Set(leads.map((l) => l.id)));
  const toggle = (id: string) =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  /** Exports exactly what the current filters describe, not the whole table. */
  const exportCsv = async () => {
    setExporting(true);
    try {
      const q = new URLSearchParams();
      if (debounced) q.set("search", debounced);
      if (lifecycleFilter !== "All") q.set("lifecycleStage", lifecycleFilter);
      if (sourceFilter !== "All") q.set("source", sourceFilter);
      if (industryFilter !== "All") q.set("industry", industryFilter);
      if (ownerFilter !== "All") q.set("ownerId", ownerFilter);
      if (accountFilter) q.set("accountId", accountFilter);
      if (listFilter !== "All") q.set("listId", listFilter);
      if (campaignFilter !== "All") q.set("campaignId", campaignFilter);
      await apiDownload(`/leads/export.csv?${q}`, "leads.csv");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export failed");
    } finally {
      setExporting(false);
    }
  };

  const startCreate = () => {
    setForm({ name: "", company: "", email: "", title: "", phone: "", linkedinUrl: "", instagramUrl: "", notes: "" });
    setPanelMode("create");
    setPanelOpen(true);
  };

  // Home's "Add a lead" lands here with ?new=1 and opens the form straight away.
  const wantsNew = searchParams.get("new") === "1";
  const openedNew = useRef(false);
  useEffect(() => {
    if (!wantsNew || openedNew.current) return;
    openedNew.current = true;
    startCreate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantsNew]);

  const startEdit = () => {
    if (!selected) return;
    setForm({
      name: selected.name, company: selected.company, email: selected.email || "",
      title: selected.title || "", phone: selected.phone || "", linkedinUrl: selected.linkedinUrl || "", instagramUrl: selected.instagramUrl || "", notes: selected.notes || "",
    });
    setPanelMode("edit");
  };

  return (
    <div className="relative flex h-full min-h-0 w-full overflow-hidden">
      <main className={cn("flex h-full min-h-0 w-full flex-1 flex-col overflow-hidden glass-panel", isSubNavExpanded ? "lg:rounded-r-xl" : "rounded-xl")}>
        <div className="flex min-h-16 shrink-0 items-center justify-between gap-3 border-b border-border/70 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <SubNavToggle />
            <div className="min-w-0">
              <h1 className="text-sm font-semibold tracking-tight text-foreground">Leads</h1>
              <p className="text-2xs tabular-nums text-muted-foreground">{count.toLocaleString("en-IN")} contacts</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <TBtn onClick={() => setShowDuplicates(true)} title="Find and merge duplicate people">
              <TbCopyCheck size={14} /> <span className="hidden sm:inline">Duplicates</span>
            </TBtn>
            {/* Exporting the book is its own permission (crm:export), so a departing rep can't take it all. */}
            {canExport && (
              <TBtn onClick={exportCsv} disabled={exporting} title="Export the current filter as CSV">
                <TbDownload size={14} /> <span className="hidden sm:inline">{exporting ? "Exporting…" : "Export"}</span>
              </TBtn>
            )}
            <TBtn onClick={() => setShowSplit(true)} title="Make one outreach list per industry (or location, source, title)">
              <TbArrowsSplit size={14} /> <span className="hidden sm:inline">Split into lists</span>
            </TBtn>
            <TBtn onClick={() => setShowImport(true)}><TbUpload size={14} /> Import</TBtn>
            <TBtn variant="solid" onClick={startCreate}><TbPlus size={14} /> New</TBtn>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-3">
          {/* Filters */}
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <div className="relative min-w-[180px] flex-1 sm:max-w-xs">
              <TbSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, company, email…"
                className="w-full rounded-md border border-border bg-card/70 py-1.5 pl-8 pr-3 text-ui outline-none focus:ring-[3px] focus:ring-ring/20 focus:border-ring/60/40"
              />
            </div>
            <Select value={lifecycleFilter} onChange={(v) => { setLifecycleFilter(v); setOffset(0); }}>
              <option value="All">All stages</option>
              {LIFECYCLE_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
            <Select value={ownerFilter} onChange={(v) => { setOwnerFilter(v); setOffset(0); }}>
              <option value="All">All owners</option>
              <option value="unassigned">Unassigned</option>
              {owners.map((o) => <option key={o.id} value={o.id}>{o.fullName}</option>)}
            </Select>
            <Select value={sourceFilter} onChange={(v) => { setSourceFilter(v); setOffset(0); }}>
              <option value="All">All sources</option>
              {sources.map((s) => <option key={s} value={s}>{s}</option>)}
            </Select>
            <Select value={industryFilter} onChange={(v) => { setIndustryFilter(v); setOffset(0); }}>
              <option value="All">All industries</option>
              {industries.map((i) => <option key={i.value} value={i.value}>{i.value} ({i.count.toLocaleString("en-IN")})</option>)}
            </Select>
            <Select value={campaignFilter} onChange={(v) => { setCampaignFilter(v); setOffset(0); }}>
              <option value="All">All campaigns</option>
              {campaigns.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
            <Select value={listFilter} onChange={(v) => { setListFilter(v); setOffset(0); }}>
              <option value="All">All lists</option>
              {lists.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </Select>

            {accountFilter && (
              <Link
                href={crmBase}
                className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 dark:border-blue-400/25 bg-blue-50 dark:bg-blue-400/10 px-2.5 py-1.5 text-xs font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-400/15"
                title="Clear the account filter"
              >
                <TbBuilding size={13} /> Filtered by account <TbX size={12} />
              </Link>
            )}

            <SavedViews
              entity="lead"
              currentFilters={currentFilters}
              activeViewId={activeViewId}
              onApply={applyView}
            />
          </div>

          {error && (
            <div className="mb-2.5 flex items-center justify-between gap-2 rounded-md border border-rose-200 dark:border-rose-400/25 bg-rose-50 dark:bg-rose-400/10 px-2.5 py-1.5">
              <p className="text-2xs text-rose-700 dark:text-rose-300">{error}</p>
              <button onClick={() => setError(null)} className="text-rose-400 hover:text-rose-700 dark:hover:text-rose-300"><TbX size={13} /></button>
            </div>
          )}

          {/* Bulk bar */}
          {selectedIds.size > 0 && (
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-md border border-blue-200 dark:border-blue-400/25 bg-blue-50 dark:bg-blue-400/10 px-2.5 py-1.5">
              <span className="text-xs font-medium tabular-nums text-blue-900 dark:text-blue-200">{selectedIds.size} selected</span>
              <div className="flex flex-wrap items-center gap-1.5">
                <Select value="" onChange={(v) => v && bulkPatch({ ownerId: v === "none" ? null : v })}>
                  <option value="">Assign owner…</option>
                  <option value="none">Unassigned</option>
                  {owners.map((o) => <option key={o.id} value={o.id}>{o.fullName}</option>)}
                </Select>
                <Select value="" onChange={(v) => v && bulkPatch({ lifecycleStage: v as LifecycleStage })}>
                  <option value="">Set stage…</option>
                  {LIFECYCLE_STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                </Select>
                <TBtn onClick={() => setBulkConverting(true)} title="Create a deal for each selected lead">
                  <TbTargetArrow size={13} /> Convert to deals
                </TBtn>
                <AddToGroupMenu leadIds={[...selectedIds]} onDone={() => setSelectedIds(new Set())} />
                <TBtn onClick={() => setSelectedIds(new Set())}>Clear</TBtn>
                <TBtn variant="danger" onClick={bulkDelete}><TbTrash size={13} /> Delete</TBtn>
              </div>
            </div>
          )}

          {/* Phones get a card list: name, one secondary line, stage. Never a squeezed table. */}
          <ul className="divide-y divide-border/70 overflow-hidden rounded-lg glass-card md:hidden">
            {loading ? (
              Array.from({ length: 6 }, (_, i) => <li key={i} className="h-16 animate-pulse bg-foreground/[0.02]" />)
            ) : leads.length === 0 ? (
              <li><EmptyState title="No leads match these filters" hint="Try clearing the filters, or import a CSV to get started." /></li>
            ) : (
              leads.map((lead) => (
                <li key={lead.id}>
                  <button onClick={() => openLead(lead)} className="flex w-full items-center gap-3 px-3 py-2.5 text-left active:bg-foreground/[0.03]">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">{lead.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {[lead.account?.name || lead.company, lead.owner?.fullName ?? "Unassigned"].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                    <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-2xs font-medium ring-1 ring-inset", LIFECYCLE_TINT[lead.lifecycleStage] ?? LIFECYCLE_TINT.New)}>
                      {lead.lifecycleStage}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>

          <TableShell minWidth={compact ? undefined : 1172} className="max-md:hidden">
            <HeaderRow cols={COLS}>
              <span className="flex justify-center">
                <input type="checkbox" checked={allSelected} onChange={toggleAll} className="h-3.5 w-3.5 cursor-pointer accent-blue-600" title="Select all" />
              </span>
              <span>Lead</span>
              {!compact && <span>Account</span>}
              {!compact && <span>Campaign / list</span>}
              {!compact && <span>Source</span>}
              <span>Stage</span>
              {compact ? <span /> : <span>Owner</span>}
              {!compact && <span>Outreach</span>}
              {!compact && <span>Last touch</span>}
              <span />
            </HeaderRow>

            {loading ? (
              <SkeletonRows cols={COLS} />
            ) : leads.length === 0 ? (
              <EmptyState
                title="No leads match these filters"
                hint="Try clearing the filters, or import a CSV to get started."
              />
            ) : (
              leads.map((lead) => (
                <DataRow key={lead.id} cols={COLS} selected={selected?.id === lead.id} onClick={() => openLead(lead)}>
                  <span className="flex justify-center" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={selectedIds.has(lead.id)} onChange={() => toggle(lead.id)} className="h-3.5 w-3.5 cursor-pointer accent-blue-600" />
                  </span>

                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate font-medium text-foreground">{lead.name}</span>
                    <span className="truncate text-2xs text-muted-foreground">{lead.email || lead.phone}</span>
                  </span>

                  {!compact && (
                    <span className="flex min-w-0 items-center gap-1 text-xs text-foreground/70">
                      {lead.account ? (
                        <>
                          <TbBuilding size={11} className="shrink-0 text-muted-foreground" />
                          <Link
                            href={`${crmBase}/accounts?accountId=${lead.account.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="truncate hover:text-blue-600 dark:hover:text-blue-300 hover:underline"
                          >
                            {lead.account.name}
                          </Link>
                        </>
                      ) : (
                        <span className="truncate text-muted-foreground">{lead.company}</span>
                      )}
                    </span>
                  )}

                  {!compact && (
                    <span className="flex min-w-0 flex-col leading-tight text-2xs">
                      {lead.campaign?.name ? (
                        <Link
                          href={`${outreachBase}/campaigns/${lead.campaignId}`}
                          onClick={(e) => e.stopPropagation()}
                          className="truncate text-foreground/80 hover:text-blue-600 dark:hover:text-blue-300 hover:underline"
                          title={`Campaign: ${lead.campaign.name}`}
                        >
                          {lead.campaign.name}
                        </Link>
                      ) : null}
                      {lead.lists && lead.lists.length > 0 ? (
                        <span className="truncate text-muted-foreground" title={lead.lists.map((l) => l.name).join(", ")}>
                          {lead.lists[0].name}{lead.lists.length > 1 ? ` +${lead.lists.length - 1}` : ""}
                        </span>
                      ) : null}
                      {!lead.campaign?.name && !lead.lists?.length && <span className="text-muted-foreground/60">—</span>}
                    </span>
                  )}

                  {!compact && (
                    <span className="truncate text-xs text-foreground/70" title={lead.source || undefined}>
                      {lead.source || <span className="text-muted-foreground/60">—</span>}
                    </span>
                  )}

                  {/* Inline stage edit — the single most-changed field. */}
                  <span onClick={(e) => e.stopPropagation()}>
                    <NativeSelect
                      value={lead.lifecycleStage}
                      onChange={(e) => patchLead(lead.id, { lifecycleStage: e.target.value as LifecycleStage })}
                      // A coloured pill that is also the editor: reads as a status, opens as a menu.
                      className={cn(
                        // The chevron only appears on hover or focus, so at rest the column reads as statuses.
                        "!h-6 w-fit max-w-full cursor-pointer gap-1 rounded-full border-0 px-2.5 text-xs font-medium shadow-none ring-1 ring-inset [&_svg]:!size-3 [&_svg]:opacity-0 group-hover:[&_svg]:opacity-60 focus-visible:[&_svg]:opacity-60",
                        LIFECYCLE_TINT[lead.lifecycleStage] ?? LIFECYCLE_TINT.New
                      )}
                    >
                      {LIFECYCLE_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </NativeSelect>
                  </span>

                  <span onClick={(e) => e.stopPropagation()} className="flex min-w-0 items-center gap-1.5">
                    {(lead.ownerId || compact) && <Avatar name={lead.owner?.fullName} size={20} />}
                    {!compact && (
                      <NativeSelect
                        value={lead.ownerId || ""}
                        onChange={(e) => patchLead(lead.id, { ownerId: e.target.value || null })}
                        // Borderless until hovered, so a column of owners reads as names,
                        // not as a stack of form fields.
                        className={cn(
                          "!h-7 min-w-0 flex-1 cursor-pointer truncate border-transparent bg-transparent px-1.5 text-xs shadow-none hover:border-input hover:bg-card dark:bg-transparent [&_svg]:opacity-0 group-hover:[&_svg]:opacity-50 focus-visible:[&_svg]:opacity-50",
                          lead.ownerId ? "text-foreground/80" : "text-muted-foreground/70"
                        )}
                      >
                        <option value="">Unassigned</option>
                        {owners.map((o) => <option key={o.id} value={o.id}>{o.fullName}</option>)}
                      </NativeSelect>
                    )}
                  </span>

                  {!compact && <span className="truncate"><OutreachStatus status={lead.status} /></span>}

                  {!compact && (
                    <span className="truncate text-2xs tabular-nums text-muted-foreground">
                      {relativeTime(lead.lastActivityAt || lead.addedAt)}
                    </span>
                  )}

                  <span className="text-right">
                    <button
                      onClick={(e) => { e.stopPropagation(); remove(lead.id); }}
                      className="rounded-md p-1.5 text-muted-foreground/70 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 hover:bg-rose-50 dark:hover:bg-rose-400/10 hover:text-rose-600 dark:hover:text-rose-300"
                      title="Delete lead"
                    >
                      <TbTrash size={13} />
                    </button>
                  </span>
                </DataRow>
              ))
            )}
          </TableShell>

          <Pagination offset={offset} limit={LIMIT} count={count} onChange={setOffset} />
        </div>
      </main>

      {/* Detail panel */}
      {(selected || panelMode === "create") && panelOpen && (
        <>
          <div className="fixed inset-0 z-40 glass-overlay lg:hidden" onClick={() => setPanelOpen(false)} />
          <aside className="fixed inset-y-0 right-0 z-50 flex h-full w-full flex-col overflow-hidden bg-card shadow-2xl sm:w-[460px] lg:static lg:z-auto lg:ml-2 lg:w-[40%] lg:rounded-xl lg:border lg:border-border lg:shadow-none">
            <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border/70 px-3">
              <p className="truncate text-sm font-semibold text-foreground">
                {panelMode === "create" ? "New lead" : panelMode === "edit" ? "Edit lead" : selected?.name}
              </p>
              <div className="flex shrink-0 items-center gap-1.5">
                {panelMode === "view" && selected && (
                  <>
                    <TBtn onClick={() => setConverting(selected)} title="Create a deal from this lead">
                      <TbTargetArrow size={13} /> Convert
                    </TBtn>
                    <TBtn onClick={startEdit}>Edit</TBtn>
                  </>
                )}
                <button onClick={() => { setPanelOpen(false); setPanelMode("view"); }} className="rounded p-1.5 text-muted-foreground hover:bg-muted">
                  <TbX size={16} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-3">
              {panelMode === "view" && selected ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-ui text-muted-foreground">
                      {selected.title || "No title"}
                      {selected.account ? (
                        <>
                          {" · "}
                          <Link href={`${crmBase}/accounts?accountId=${selected.account.id}`} className="text-blue-600 dark:text-blue-300 hover:underline">
                            {selected.account.name}
                          </Link>
                        </>
                      ) : selected.company ? ` · ${selected.company}` : ""}
                    </p>

                    {/* The compact table hides the owner control, so the panel
                        carries the real one. */}
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <label className="flex flex-col gap-1">
                        <span className="text-2xs uppercase tracking-wider text-muted-foreground">Stage</span>
                        <NativeSelect
                          value={selected.lifecycleStage}
                          onChange={(e) => patchLead(selected.id, { lifecycleStage: e.target.value as LifecycleStage })}
                          className="w-full cursor-pointer rounded border border-border bg-card px-2 py-1 text-xs outline-none focus:ring-[3px] focus:ring-ring/20 focus:border-ring/60"
                        >
                          {LIFECYCLE_STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                        </NativeSelect>
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-2xs uppercase tracking-wider text-muted-foreground">Owner</span>
                        <NativeSelect
                          value={selected.ownerId || ""}
                          onChange={(e) => patchLead(selected.id, { ownerId: e.target.value || null })}
                          className="w-full cursor-pointer rounded border border-border bg-card px-2 py-1 text-xs outline-none focus:ring-[3px] focus:ring-ring/20 focus:border-ring/60"
                        >
                          <option value="">Unassigned</option>
                          {owners.map((o) => <option key={o.id} value={o.id}>{o.fullName}</option>)}
                        </NativeSelect>
                      </label>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-2xs text-muted-foreground">
                      <OutreachStatus status={selected.status} />
                      <span>· {selected.source}</span>
                      <span>· added {relativeTime(selected.addedAt)}</span>
                      {selected.createdBy && <span>· by {selected.createdBy.fullName}</span>}
                    </div>
                  </div>

                  {(selected.campaign?.name || (selected.lists && selected.lists.length > 0)) && (
                    <div>
                      <p className="mb-1.5 text-2xs font-semibold uppercase tracking-wider text-muted-foreground">Outreach</p>
                      {selected.campaign?.name && (
                        <div className="flex items-center justify-between gap-2 border-b border-border py-1.5">
                          <Link href={`${outreachBase}/campaigns/${selected.campaignId}`} className="truncate text-ui text-blue-600 dark:text-blue-300 hover:underline">
                            {selected.campaign.name}
                          </Link>
                          <span className="shrink-0 text-2xs text-muted-foreground">
                            Campaign · {selected.status}{selected.emailOpened ? " · opened" : ""}
                          </span>
                        </div>
                      )}
                      {(selected.lists || []).map((l) => (
                        <div key={l.id} className="flex items-center justify-between gap-2 border-b border-border py-1.5 last:border-0">
                          <button
                            onClick={() => { setListFilter(l.id); setOffset(0); }}
                            className="truncate text-left text-ui text-blue-600 dark:text-blue-300 hover:underline"
                            title="Show everyone in this list"
                          >
                            {l.name}
                          </button>
                          <Link href={`${outreachBase}/contacts`} className="shrink-0 text-2xs text-muted-foreground hover:underline">
                            List · open in Outreach
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}

                  {selected.deals && selected.deals.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-2xs font-semibold uppercase tracking-wider text-muted-foreground">Deals</p>
                      {selected.deals.map((d) => (
                        <div key={d.id} className="flex items-center justify-between gap-2 border-b border-border py-1.5 last:border-0">
                          <Link href={`${crmBase}/pipeline?dealId=${d.id}`} className="truncate text-ui text-blue-600 dark:text-blue-300 hover:underline">
                            {d.title}
                          </Link>
                          <span className="shrink-0 text-2xs text-muted-foreground">{d.stage?.name}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* AI enrichment. Collapses to one line until there's
                      something to show — an empty card was pure chrome. */}
                  {!selected.enrichment && !enriching ? (
                    <button
                      onClick={() => enrich(selected.id)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-indigo-200 dark:border-indigo-400/25 py-1.5 text-2xs font-medium text-indigo-500 dark:text-indigo-400 hover:bg-indigo-50/60 dark:hover:bg-indigo-400/10"
                    >
                      <TbBulb size={13} /> Run AI enrichment
                    </button>
                  ) : (
                    <div className="rounded-lg border border-indigo-100 dark:border-indigo-400/20 bg-indigo-50/50 dark:bg-indigo-400/10 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-2xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                          <TbBulb size={13} /> AI intelligence
                        </span>
                        {!enriching && (
                          <button onClick={() => enrich(selected.id)} className="flex items-center gap-1 text-2xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300 hover:underline">
                            <TbRefresh size={11} /> Re-run
                          </button>
                        )}
                      </div>
                      {enriching ? (
                        <div className="flex flex-col items-center py-3 text-indigo-400">
                          <TbLoader className="mb-1 animate-spin" size={18} />
                          <p className="text-2xs uppercase tracking-widest">Analyzing…</p>
                        </div>
                      ) : (
                        <div className="mt-2 space-y-2">
                          {Object.entries(selected.enrichment as Record<string, unknown>)
                            .filter(([, v]) => typeof v === "string" && v)
                            .map(([k, v]) => (
                              <div key={k}>
                                <p className="text-2xs font-semibold uppercase tracking-widest text-indigo-400">
                                  {k.replace(/([A-Z])/g, " $1").trim()}
                                </p>
                                <p className="text-xs leading-relaxed text-foreground/85">{v as string}</p>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  )}

                  <DetailFields lead={selected} />

                  {selected.notes && (
                    <div>
                      <p className="mb-1 text-2xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</p>
                      <p className="whitespace-pre-wrap rounded border border-border p-2 text-xs leading-relaxed text-foreground/70">{selected.notes}</p>
                    </div>
                  )}

                  {selected.raw && Object.keys(selected.raw).length > 0 && <RawData raw={selected.raw} />}

                  <RelatedTasks leadId={selected.id} owners={owners} />

                  <LeadVisits leadId={selected.id} />

                  <div>
                    <p className="mb-1.5 text-2xs font-semibold uppercase tracking-wider text-muted-foreground">Activity</p>
                    <Timeline leadId={selected.id} onLogged={load} />
                  </div>
                </div>
              ) : (
                <form onSubmit={save} className="space-y-2.5">
                  <FormField label="Full name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                  <div className="grid grid-cols-2 gap-2.5">
                    <FormField label="Company" value={form.company} onChange={(v) => setForm({ ...form, company: v })} required />
                    <FormField label="Job title" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
                  </div>
                  {/* Editing a website lead that left only a phone number must not force an email. */}
                  <FormField label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required={panelMode === "create" || !form.phone.trim()} />
                  <FormField label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                  <FormField label="LinkedIn URL" value={form.linkedinUrl} onChange={(v) => setForm({ ...form, linkedinUrl: v })} />
                  <FormField label="Instagram (@name or URL)" value={form.instagramUrl} onChange={(v) => setForm({ ...form, instagramUrl: v })} />
                  <label className="block">
                    <span className="mb-1 block text-2xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</span>
                    <textarea
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      className="h-24 w-full resize-none rounded border border-border bg-card px-2 py-1.5 text-ui outline-none focus:ring-[3px] focus:ring-ring/20 focus:border-ring/60/40"
                    />
                  </label>
                  <div className="flex justify-end gap-2 border-t border-border pt-3">
                    <TBtn onClick={() => setPanelMode("view")}>Cancel</TBtn>
                    <TBtn variant="solid" type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</TBtn>
                  </div>
                </form>
              )}
            </div>
          </aside>
        </>
      )}

      {showImport && <LeadImportModal onClose={(did) => { setShowImport(false); if (did) { load(); loadIndustries(); } }} />}
      {showSplit && (
        <SplitLeadsModal
          onClose={(changed) => {
            setShowSplit(false);
            if (changed) apiFetch<{ id: string; name: string }[]>("/contact-groups").then(setLists).catch(() => {});
          }}
        />
      )}
      {showDuplicates && (
        <DuplicatesDialog onClose={(merged) => { setShowDuplicates(false); if (merged) load(); }} />
      )}

      {bulkConverting && (
        <BulkConvertDialog
          leadIds={[...selectedIds]}
          onClose={(converted) => {
            setBulkConverting(false);
            if (converted) { setSelectedIds(new Set()); load(); }
          }}
        />
      )}

      {converting && (
        <ConvertDealDialog
          lead={converting}
          onClose={(created) => { setConverting(null); if (created) { load(); if (selected) openLead(selected); } }}
        />
      )}
    </div>
  );
}

function Select({ value, onChange, children }: { value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <NativeSelect
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-md border border-border bg-card/70 px-2 py-1.5 text-xs outline-none focus:ring-[3px] focus:ring-ring/20 focus:border-ring/60/40"
    >
      {children}
    </NativeSelect>
  );
}

/**
 * Only fields that actually have a value. Rendering all eight as bordered boxes
 * meant six empty "—" cards on a typical imported lead, which read as clutter
 * rather than information.
 */
function DetailFields({ lead }: { lead: Lead }) {
  const fields: { label: string; value?: string | null; link?: boolean }[] = [
    { label: "Email", value: lead.email },
    { label: "Phone", value: lead.phone },
    { label: "LinkedIn", value: lead.linkedinUrl, link: true },
    { label: "Instagram", value: lead.instagramUrl, link: true },
    { label: "Website", value: lead.website, link: true },
    { label: "Seniority", value: lead.seniority },
    { label: "Department", value: lead.department },
    { label: "Industry", value: lead.industry },
    { label: "Location", value: lead.location },
  ].filter((f) => f.value);

  if (fields.length === 0) return null;

  return (
    <dl className="grid grid-cols-[76px_minmax(0,1fr)] items-baseline gap-x-3 gap-y-2">
      {fields.map((f) => (
        <Fragment key={f.label}>
          <dt className="text-2xs text-muted-foreground">{f.label}</dt>
          <dd className="min-w-0 text-ui text-foreground">
            {f.link ? (
              <a
                href={f.value!.startsWith("http") ? f.value! : `https://${f.value}`}
                target="_blank" rel="noreferrer"
                className="flex items-center gap-1 truncate text-blue-600 dark:text-blue-300 hover:underline"
              >
                <span className="truncate">{f.value}</span>
                <TbExternalLink size={11} className="shrink-0" />
              </a>
            ) : (
              <span className="block truncate">{f.value}</span>
            )}
          </dd>
        </Fragment>
      ))}
    </dl>
  );
}

function FormField({
  label, value, onChange, required, type = "text",
}: { label: string; value: string; onChange: (v: string) => void; required?: boolean; type?: string }) {
  return (
    <label className="block">
      <span className="mb-1 block text-2xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <input
        required={required}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-border bg-card px-2 py-1.5 text-ui outline-none focus:ring-[3px] focus:ring-ring/20 focus:border-ring/60"
      />
    </label>
  );
}

function RawData({ raw }: { raw: Record<string, string> }) {
  const [open, setOpen] = useState(false);
  const entries = Object.entries(raw);
  return (
    <div className="rounded-lg border border-border">
      <button onClick={() => setOpen((o) => !o)} className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-muted/40">
        <span className="text-2xs font-semibold uppercase tracking-wider text-muted-foreground">
          All imported data ({entries.length} fields)
        </span>
        <TbChevronDown size={14} className={cn("text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="divide-y divide-border border-t border-border">
          {entries.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[38%_62%] gap-2 px-2.5 py-1.5 text-2xs">
              <span className="break-words text-muted-foreground">{k}</span>
              <span className="break-words text-foreground/85">{v}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
