import { MEGA_MENUS, type MegaMenuConfig, type NavColumn, type NavLinkItem } from "@/data/navData";

import { contentPagePath } from "@/lib/contentPaths";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.rhinontech.in";

/** Menus whose links come from the CMS; anything else in MEGA_MENUS stays hand-written. */
type CmsMenuId = "services" | "solutions" | "industries";

interface PublishedPage {
  slug: string;
  category?: string;
  nav: string;
  /** Chosen in the admin editor; matches one of the menu's column titles in navData. */
  menuGroup?: string | null;
}

/** Column for pages with no (or an unknown) menu group, so nothing silently disappears. */
const UNGROUPED_TITLE = "MORE";

async function fetchPublished(path: string, key: string): Promise<PublishedPage[]> {
  try {
    const res = await fetch(`${API_BASE}/content/${path}`, {
      next: { revalidate: 60, tags: ["content", "nav-menus"] },
    });
    if (!res.ok) return [];
    const data = await res.json();
    const rows: unknown = data?.[key];
    if (!Array.isArray(rows)) return [];
    return rows.filter((r): r is PublishedPage => typeof r?.slug === "string" && typeof r?.nav === "string");
  } catch {
    return [];
  }
}

/**
 * One column per menu group, in the order the groups are listed in navData
 * (e.g. AI Development, Product Engineering, ...). Empty groups are skipped;
 * ungrouped pages land in a trailing "More" column.
 */
function toColumns(pages: PublishedPage[], groupOrder: string[], fallbackCategory: CmsMenuId): NavColumn[] {
  const byGroup = new Map<string, NavLinkItem[]>();
  for (const page of [...pages].sort((a, b) => a.nav.localeCompare(b.nav))) {
    const wanted = (page.menuGroup || "").trim().toUpperCase();
    const group = groupOrder.includes(wanted) ? wanted : UNGROUPED_TITLE;
    const items = byGroup.get(group) ?? [];
    items.push({ label: page.nav, href: contentPagePath(page.category ?? fallbackCategory, page.slug) });
    byGroup.set(group, items);
  }
  return [...groupOrder, UNGROUPED_TITLE]
    .filter((title) => byGroup.has(title))
    .map((title) => ({ title, items: byGroup.get(title)! }));
}

/** Header menus with Services / Solutions / Industries built from what is published right now. */
export async function getNavMenus(): Promise<MegaMenuConfig[]> {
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
    services: toColumns(services, groupOrder("services"), "services"),
    solutions: toColumns(automationSolutions, groupOrder("solutions"), "solutions"),
    industries: toColumns([...industries, ...healthcareIndustries], groupOrder("industries"), "industries"),
  };

  return MEGA_MENUS.flatMap((menu) => {
    if (!(menu.id in cmsColumns)) return [menu];
    const columns = cmsColumns[menu.id as CmsMenuId];
    // Nothing published → no dropdown at all, rather than an empty panel.
    return columns.length ? [{ ...menu, columns }] : [];
  });
}
