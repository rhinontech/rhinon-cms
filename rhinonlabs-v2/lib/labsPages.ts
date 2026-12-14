/**
 * Service, solution and industry pages, read from the JSON files in data/labsPages/content.
 *
 * These replace the backend's /content/services, /content/solutions and /content/industries
 * endpoints: each function returns the same shape those endpoints returned, so the page
 * templates, menus, hubs and sitemap work unchanged. Server-only (reads the file system).
 *
 * One file per page: data/labsPages/content/<folder>/<slug>.json, where the file's `type`
 * ("service" | "solution" | "industry") and `category` decide where the page lives.
 * Optional per file: "status": "draft" hides the page; "updatedAt" feeds the sitemap.
 */
import fs from "fs";
import path from "path";
import menuFeatured from "@/data/labsPages/menuFeatured.json";
import sharedSettings from "@/data/labsPages/shared.json";
import type { SharedData } from "@/types/servicePage";

export type LabsPageKind = "service" | "solution" | "industry";

export interface LabsPageFile {
  type: LabsPageKind;
  category: string;
  slug: string;
  nav: string;
  menuGroup?: string | null;
  status?: "draft" | "published";
  updatedAt?: string;
  seo: Record<string, unknown>;
  hero: Record<string, unknown>;
  [section: string]: unknown;
}

/** Row shape of the old list endpoints (GET /content/services etc.). */
export interface LabsPageSummary {
  id: string;
  slug: string;
  category?: string;
  nav: string;
  menuGroup: string | null;
  showInMenu: boolean;
  seo: Record<string, unknown>;
  hero: Record<string, unknown>;
  updatedAt?: string;
}

const CONTENT_DIR = path.join(process.cwd(), "data", "labsPages", "content");

/** Top-level keys that describe the page rather than render as a section. */
const META_KEYS = new Set(["n", "type", "category", "slug", "nav", "menuGroup", "status", "updatedAt", "seo", "hero"]);

/** Defaults the service_pages table filled in for sections a file leaves out. */
const SERVICE_DEFAULTS: Record<string, unknown> = {
  metrics: [], answers: [], overview: null, workflow: null, offerings: null, edge: null, pilot: null,
  how: [], process: [], tech: [], afterLaunch: null, industries: [], matrix: null, pricing: null,
  models: [], faqs: [], relatedSlugs: [],
};

const MENU_TABLE: Record<LabsPageKind, keyof typeof menuFeatured> = {
  service: "service_pages",
  solution: "solution_pages",
  industry: "industry_pages",
};

let cache: LabsPageFile[] | null = null;

/** Every page file, sorted by path. Cached in production; re-read in dev so edits show on refresh. */
function allPages(): LabsPageFile[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const pages: LabsPageFile[] = [];
  for (const dir of fs.readdirSync(CONTENT_DIR).sort()) {
    const full = path.join(CONTENT_DIR, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const file of fs.readdirSync(full).sort()) {
      if (file.endsWith(".json")) pages.push(JSON.parse(fs.readFileSync(path.join(full, file), "utf8")) as LabsPageFile);
    }
  }
  cache = pages;
  return pages;
}

const isPublished = (page: LabsPageFile) => page.status !== "draft";

function showInMenu(page: LabsPageFile): boolean {
  return (menuFeatured[MENU_TABLE[page.type]] as string[]).includes(page.slug);
}

function sectionsOf(page: LabsPageFile): Record<string, unknown> {
  const sections: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(page)) if (!META_KEYS.has(key)) sections[key] = value;
  return sections;
}

/** Solution/industry templates read `capabilities` and `delivery`; derive them as the old seeder did. */
function withDerivedSections(page: LabsPageFile, sections: Record<string, unknown>): Record<string, unknown> {
  const offerings = page.offerings as { title: string; items: unknown[] } | undefined;
  if (offerings && !sections.capabilities) sections.capabilities = { title: offerings.title, items: offerings.items };
  if (page.type === "solution" && Array.isArray(page.process) && !sections.delivery) {
    sections.delivery = { title: "Delivery milestones", stages: page.process };
  }
  return sections;
}

function summarize(page: LabsPageFile): LabsPageSummary {
  return {
    id: `${page.type}:${page.category}:${page.slug}`,
    slug: page.slug,
    ...(page.type === "industry" ? {} : { category: page.category }),
    nav: page.nav,
    menuGroup: page.menuGroup ?? null,
    showInMenu: showInMenu(page),
    seo: page.seo,
    hero: page.hero,
    updatedAt: page.updatedAt,
  };
}

/** The full page object a template renders (summary fields + every section, flattened). */
function toPageData(page: LabsPageFile): Record<string, unknown> {
  const base = { ...summarize(page), status: "published" };
  if (page.type === "service") return { ...base, ...SERVICE_DEFAULTS, ...sectionsOf(page) };
  return { ...base, ...withDerivedSections(page, sectionsOf(page)) };
}

function findPage(kind: LabsPageKind, slug: string, category?: string): LabsPageFile | undefined {
  return allPages().find(
    (p) => p.type === kind && p.slug === slug && (category === undefined || p.category === category) && isPublished(p)
  );
}

/** Related links for a service page: other service pages named in its relatedSlugs. */
function relatedServices(relatedSlugs: string[]): SharedData["related"] {
  if (!relatedSlugs.length) return [];
  return allPages()
    .filter((p) => p.type === "service" && isPublished(p) && relatedSlugs.includes(p.slug))
    .map((p) => ({
      slug: p.slug,
      href: p.category === "ai-ml" ? `/${p.slug}` : `/services/${p.slug}`,
      title: p.nav || String(p.hero?.title ?? "") || p.slug,
    }));
}

function sharedFor(related: SharedData["related"] = []): SharedData {
  return { ...(sharedSettings as unknown as Omit<SharedData, "related">), related };
}

/** Published pages of one kind, optionally limited to a category (list endpoints' shape). */
export function listLabsPages(kind: LabsPageKind, category?: string): LabsPageSummary[] {
  return allPages()
    .filter((p) => p.type === kind && isPublished(p) && (category === undefined || p.category === category))
    .map(summarize);
}

/** One published page plus its shared data, or null (detail endpoints' shape). */
export function getLabsPage(
  kind: LabsPageKind,
  slug: string,
  category?: string
): { page: Record<string, unknown>; shared: SharedData } | null {
  const file = findPage(kind, slug, category);
  if (!file) return null;
  const page = toPageData(file);
  const related = kind === "service" ? relatedServices((page.relatedSlugs as string[]) ?? []) : [];
  return { page, shared: sharedFor(related) };
}
