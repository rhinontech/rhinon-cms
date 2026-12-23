"use client";

/**
 * Image library for the Rhinon Labs website pages.
 *
 * The pages are JSON files in the site's repo now, so there is nothing to edit here: pick a
 * page, open a section folder, upload, copy the URL and paste it into that page's JSON.
 * Each screen is one section of the site (Services, AI Solutions, Industries, AI Platforms, Hire
 * Developers, Technologies). Folders mirror it: group (the JSON's menuGroup, named and ordered as
 * on the site) → page → section, in the order the page renders them. Editors can add their own
 * pages (in a group) and section folders (in any page); those are marked "custom" and can be
 * deleted again while empty.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import {
  TbCheck, TbChevronDown, TbChevronRight, TbCopy, TbExternalLink, TbFolder, TbFolderOpen, TbFolderPlus,
  TbLoader, TbPhoto, TbPlus, TbRefresh, TbSearch, TbTrash, TbUpload,
} from "react-icons/tb";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { apiFetch, apiUploadMany } from "@/lib/api";
import { SubNavToggle } from "@/components/Admin/Common/CollapsibleSubNav/CollapsibleSubNav";
import { confirmDialog, promptDialog } from "@/components/ui/dialogs";
import { Panel, inputClass } from "../PageEditor/PageEditorUi";

/** Matches the backend's LibraryScreen: one per section of the website. */
export type LibraryScreen = "services" | "solutions" | "industries" | "ai-platforms" | "hire-developers" | "technologies";

interface PageSection {
  key: string;
  label: string;
  custom?: boolean;
}

interface PageFolder {
  screen: LibraryScreen;
  /** The JSON file's menuGroup, as the site names it. */
  group: string;
  /** S3 folder of the page (with slug, identifies it). */
  category: string;
  slug: string;
  nav: string;
  sections: PageSection[];
  custom?: boolean;
  imageCount: number;
}

interface PageImage {
  key: string;
  url: string;
  name: string;
  size: number;
  uploadedAt: string | null;
}

const ACCEPT = "image/*,video/*";
// Same caps the backend enforces (routes/pageImages.ts).
const MAX_IMAGE_MB = 50;
const MAX_VIDEO_MB = 1024;
const isVideoName = (name: string) => /\.(mp4|webm|mov|m4v|mkv|avi|ogv|3gp|wmv|flv|mpe?g)$/i.test(name);
const pageId = (p: Pick<PageFolder, "category" | "slug">) => `${p.category}/${p.slug}`;
const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

function CustomBadge() {
  return <span className="shrink-0 rounded bg-amber-100 px-1 text-2xs font-medium text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">custom</span>;
}

export function PageImageLibrary({ screen, title }: { screen: LibraryScreen; title: string }) {
  const [pages, setPages] = useState<PageFolder[]>([]);
  const [groupOrder, setGroupOrder] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);

  const loadPages = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<{ pages: PageFolder[]; groups: string[] }>(`/content/page-images?screen=${screen}`);
      setPages(data.pages);
      setGroupOrder(data.groups ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load pages");
    } finally {
      setLoading(false);
    }
  }, [screen]);

  useEffect(() => {
    loadPages();
  }, [loadPages]);

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, PageFolder[]>();
    // Groups in the site's order; every group shows (even empty) so a page can be created in it.
    if (!q) for (const g of groupOrder) map.set(g, []);
    for (const p of pages) {
      if (q && !p.nav.toLowerCase().includes(q) && !p.slug.includes(q)) continue;
      map.set(p.group, [...(map.get(p.group) ?? []), p]);
    }
    const rank = (g: string) => (groupOrder.includes(g) ? groupOrder.indexOf(g) : groupOrder.length);
    return [...map.entries()]
      .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
      .map(([group, items]) => ({ group, items: items.sort((a, b) => a.nav.localeCompare(b.nav)) }));
  }, [pages, groupOrder, query]);

  const current = pages.find((p) => pageId(p) === selected) ?? null;

  const updatePage = (id: string, patch: (p: PageFolder) => PageFolder) =>
    setPages((list) => list.map((p) => (pageId(p) === id ? patch(p) : p)));

  const toggleGroup = (group: string) =>
    setCollapsed((s) => {
      const next = new Set(s);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });

  const createPage = async (group: string) => {
    const name = await promptDialog({
      title: `New page in ${group}`,
      description: "A folder for images that are not tied to an existing page. Its folder name is made from what you type.",
      placeholder: "e.g. Fintech landing page",
      confirmText: "Create page",
    });
    if (!name?.trim()) return;
    try {
      const { page } = await apiFetch<{ page: PageFolder }>("/content/page-images/folders/page", {
        method: "POST",
        body: JSON.stringify({ screen, group, name: name.trim() }),
      });
      setPages((list) => [...list, page]);
      setCollapsed((s) => { const next = new Set(s); next.delete(group); return next; });
      setSelected(pageId(page));
      toast.success(`Created ${page.nav}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create the page");
    }
  };

  const pageDeleted = (id: string) => {
    setPages((list) => list.filter((p) => pageId(p) !== id));
    setSelected(null);
  };

  return (
    <Panel>
      <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b px-4">
        <div className="flex min-w-0 items-center gap-3">
          <SubNavToggle />
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold tracking-tight text-foreground">{title} images</h1>
            <p className="truncate text-xs text-muted-foreground">
              Upload images for each page and section, then copy the URL into the page&apos;s JSON file on the website.
            </p>
          </div>
        </div>
        <button
          onClick={loadPages}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted"
        >
          <TbRefresh size={14} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <TbLoader size={22} className="animate-spin text-muted-foreground" />
        </div>
      ) : error ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-sm">
          <p className="text-red-600 dark:text-red-300">{error}</p>
          <button onClick={loadPages} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
            Try again
          </button>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1">
          {/* Page tree */}
          <aside className="flex w-72 shrink-0 flex-col border-r">
            <div className="border-b p-3">
              <div className="relative">
                <TbSearch size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${pages.length} pages`} className={cn(inputClass, "pl-8")} />
              </div>
            </div>
            <div className="flex-1 overflow-auto p-2">
              {groups.length === 0 ? (
                <p className="px-2 py-6 text-center text-xs text-muted-foreground">{pages.length ? "No pages match your search." : "No pages found."}</p>
              ) : (
                groups.map(({ group, items }) => {
                  const open = !collapsed.has(group) || query.trim() !== "";
                  return (
                    <div key={group} className="mb-1">
                      <div className="group flex items-center rounded-md hover:bg-muted">
                        <button
                          onClick={() => toggleGroup(group)}
                          className="flex min-w-0 flex-1 items-center gap-1.5 px-2 py-1.5 text-left text-2xs font-semibold tracking-widest text-muted-foreground"
                          title={group}
                        >
                          {open ? <TbChevronDown size={13} className="shrink-0" /> : <TbChevronRight size={13} className="shrink-0" />}
                          <span className="truncate">{group}</span>
                          <span className="ml-auto shrink-0 font-normal tracking-normal">{items.length}</span>
                        </button>
                        <button
                          onClick={() => createPage(group)}
                          className="mr-1 shrink-0 rounded p-1 text-muted-foreground hover:bg-background hover:text-primary"
                          title={`New page in ${group}`}
                        >
                          <TbPlus size={14} />
                        </button>
                      </div>
                      {open && items.length === 0 && (
                        <p className="py-1.5 pl-7 pr-2 text-xs text-muted-foreground">No pages yet.</p>
                      )}
                      {open &&
                        items.map((p) => {
                          const active = pageId(p) === selected;
                          return (
                            <button
                              key={pageId(p)}
                              onClick={() => setSelected(pageId(p))}
                              className={cn(
                                "flex w-full items-center gap-2 rounded-md py-1.5 pl-6 pr-2 text-left text-sm",
                                active ? "bg-primary/10 font-medium text-primary" : "text-foreground/85 hover:bg-muted"
                              )}
                            >
                              {active ? <TbFolderOpen size={16} className="shrink-0" /> : <TbFolder size={16} className="shrink-0 text-muted-foreground" />}
                              <span className="truncate">{p.nav}</span>
                              {p.custom && <CustomBadge />}
                              {p.imageCount > 0 && (
                                <span className="ml-auto shrink-0 rounded-full bg-muted px-1.5 text-2xs text-muted-foreground">{p.imageCount}</span>
                              )}
                            </button>
                          );
                        })}
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          {/* Selected page */}
          <section className="min-w-0 flex-1 overflow-auto">
            {current ? (
              <PageFolderView
                key={pageId(current)}
                page={current}
                onCountChange={(d) => updatePage(pageId(current), (p) => ({ ...p, imageCount: Math.max(0, p.imageCount + d) }))}
                onSectionsChange={(sections) => updatePage(pageId(current), (p) => ({ ...p, sections }))}
                onDeleted={() => pageDeleted(pageId(current))}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 p-8 text-center text-sm text-muted-foreground">
                <TbFolder size={32} className="text-muted-foreground/60" />
                Pick a page on the left to see its section folders, or use + next to a group to add a page.
              </div>
            )}
          </section>
        </div>
      )}
    </Panel>
  );
}

function PageFolderView({
  page, onCountChange, onSectionsChange, onDeleted,
}: {
  page: PageFolder;
  onCountChange: (delta: number) => void;
  onSectionsChange: (sections: PageSection[]) => void;
  onDeleted: () => void;
}) {
  const [images, setImages] = useState<Record<string, PageImage[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiFetch<{ sections: Record<string, PageImage[]> }>(`/content/page-images/${page.category}/${page.slug}`);
      setImages(data.sections);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load images");
    } finally {
      setLoading(false);
    }
  }, [page.category, page.slug]);

  useEffect(() => {
    load();
  }, [load]);

  const added = (section: string, list: PageImage[]) => {
    setImages((all) => ({ ...all, [section]: [...list, ...(all[section] ?? [])] }));
    onCountChange(list.length);
  };
  const removed = (section: string, key: string) => {
    setImages((all) => ({ ...all, [section]: (all[section] ?? []).filter((i) => i.key !== key) }));
    onCountChange(-1);
  };

  const createSection = async () => {
    const name = await promptDialog({
      title: `New folder in ${page.nav}`,
      description: "For images of a section or component this page does not list yet.",
      placeholder: "e.g. Team photos",
      confirmText: "Create folder",
    });
    if (!name?.trim()) return;
    setBusy(true);
    try {
      const { section } = await apiFetch<{ section: PageSection }>("/content/page-images/folders/section", {
        method: "POST",
        body: JSON.stringify({ category: page.category, slug: page.slug, name: name.trim() }),
      });
      onSectionsChange([...page.sections, section]);
      setImages((all) => ({ ...all, [section.key]: [] }));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not create the folder");
    } finally {
      setBusy(false);
    }
  };

  const deleteSection = async (section: PageSection) => {
    if (!(await confirmDialog({ title: `Delete the "${section.label}" folder?`, confirmText: "Delete", destructive: true }))) return;
    try {
      await apiFetch(`/content/page-images/folders?category=${page.category}&slug=${page.slug}&section=${encodeURIComponent(section.key)}`, { method: "DELETE" });
      onSectionsChange(page.sections.filter((s) => s.key !== section.key));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not delete the folder");
    }
  };

  const deletePage = async () => {
    if (!(await confirmDialog({ title: `Delete the "${page.nav}" page folder?`, description: "Its empty section folders are removed with it.", confirmText: "Delete", destructive: true }))) return;
    setBusy(true);
    try {
      await apiFetch(`/content/page-images/folders?category=${page.category}&slug=${page.slug}`, { method: "DELETE" });
      onDeleted();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not delete the page");
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4 p-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">
            {page.group} / <span className="font-mono">{page.slug}</span>
          </p>
          <h2 className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground">
            {page.nav} {page.custom && <CustomBadge />}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          {page.custom && page.imageCount === 0 && (
            <button
              onClick={deletePage}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-60 dark:hover:bg-red-400/10"
            >
              <TbTrash size={14} /> Delete page
            </button>
          )}
          <button
            onClick={createSection}
            disabled={busy || loading}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted disabled:opacity-60"
          >
            <TbFolderPlus size={14} /> New folder
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <TbLoader size={22} className="animate-spin text-muted-foreground" />
        </div>
      ) : error ? (
        <div className="flex flex-col items-center gap-3 py-16 text-sm">
          <p className="text-red-600 dark:text-red-300">{error}</p>
          <button onClick={load} className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted">
            Try again
          </button>
        </div>
      ) : page.sections.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
          <TbFolderPlus size={26} className="text-muted-foreground/60" />
          This page has no folders yet. Use New folder to add one.
        </div>
      ) : (
        page.sections.map((section) => (
          <SectionFolder
            key={section.key}
            page={page}
            section={section}
            images={images[section.key] ?? []}
            onAdded={(list) => added(section.key, list)}
            onRemoved={(key) => removed(section.key, key)}
            onDelete={() => deleteSection(section)}
          />
        ))
      )}
    </div>
  );
}

function SectionFolder({
  page, section, images, onAdded, onRemoved, onDelete,
}: {
  page: PageFolder;
  section: PageSection;
  images: PageImage[];
  onAdded: (list: PageImage[]) => void;
  onRemoved: (key: string) => void;
  onDelete: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const upload = async (files: File[]) => {
    const media = files.filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"));
    if (media.length < files.length) toast.error("Only images or videos can be uploaded");
    const valid = media.filter((f) => f.size <= (f.type.startsWith("video/") ? MAX_VIDEO_MB : MAX_IMAGE_MB) * 1024 * 1024);
    if (valid.length < media.length) toast.error(`Images must be under ${MAX_IMAGE_MB} MB and videos under ${MAX_VIDEO_MB / 1024} GB`);
    if (!valid.length) return;
    setUploading(true);
    try {
      const { images: saved } = await apiUploadMany<{ images: PageImage[] }>(
        `/content/page-images/${page.category}/${page.slug}/${section.key}`,
        valid,
        "images"
      );
      onAdded(saved);
      toast.success(`${saved.length} file${saved.length === 1 ? "" : "s"} uploaded to ${section.label}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (!uploading) upload(Array.from(e.dataTransfer.files));
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={cn("rounded-xl border bg-card transition-colors", dragging ? "border-primary bg-primary/5" : "border-border")}
    >
      <div className="flex items-center gap-2 border-b px-4 py-2.5">
        <TbFolder size={17} className="shrink-0 text-amber-500" />
        <span className="text-sm font-semibold text-foreground">{section.label}</span>
        <code className="rounded bg-muted px-1.5 text-2xs text-muted-foreground">{section.key}</code>
        {section.custom && <CustomBadge />}
        <span className="text-xs text-muted-foreground">· {images.length} image{images.length === 1 ? "" : "s"}</span>
        <input ref={inputRef} type="file" accept={ACCEPT} multiple hidden onChange={(e) => upload(Array.from(e.target.files ?? []))} />
        <div className="ml-auto flex items-center gap-1.5">
          {section.custom && images.length === 0 && (
            <button onClick={onDelete} className="rounded-lg p-1.5 text-muted-foreground hover:text-red-600" title="Delete folder">
              <TbTrash size={15} />
            </button>
          )}
          <button
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {uploading ? <TbLoader size={14} className="animate-spin" /> : <TbUpload size={14} />}
            {uploading ? "Uploading…" : "Upload"}
          </button>
        </div>
      </div>

      {images.length === 0 ? (
        <div className="flex items-center justify-center gap-2 px-4 py-6 text-xs text-muted-foreground">
          <TbPhoto size={16} /> No files yet. Drop images or videos here, or click Upload.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
          {images.map((img) => (
            <ImageCard key={img.key} image={img} onRemoved={() => onRemoved(img.key)} />
          ))}
        </div>
      )}
    </div>
  );
}

function ImageCard({ image, onRemoved }: { image: PageImage; onRemoved: () => void }) {
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(image.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Could not copy. Select the URL and copy it by hand.");
    }
  };

  const remove = async () => {
    const ok = await confirmDialog({
      title: "Delete this image?",
      description: `${image.name} is removed from storage. Any page JSON that still uses its URL will show a broken image.`,
      confirmText: "Delete",
      destructive: true,
    });
    if (!ok) return;
    setDeleting(true);
    try {
      await apiFetch(`/content/page-images?key=${encodeURIComponent(image.key)}`, { method: "DELETE" });
      onRemoved();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
      setDeleting(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <a href={image.url} target="_blank" rel="noreferrer" className="block bg-muted/40">
        {isVideoName(image.name) ? (
          <video src={image.url} muted playsInline preload="metadata" className="aspect-video w-full object-contain" />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.url} alt={image.name} loading="lazy" className="aspect-video w-full object-contain" />
        )}
      </a>
      <div className="space-y-2 p-2.5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-medium text-foreground" title={image.name}>{image.name}</span>
          <span className="shrink-0 text-muted-foreground">{formatSize(image.size)}</span>
        </div>
        <input readOnly value={image.url} onFocus={(e) => e.currentTarget.select()} className={cn(inputClass, "font-mono text-2xs")} />
        <div className="flex items-center gap-1.5">
          <button
            onClick={copy}
            className={cn(
              "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium",
              copied ? "bg-emerald-600 text-white" : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {copied ? <TbCheck size={14} /> : <TbCopy size={14} />} {copied ? "Copied" : "Copy URL"}
          </button>
          <a href={image.url} target="_blank" rel="noreferrer" className="rounded-lg border border-border p-1.5 text-muted-foreground hover:bg-muted" title="Open">
            <TbExternalLink size={15} />
          </a>
          <button onClick={remove} disabled={deleting} className="rounded-lg border border-border p-1.5 text-muted-foreground hover:text-red-600 disabled:opacity-50" title="Delete">
            {deleting ? <TbLoader size={15} className="animate-spin" /> : <TbTrash size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
}
