import { MEGA_MENUS, type MegaMenuConfig, type NavColumn, type NavLinkItem } from "@/data/navData";

import { contentPagePath } from "@/lib/contentPaths";
import { listLabsPages, type LabsPageKind } from "@/lib/labsPages";

// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.rhinontech.in";

/** Menus whose links come from the CMS; anything else in MEGA_MENUS stays hand-written. */
type CmsMenuId = "services" | "solutions" | "industries";

interface PublishedPage {
  slug: string;
  category?: string;
  nav: string;
  /** Chosen in the admin editor; matches one of the menu's column titles in navData. */
  menuGroup?: string | null;
  /** Featured in the mega-menu; everything else stays on the hub pages. */
  showInMenu?: boolean;
}

/** Items per column; the rest are reached through "See all" and the hubs. */
const MAX_PER_COLUMN = 6;

/** Category landing pages are column headings, not menu items. */
const CATEGORY_GROUP = "CATEGORY LANDING PAGES";

export const groupAnchor = (title: string) =>
  title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Where each column heading points (category landing page); "See all" goes to the hub list. */
const COLUMN_LINKS: Record<string, string> = {
  "AI DEVELOPMENT": "/services/ai-automation",
  "PRODUCT ENGINEERING": "/services/product-development",
  "AI, INTERNAL SYSTEMS & SUPPORT": "/services/internal-systems",
};

/** Column for pages with no (or an unknown) menu group, so nothing silently disappears. */
const UNGROUPED_TITLE = "MORE";

const LIST_KIND: Record<string, LabsPageKind> = { services: "service", solutions: "solution", industries: "industry" };

// Menus now list the JSON pages in data/labsPages (see lib/labsPages.ts); the old backend call is kept commented out.
async function fetchPublished(path: string, key: string): Promise<PublishedPage[]> {
  // try {
  //   const res = await fetch(`${API_BASE}/content/${path}`, {
  //     next: { revalidate: 60, tags: ["content", "nav-menus"] },
  //   });
  //   if (!res.ok) return [];
  //   const data = await res.json();
  //   const rows: unknown = data?.[key];
  //   if (!Array.isArray(rows)) return [];
  //   return rows.filter((r): r is PublishedPage => typeof r?.slug === "string" && typeof r?.nav === "string");
  // } catch {
  //   return [];
  // }
  void key;
  return listLabsPages(LIST_KIND[path]);
}

/**
 * One column per menu group, in the order the groups are listed in navData
 * (e.g. AI Development, Product Engineering, ...). Empty groups are skipped;
 * ungrouped pages land in a trailing "More" column.
 */
function toColumns(
  pages: PublishedPage[],
  groupOrder: string[],
  fallbackCategory: CmsMenuId,
  hubHref: string,
  limit = MAX_PER_COLUMN
): NavColumn[] {
  const byGroup = new Map<string, PublishedPage[]>();
  for (const page of pages) {
    const wanted = (page.menuGroup || "").trim().toUpperCase();
    if (wanted === CATEGORY_GROUP) continue;
    const group = groupOrder.includes(wanted) ? wanted : UNGROUPED_TITLE;
    byGroup.set(group, [...(byGroup.get(group) ?? []), page]);
  }
  return [...groupOrder, UNGROUPED_TITLE]
    .filter((title) => byGroup.has(title))
    .map((title) => {
      const all = byGroup.get(title)!;
      // Featured pages first; if none are flagged yet, fall back to A-Z so the column is never empty.
      const featured = limit === Infinity ? [] : all.filter((p) => p.showInMenu);
      const shown = [...(featured.length ? featured : all)]
        .sort((a, b) => a.nav.localeCompare(b.nav))
        .slice(0, limit);
      const listHref = `${hubHref}#${groupAnchor(title)}`;
      const href = COLUMN_LINKS[title] ?? listHref;
      const items: NavLinkItem[] = shown.map((page) => ({
        label: page.nav,
        href: contentPagePath(page.category ?? fallbackCategory, page.slug),
      }));
      if (all.length > shown.length) items.push({ label: `See all ${all.length} →`, href: listHref });
      return { title, href, items };
    });
}

/** Header menus with Services / Solutions / Industries built from what is published right now. */
async function buildColumns(limit: number): Promise<Record<CmsMenuId, NavColumn[]>> {
  const [services, solutions, industries] = await Promise.all([
    fetchPublished("services", "services"),
    fetchPublished("solutions", "solutions"),
    fetchPublished("industries", "industries"),
  ]);

  const groupOrder = (id: CmsMenuId) =>
    (MEGA_MENUS.find((m) => m.id === id)?.columns ?? []).map((c) => c.title.toUpperCase());

  const serviceSlugs = new Set(services.map(({ slug }) => slug));
  const healthcareIndustries = solutions.filter((page) =>
    page.category === "healthcare" && page.menuGroup?.trim().toUpperCase() === "HEALTHCARE"
  );
  const automationSolutions = solutions.filter((page) =>
    (page.category === "solutions" || page.category === "healthcare" || page.category === "ai-ml")
      && !healthcareIndustries.includes(page)
      && (page.category !== "ai-ml" || !serviceSlugs.has(page.slug))
  );

  const cmsColumns: Record<CmsMenuId, NavColumn[]> = {
    services: toColumns(services, groupOrder("services"), "services", "/services", limit),
    solutions: toColumns(automationSolutions, groupOrder("solutions"), "solutions", "/solutions", limit),
    industries: toColumns([...industries, ...healthcareIndustries], groupOrder("industries"), "industries", "/industries", limit),
  };
  return cmsColumns;
}

/** Every published page of a hub, grouped like the menu (for the hub's full list). */
export async function getHubDirectory(id: CmsMenuId): Promise<NavColumn[]> {
  return (await buildColumns(Infinity))[id];
}

/** Header menus with Services / Solutions / Industries built from what is published right now. */
export async function getNavMenus(): Promise<MegaMenuConfig[]> {
  const cmsColumns = await buildColumns(MAX_PER_COLUMN);

  return MEGA_MENUS.flatMap((menu) => {
    if (!(menu.id in cmsColumns)) return [menu];
    const columns = cmsColumns[menu.id as CmsMenuId];
    // Nothing published → no dropdown at all, rather than an empty panel.
    return columns.length ? [{ ...menu, columns }] : [];
  });
}
