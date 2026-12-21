/**
 * Image library for the Rhinon Labs website pages (services, solutions, industries).
 *
 * The pages themselves now live as JSON files in the site's repo (rhinonlabs-v2/data/labsPages).
 * This module only stores images in S3, filed by page and section, so an editor can upload one,
 * copy its public URL and paste it into the page's JSON by hand. Nothing here reads or writes
 * page content.
 *
 * Folders come from two places:
 *  - the JSON files: one page folder per file, one section folder per section of the page;
 *  - folders an editor creates: extra pages in a category, extra sections in any page. These
 *    are kept as empty marker objects in S3 next to the images, so they need no database and
 *    survive while empty.
 *
 * S3 layout (public `content/` prefix, namespaced per workspace like every other upload):
 *   content/<orgId>/labs-pages/<category>/<slug>/<section>/<name>-<id>.webp   image
 *   content/<orgId>/labs-pages/<category>/<slug>/.page.<screen>.<group>       created page
 *   content/<orgId>/labs-pages/<category>/<slug>/<section>/.folder            created section
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import sharp from "sharp";
import { currentOrganizationId } from "./tenantContext";
import { deleteObject, listObjects, publicUrl, uploadFileObject, uploadFixedObject, type StoredObject } from "./storage";

export type LabsPageKind = "service" | "solution" | "industry";

/** Admin screens, one per section of the website, each holding the pages that section shows. */
export type LibraryScreen = "services" | "solutions" | "industries" | "ai-platforms" | "hire-developers" | "technologies";

interface ScreenConfig {
  /** Folder (S3 path segment) for pages created on this screen. */
  category: string;
  /** Groups in the order the site lists them (the JSON files' menuGroup). */
  groups: string[];
  /** Which JSON pages belong to this screen. */
  has: (page: { type: LabsPageKind; category: string; menuGroup: string }) => boolean;
}

const isHealthcareIndustry = (p: { category: string; menuGroup: string }) => p.category === "healthcare" && p.menuGroup === "HEALTHCARE";

/**
 * Mirrors the site: Services, AI Solutions and Industries are its mega-menus (lib/navMenus.ts in
 * rhinonlabs-v2: healthcare pages grouped "HEALTHCARE" sit under Industries, the rest under AI
 * Solutions); AI Platforms, Hire Developers and Technologies are its directory hubs.
 */
export const SCREENS: Record<LibraryScreen, ScreenConfig> = {
  services: {
    category: "services",
    groups: ["AI DEVELOPMENT", "PRODUCT ENGINEERING", "AI, INTERNAL SYSTEMS & SUPPORT", "CATEGORY LANDING PAGES"],
    has: (p) => p.type === "service",
  },
  solutions: {
    category: "solutions",
    groups: ["BUSINESS AUTOMATION", "PRODUCT TYPES", "HEALTHCARE & REGULATED", "HR & OPERATIONS", "REGIONAL (FOOTER ONLY)"],
    has: (p) => p.type === "solution" && ["solutions", "ai-ml", "healthcare", "regional"].includes(p.category) && !isHealthcareIndustry(p),
  },
  industries: {
    category: "industries",
    groups: ["HEALTHCARE", "COMMERCE & OPERATIONS", "FINANCE & CONSUMER"],
    has: (p) => p.type === "industry" || isHealthcareIndustry(p),
  },
  "ai-platforms": {
    category: "ai-platforms",
    groups: ["AI MODELS", "FRAMEWORKS & AGENTS", "DATA & INFRASTRUCTURE"],
    has: (p) => p.category === "ai-platforms",
  },
  "hire-developers": {
    category: "hire-developers",
    groups: ["BACKEND", "FRONTEND", "MOBILE & ECOMMERCE", "TEAMS & AI"],
    has: (p) => p.category === "hire-developers",
  },
  technologies: {
    category: "technologies",
    groups: ["TECHNOLOGIES"],
    has: (p) => p.category === "technologies",
  },
};
export const LIBRARY_SCREENS = Object.keys(SCREENS) as LibraryScreen[];

export interface PageSection {
  key: string;
  label: string;
  /** Created in the admin, not a section of the page's JSON. */
  custom?: boolean;
}

export interface PageFolder {
  /** Admin screen (site section) the page is listed under. */
  screen: LibraryScreen;
  /** Group within the screen: the JSON file's menuGroup, as the site names it. */
  group: string;
  /** Folder the page lives under in S3: its category, or "industries" for industry pages. */
  category: string;
  slug: string;
  nav: string;
  sections: PageSection[];
  /** Created in the admin, not a JSON page. */
  custom?: boolean;
  imageCount: number;
}

export interface PageImage {
  key: string;
  url: string;
  name: string;
  size: number;
  uploadedAt: string | null;
}

/** A refusal the route turns into an HTTP status, e.g. a duplicate folder name. */
export class FolderError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/**
 * The site's copy is the source of truth; the backend's copy is the fallback (same files,
 * seeded from it). Both paths resolve from src/services and dist/services alike.
 */
const CONTENT_DIRS = [
  path.resolve(__dirname, "../../../../rhinonlabs-v2/data/labsPages/content"),
  path.resolve(__dirname, "../../src/config/labsPages/content"),
];

/** Section folders, in the order the page template renders them. */
const SECTIONS: PageSection[] = [
  { key: "seo", label: "SEO & social image" },
  { key: "hero", label: "Hero" },
  { key: "answers", label: "Answers" },
  { key: "overview", label: "Overview" },
  { key: "offerings", label: "Offerings" },
  { key: "edge", label: "Edge" },
  { key: "workflow", label: "Workflow" },
  { key: "process", label: "Process" },
  { key: "tech", label: "Tech stack" },
  { key: "industries", label: "Industries" },
  { key: "matrix", label: "Comparison table" },
  { key: "rulesAndStandards", label: "Rules & standards" },
  { key: "pricing", label: "Pricing" },
  { key: "models", label: "Engagement models" },
  { key: "faqs", label: "FAQs" },
  { key: "finalCta", label: "Final CTA" },
];
/** Every page gets these folders even when its JSON has no such key yet. */
const ALWAYS = new Set(["seo", "hero"]);

/** `.page.<screen>.<group as folder name>`, e.g. `.page.services.product-engineering`. */
const PAGE_MARKER = /^\.page\.([a-z-]+)\.([a-z0-9-]+)$/;
const SECTION_MARKER = ".folder";
const isMarker = (name: string) => name.startsWith(".");

/** Any image or video format is accepted; images are re-encoded to WebP when sharp can read them. */
export const MAX_IMAGE_MB = 50;
export const MAX_VIDEO_MB = 1024;
export type MediaKind = "image" | "video";
export const mediaKind = (mimetype: string): MediaKind | null =>
  mimetype.startsWith("image/") ? "image" : mimetype.startsWith("video/") ? "video" : null;
/** Kept as uploaded: animation (GIF) or vectors (SVG) would be lost by re-encoding. */
const KEEP_AS_IS = new Set(["image/gif", "image/svg+xml"]);
/** Wide enough for full-bleed hero images; anything larger is scaled down. */
const MAX_WIDTH = 2400;

const pageId = (category: string, slug: string) => `${category}/${slug}`;

/** Folder name from what the editor typed: "Team Photos (2)" → "team-photos-2". */
export function toFolderName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 60).replace(/-+$/, "");
}

/** Display name for a created folder: "team-photos-2" → "Team photos 2". */
const humanize = (key: string) => key.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function contentDir(): string {
  const dir = CONTENT_DIRS.find((d) => fs.existsSync(d));
  if (!dir) throw new Error("Rhinon Labs page files not found");
  return dir;
}

/** Pages and their sections as the JSON files define them. */
function jsonPages(): Omit<PageFolder, "imageCount">[] {
  const root = contentDir();
  const pages: Omit<PageFolder, "imageCount">[] = [];
  for (const dir of fs.readdirSync(root).sort()) {
    const full = path.join(root, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const file of fs.readdirSync(full).sort()) {
      if (!file.endsWith(".json")) continue;
      const page = JSON.parse(fs.readFileSync(path.join(full, file), "utf8")) as Record<string, unknown>;
      if (typeof page.slug !== "string") continue;
      const type = page.type as LabsPageKind;
      const category = type === "industry" ? "industries" : String(page.category);
      const group = typeof page.menuGroup === "string" && page.menuGroup.trim() ? page.menuGroup.trim() : "MORE";
      const screen = LIBRARY_SCREENS.find((s) => SCREENS[s].has({ type, category, menuGroup: group }));
      if (!screen) continue;
      pages.push({
        screen,
        group,
        category,
        slug: page.slug,
        nav: typeof page.nav === "string" ? page.nav : page.slug,
        sections: SECTIONS.filter((s) => ALWAYS.has(s.key) || page[s.key] !== undefined),
      });
    }
  }
  return pages;
}

/** Root of this workspace's page images. */
function rootPrefix(): string {
  const orgId = currentOrganizationId();
  return orgId ? `content/${orgId}/labs-pages/` : "content/labs-pages/";
}

const toImage = (o: StoredObject): PageImage => ({
  key: o.key,
  url: publicUrl(o.key),
  name: o.key.slice(o.key.lastIndexOf("/") + 1),
  size: o.size,
  uploadedAt: o.lastModified,
});

/**
 * Every page folder (JSON pages + created pages) with its sections (JSON sections + created
 * ones) and image count, from one S3 listing of the library.
 */
export async function listPageFolders(screen?: LibraryScreen): Promise<PageFolder[]> {
  const root = rootPrefix();
  const createdPages: Omit<PageFolder, "imageCount">[] = [];
  const extraSections = new Map<string, Set<string>>();
  const counts = new Map<string, number>();

  for (const o of await listObjects(root)) {
    const parts = o.key.slice(root.length).split("/");
    const [category, slug] = parts;
    if (!category || !slug) continue;
    const id = pageId(category, slug);
    if (parts.length === 3) {
      const marker = PAGE_MARKER.exec(parts[2]);
      const markerScreen = marker?.[1] as LibraryScreen | undefined;
      if (markerScreen && SCREENS[markerScreen]) {
        const group = SCREENS[markerScreen].groups.find((g) => toFolderName(g) === marker![2]) ?? marker![2].replace(/-/g, " ").toUpperCase();
        createdPages.push({ screen: markerScreen, group, category, slug, nav: humanize(slug), sections: [], custom: true });
      }
    } else if (parts.length === 4 && parts[2]) {
      if (!extraSections.has(id)) extraSections.set(id, new Set());
      extraSections.get(id)!.add(parts[2]);
      if (!isMarker(parts[3])) counts.set(id, (counts.get(id) ?? 0) + 1);
    }
  }

  const fromJson = jsonPages();
  const known = new Set(fromJson.map((p) => pageId(p.category, p.slug)));
  const all = [...fromJson, ...createdPages.filter((p) => !known.has(pageId(p.category, p.slug)))];

  return all
    .filter((p) => !screen || p.screen === screen)
    .map((p) => {
      const id = pageId(p.category, p.slug);
      const have = new Set(p.sections.map((s) => s.key));
      const added = [...(extraSections.get(id) ?? [])]
        .filter((key) => !have.has(key))
        .sort()
        .map((key) => ({ key, label: humanize(key), custom: true }));
      return { ...p, sections: [...p.sections, ...added], imageCount: counts.get(id) ?? 0 };
    });
}

async function findFolder(category: string, slug: string): Promise<PageFolder | undefined> {
  return (await listPageFolders()).find((f) => f.category === category && f.slug === slug);
}

/** A page's images grouped by section key, newest first. Null when the page does not exist. */
export async function listPageImages(category: string, slug: string): Promise<Record<string, PageImage[]> | null> {
  const folder = await findFolder(category, slug);
  if (!folder) return null;
  const prefix = `${rootPrefix()}${category}/${slug}/`;
  const bySection: Record<string, PageImage[]> = Object.fromEntries(folder.sections.map((s) => [s.key, []]));
  for (const o of await listObjects(prefix)) {
    const [section, name] = o.key.slice(prefix.length).split("/");
    if (!section || !name || isMarker(name)) continue;
    (bySection[section] ??= []).push(toImage(o));
  }
  for (const list of Object.values(bySection)) list.sort((a, b) => (b.uploadedAt ?? "").localeCompare(a.uploadedAt ?? ""));
  return bySection;
}

/** Readable, URL-safe file name: "Hero Banner (1).PNG" → "hero-banner-1". */
function baseName(original: string): string {
  return toFolderName(path.basename(original, path.extname(original))) || "image";
}

/**
 * Stores images in a page's section folder and returns them. Still images become WebP
 * (max 2400px wide); GIFs are kept as uploaded so animation survives.
 */
export async function uploadPageImages(
  category: string,
  slug: string,
  section: string,
  files: { path: string; originalname: string; mimetype: string; size: number }[]
): Promise<PageImage[]> {
  const folder = await findFolder(category, slug);
  if (!folder || !folder.sections.some((s) => s.key === section)) throw new FolderError(404, "Page or section not found");

  const saved: PageImage[] = [];
  for (const file of files) {
    const id = crypto.randomBytes(4).toString("hex");
    const original = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, "") || "";
    const keyFor = (ext: string) => `${rootPrefix()}${category}/${slug}/${section}/${baseName(file.originalname)}-${id}${ext}`;
    let key: string;
    let size = file.size;
    let webp: Buffer | null = null;
    if (mediaKind(file.mimetype) === "image" && !KEEP_AS_IS.has(file.mimetype)) {
      // Formats sharp can't decode (e.g. some HEIC/RAW) fall through and are stored as uploaded.
      webp = await sharp(file.path).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 85 }).toBuffer().catch(() => null);
    }
    if (webp) {
      key = keyFor(".webp");
      size = webp.length;
      await uploadFixedObject(key, webp, "image/webp");
    } else {
      key = keyFor(original);
      await uploadFileObject(key, file.path, file.mimetype, file.size);
    }
    saved.push({ key, url: publicUrl(key), name: key.slice(key.lastIndexOf("/") + 1), size, uploadedAt: new Date().toISOString() });
  }
  return saved;
}

/** Creates an empty page folder in a category of the given screen. */
export async function createPageFolder(screen: LibraryScreen, group: string, name: string): Promise<PageFolder> {
  const pages = await listPageFolders();
  if (!screenGroups(screen, pages).includes(group)) throw new FolderError(400, "Unknown group");
  const slug = toFolderName(name);
  if (!slug) throw new FolderError(400, "Give the page a name with letters or numbers");
  const { category } = SCREENS[screen];
  if (pages.some((p) => p.category === category && p.slug === slug)) {
    throw new FolderError(409, `A page named "${slug}" already exists`);
  }
  await uploadFixedObject(`${rootPrefix()}${category}/${slug}/.page.${screen}.${toFolderName(group)}`, Buffer.alloc(0), "application/x-directory");
  return { screen, group, category, slug, nav: humanize(slug), sections: [], custom: true, imageCount: 0 };
}

/** A screen's groups: the site's order first, then any other menuGroup its pages use. */
export function screenGroups(screen: LibraryScreen, pages: PageFolder[]): string[] {
  const known = SCREENS[screen].groups;
  const extra = [...new Set(pages.filter((p) => p.screen === screen).map((p) => p.group))].filter((g) => !known.includes(g)).sort();
  return [...known, ...extra];
}

/** Creates an empty section folder inside any page (JSON or created). */
export async function createSectionFolder(category: string, slug: string, name: string): Promise<PageSection> {
  const folder = await findFolder(category, slug);
  if (!folder) throw new FolderError(404, "Page not found");
  const key = toFolderName(name);
  if (!key) throw new FolderError(400, "Give the folder a name with letters or numbers");
  if (folder.sections.some((s) => s.key.toLowerCase() === key)) throw new FolderError(409, `This page already has a "${key}" folder`);
  await uploadFixedObject(`${rootPrefix()}${category}/${slug}/${key}/${SECTION_MARKER}`, Buffer.alloc(0), "application/x-directory");
  return { key, label: humanize(key), custom: true };
}

/**
 * Removes a folder that was created in the admin (never a JSON page or section), and only
 * while it holds no images, so no URL already pasted into a page can break.
 */
export async function deleteCreatedFolder(category: string, slug: string, section?: string): Promise<void> {
  const folder = await findFolder(category, slug);
  if (!folder) throw new FolderError(404, "Folder not found");
  if (section) {
    const target = folder.sections.find((s) => s.key === section);
    if (!target) throw new FolderError(404, "Folder not found");
    if (!target.custom) throw new FolderError(400, "Folders that come from the page's JSON cannot be deleted");
  } else if (!folder.custom) {
    throw new FolderError(400, "Pages that come from the website's JSON cannot be deleted");
  }
  const prefix = `${rootPrefix()}${category}/${slug}/${section ? `${section}/` : ""}`;
  const objects = await listObjects(prefix);
  if (objects.some((o) => !isMarker(o.key.slice(o.key.lastIndexOf("/") + 1)))) {
    throw new FolderError(409, "Delete the images in this folder first");
  }
  for (const o of objects) await deleteObject(o.key);
}

/** Deletes an image, but only one inside this workspace's page library. */
export async function deletePageImage(key: string): Promise<boolean> {
  const root = rootPrefix();
  if (!key.startsWith(root) || key.includes("..")) return false;
  const [category, slug, section, name, extra] = key.slice(root.length).split("/");
  if (!category || !slug || !section || !name || extra !== undefined || isMarker(name)) return false;
  await deleteObject(key);
  return true;
}
