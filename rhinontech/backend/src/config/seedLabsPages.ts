import crypto from "crypto";
/**
 * Seeds the Rhinon Labs CMS pages written in src/config/labsPages/content/**.json
 * (one file per page, keywords from Rhinon_Labs_Final_Keyword_Map_All_Pages.xlsx,
 * see labsPages/BRIEF.md).
 *
 * Routing by file:
 *   type "service"  → service_pages  (services or ai-ml)
 *   type "solution" → solution_pages (category from the file: solutions, healthcare,
 *                     ai-ml, ai-platforms, hire-developers, technologies, regional)
 *   type "industry" → industry_pages
 *
 * Safe to re-run. A page that already exists is only overwritten when it still
 * holds the generic copy from the old placeholder seeders, or with LABS_FORCE=1,
 * so edits made in the admin editor survive. A menuGroup set in admin is kept.
 *
 *   LABS_DRY_RUN=1  → report what would change, write nothing
 *   LABS_FORCE=1    → overwrite existing pages even if edited
 *   LABS_STATUS=draft → create new pages as drafts (default: published)
 */
import fs from "fs";
import path from "path";
import { QueryTypes } from "sequelize";
import { sequelize } from "./database";
import { IndustryPage, ServicePage, SolutionPage } from "../models";
import type { ServiceCategory } from "../models/ServicePage";

const CONTENT_DIR = path.resolve(__dirname, "../../src/config/labsPages/content");
const NEW_SOLUTION_CATEGORIES = ["ai-platforms", "hire-developers", "technologies", "regional"];

/** Intros written by seedServiceDrafts / seedSolutionDrafts / seedIndustryDrafts. */
const PLACEHOLDER_INTROS = [
  /^We design, engineer, and scale custom /,
  /^Production-grade .+ designed, built, and deployed for your workflows\.$/,
];

type PageFile = {
  n: number;
  type: "service" | "solution" | "industry";
  category: string;
  slug: string;
  nav: string;
  menuGroup: string;
  seo: Record<string, unknown>;
  hero: Record<string, unknown>;
  [section: string]: unknown;
};

/** Top-level keys that are not template sections. */
const META_KEYS = new Set(["n", "type", "category", "slug", "nav", "menuGroup", "seo", "hero"]);

const SERVICE_COLUMNS = [
  "answers", "overview", "workflow", "offerings", "edge", "pilot", "how", "process", "tech",
  "afterLaunch", "industries", "matrix", "pricing", "models", "faqs", "relatedSlugs",
] as const;

function readPages(): PageFile[] {
  const files: string[] = [];
  for (const dir of fs.readdirSync(CONTENT_DIR)) {
    const full = path.join(CONTENT_DIR, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const f of fs.readdirSync(full)) if (f.endsWith(".json")) files.push(path.join(full, f));
  }
  return files.sort().map((f) => JSON.parse(fs.readFileSync(f, "utf8")) as PageFile);
}

/** Everything that is not metadata goes into `sections` for solution/industry pages. */
function toSections(page: PageFile): Record<string, unknown> {
  const sections: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(page)) if (!META_KEYS.has(k)) sections[k] = v;
  // The solution template renders `capabilities` where the service template renders `offerings`.
  const offerings = page.offerings as { title: string; items: unknown[] } | undefined;
  if (offerings && !sections.capabilities) sections.capabilities = { title: offerings.title, items: offerings.items };
  if (page.type === "solution" && Array.isArray(page.process) && !sections.delivery) {
    sections.delivery = { title: "Delivery milestones", stages: page.process };
  }
  return sections;
}

function isPlaceholder(hero: unknown): boolean {
  const intro = (hero as { intro?: string } | null)?.intro ?? "";
  return !intro || PLACEHOLDER_INTROS.some((re) => re.test(intro));
}

async function ensureCategories(enumName: string, additions: string[], dryRun: boolean): Promise<Set<string>> {
  const rows = await sequelize.query<{ v: string }>(
    `SELECT e.enumlabel AS v FROM pg_type t JOIN pg_enum e ON e.enumtypid = t.oid WHERE t.typname = :enumName`,
    { type: QueryTypes.SELECT, replacements: { enumName } }
  );
  const have = new Set(rows.map((r) => r.v));
  for (const value of additions) {
    if (have.has(value)) continue;
    console.log(`${dryRun ? "[dry-run] would add" : "Adding"} category '${value}' on ${enumName}`);
    // Additive only; ADD VALUE cannot run inside a transaction block.
    if (!dryRun) {
      await sequelize.query(`ALTER TYPE "${enumName}" ADD VALUE IF NOT EXISTS '${value}'`);
      have.add(value);
    }
  }
  return have;
}

export async function seedLabsPages(opts: { dryRun?: boolean; force?: boolean; status?: "draft" | "published" } = {}) {
  const dryRun = Boolean(opts.dryRun);
  const force = Boolean(opts.force);
  const status = opts.status ?? "published";
  const pages = readPages();
  // The models select showInMenu, so the column must exist even for a dry run (additive DDL).
  for (const table of ["service_pages", "solution_pages", "industry_pages"]) {
    await sequelize.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "showInMenu" BOOLEAN NOT NULL DEFAULT false`);
  }
  const categories = await ensureCategories("enum_solution_pages_category", NEW_SOLUTION_CATEGORIES, dryRun);
  const serviceCategories = await ensureCategories("enum_service_pages_category", ["ai-ml"], dryRun);

  const tally = { created: 0, updated: 0, skipped: [] as string[] };

  await sequelize.transaction(async (transaction) => {
    for (const page of pages) {
      const label = `${page.type}:${page.category}/${page.slug}`;
      const base = { slug: page.slug, nav: page.nav, seo: page.seo, hero: page.hero };

      let existing: ServicePage | SolutionPage | IndustryPage | null;
      if (page.type === "service") {
        existing = serviceCategories.has(page.category)
          ? await ServicePage.findOne({ where: { category: page.category as ServiceCategory, slug: page.slug }, transaction })
          : null;
      } else if (page.type === "solution" && !categories.has(page.category)) {
        existing = null; // dry run before the category exists: nothing to look up
      } else if (page.type === "solution") {
        existing = await SolutionPage.findOne({ where: { category: page.category as never, slug: page.slug }, transaction });
      } else {
        existing = await IndustryPage.findOne({ where: { slug: page.slug }, transaction });
      }

      if (existing && !force && !isPlaceholder(existing.hero)) {
        tally.skipped.push(label);
        continue;
      }
      const menuGroup = existing?.menuGroup || page.menuGroup;
      const content =
        page.type === "service"
          ? Object.fromEntries(SERVICE_COLUMNS.filter((c) => page[c] !== undefined).map((c) => [c, page[c]]))
          : { sections: toSections(page) };

      if (dryRun) {
        console.log(`[dry-run] ${existing ? "update" : "create"} ${label}`);
      } else if (existing) {
        await (existing as SolutionPage).update({ ...base, menuGroup, ...content } as never, { transaction });
      } else if (page.type === "service") {
        await ServicePage.create({ ...base, category: page.category, status, menuGroup, ...content } as never, { transaction });
      } else if (page.type === "solution") {
        await SolutionPage.create({ ...base, category: page.category, status, menuGroup, ...content } as never, { transaction });
      } else {
        await IndustryPage.create({ ...base, status, menuGroup, ...content } as never, { transaction });
      }
      if (existing) tally.updated++;
      else tally.created++;
    }
  });

  console.log(
    `${dryRun ? "[dry-run] " : ""}Labs pages: ${pages.length} files · ${tally.created} created · ` +
      `${tally.updated} updated · ${tally.skipped.length} kept (edited in admin)`
  );
  if (tally.skipped.length && tally.skipped.length <= 20) console.log("Kept:", tally.skipped.join(", "));
  return tally;
}

/**
 * Default mega-menu picks (labsPages/menuFeatured.json). Applied per table only
 * while nothing there is featured yet, so choices made in admin are never undone.
 */
export async function applyMenuDefaults(dryRun = false) {
  const picks = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "../menuFeatured.json"), "utf8")) as Record<string, string[]>;
  for (const [table, slugs] of Object.entries(picks)) {
    if (dryRun) {
      console.log(`[dry-run] would feature ${slugs.length} ${table} in the menu (if none featured yet)`);
      continue;
    }
    // Additive; boot-time sync adds the same column.
    await sequelize.query(`ALTER TABLE "${table}" ADD COLUMN IF NOT EXISTS "showInMenu" BOOLEAN NOT NULL DEFAULT false`);
    const [rows] = await sequelize.query(`SELECT count(*)::int AS n FROM "${table}" WHERE "showInMenu"`);
    if ((rows as { n: number }[])[0].n > 0) {
      console.log(`${table}: menu already curated, left as is`);
      continue;
    }
    await sequelize.query(`UPDATE "${table}" SET "showInMenu" = true WHERE slug IN (:slugs)`, { replacements: { slugs } });
    console.log(`${table}: featured ${slugs.length} pages in the menu`);
  }
  // Was filed under a Solutions column; it is a service.
  if (!dryRun) {
    await sequelize.query(
      `UPDATE service_pages SET "menuGroup" = 'AI, INTERNAL SYSTEMS & SUPPORT' WHERE slug = 'ecommerce-customer-service-automation' AND "menuGroup" = 'BUSINESS AUTOMATION'`
    );
  }
}

type Overview = { title?: string; paragraphs?: string[]; callout?: unknown };

/**
 * Extras pass (comparison table, engagement models, overview callout + paragraph) for pages
 * already in the DB. Only fills what is missing; the extra paragraph is added only while the
 * page's paragraphs are still exactly the seeded ones, so admin edits are never overwritten.
 */
export async function applyLabsExtras(dryRun = false) {
  const pages = readPages();
  let touched = 0;
  await sequelize.transaction(async (transaction) => {
    for (const page of pages) {
      const row =
        page.type === "service"
          ? await ServicePage.findOne({ where: { slug: page.slug, category: page.category as ServiceCategory }, transaction })
          : page.type === "solution"
            ? await SolutionPage.findOne({ where: { slug: page.slug, category: page.category as never }, transaction })
            : await IndustryPage.findOne({ where: { slug: page.slug }, transaction });
      if (!row) continue;
      const cur = (page.type === "service" ? row.toJSON() : ((row as SolutionPage).sections ?? {})) as Record<string, unknown>;
      const patch: Record<string, unknown> = {};
      if (!cur.matrix && page.matrix) patch.matrix = page.matrix;
      if (!(Array.isArray(cur.models) && cur.models.length) && page.models) patch.models = page.models;
      const fileOv = page.overview as Overview | undefined;
      const curOv = cur.overview as Overview | undefined;
      if (fileOv && curOv) {
        const ov: Overview = { ...curOv };
        const fp = fileOv.paragraphs ?? [];
        const cp = curOv.paragraphs ?? [];
        if (fp.length === cp.length + 1 && cp.every((t, i) => t === fp[i])) ov.paragraphs = fp;
        if (!curOv.callout && fileOv.callout) ov.callout = fileOv.callout;
        if (ov.paragraphs !== curOv.paragraphs || ov.callout !== curOv.callout) patch.overview = ov;
      }
      if (!Object.keys(patch).length) continue;
      touched++;
      if (dryRun) continue;
      if (page.type === "service") await (row as SolutionPage).update(patch as never, { transaction });
      else await (row as SolutionPage).update({ sections: { ...cur, ...patch } } as never, { transaction });
    }
  });
  console.log(`${dryRun ? "[dry-run] " : ""}Labs extras: ${touched} pages updated`);
}

const sha1 = (t: string) => crypto.createHash("sha1").update(t, "utf8").digest("hex");
const canonAnswers = (a: unknown) =>
  JSON.stringify(((Array.isArray(a) ? a : []) as { title?: string; text?: string }[]).map((x) => [x.title ?? "", x.text ?? ""]));

/**
 * Copy revisions (labsPages/copyRevisions.json) for pages already in the DB: hero intro,
 * hero button, the six answers and the edge heading. A field is replaced only while the DB
 * still holds exactly the copy we seeded before (matched by hash), so admin edits are kept.
 */
export async function applyCopyRevisions(dryRun = false) {
  const rev = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "../copyRevisions.json"), "utf8")).pages as Record<
    string,
    Record<string, string>
  >;
  let touched = 0;
  await sequelize.transaction(async (transaction) => {
    for (const page of readPages()) {
      const want = rev[`${page.type}:${page.category}:${page.slug}`];
      if (!want) continue;
      const row =
        page.type === "service"
          ? await ServicePage.findOne({ where: { slug: page.slug, category: page.category as ServiceCategory }, transaction })
          : page.type === "solution"
            ? await SolutionPage.findOne({ where: { slug: page.slug, category: page.category as never }, transaction })
            : await IndustryPage.findOne({ where: { slug: page.slug }, transaction });
      if (!row) continue;
      const cur = (page.type === "service" ? row.toJSON() : ((row as SolutionPage).sections ?? {})) as Record<string, any>;
      const file = page as unknown as Record<string, any>;
      const patch: Record<string, unknown> = {};
      // Service pages keep hero in its own column like everything else; solution and
      // industry pages keep hero as a column and the rest inside `sections`.
      const hero = { ...((page.type === "service" ? cur.hero : (row as SolutionPage).hero) ?? {}) } as Record<string, any>;
      let heroChanged = false;
      for (const k of ["intro", "ctaLabel"]) {
        if (want[`hero.${k}`] && typeof hero[k] === "string" && sha1(hero[k]) === want[`hero.${k}`]) {
          hero[k] = file.hero[k];
          heroChanged = true;
        }
      }
      if (heroChanged) patch.hero = hero;
      if (want["edge.title"] && cur.edge && sha1(String(cur.edge.title ?? "")) === want["edge.title"]) {
        patch.edge = { ...cur.edge, title: file.edge.title };
      }
      if (want.answers && sha1(canonAnswers(cur.answers)) === want.answers) patch.answers = file.answers;
      if (!Object.keys(patch).length) continue;
      touched++;
      if (dryRun) continue;
      if (page.type === "service") {
        await (row as SolutionPage).update(patch as never, { transaction });
      } else {
        const { hero: heroPatch, ...rest } = patch;
        await (row as SolutionPage).update(
          { ...(heroPatch ? { hero: heroPatch } : {}), ...(Object.keys(rest).length ? { sections: { ...cur, ...rest } } : {}) } as never,
          { transaction }
        );
      }
    }
  });
  console.log(`${dryRun ? "[dry-run] " : ""}Labs copy revisions: ${touched} pages updated`);
}

const COMPLIANCE_BADGE = /hipaa|gdpr|soc ?2|iso ?\d|pci|compliant|certified/i;

/** Drops compliance-claim trust badges ("HIPAA Ready", "GDPR Compliant") left from the old defaults. */
export async function applyTrustBadgeFix(dryRun = false) {
  const [rows] = await sequelize.query(`SELECT id, "trustBadges" FROM service_settings LIMIT 1`).catch(() => [[]]);
  const row = (rows as { id: string; trustBadges: string[] | null }[])[0];
  if (!row || !Array.isArray(row.trustBadges) || !row.trustBadges.some((b) => COMPLIANCE_BADGE.test(b))) return;
  const next = row.trustBadges.filter((b) => !COMPLIANCE_BADGE.test(b));
  for (const d of ["NDA First", "Client-Owned Code", "Weekly Staging Demos"]) if (next.length < 3 && !next.includes(d)) next.push(d);
  if (dryRun) return console.log(`[dry-run] trust badges ${JSON.stringify(row.trustBadges)} -> ${JSON.stringify(next)}`);
  await sequelize.query(`UPDATE service_settings SET "trustBadges" = :b::jsonb WHERE id = :id`, {
    replacements: { id: row.id, b: JSON.stringify(next) },
  });
  console.log(`service_settings: trust badges -> ${next.join(" · ")}`);
}

/** Default hero concept cards, only while shared settings has none (admin edits win). */
export async function applyHeroConceptDefaults(dryRun = false) {
  const concepts = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "../heroConcepts.json"), "utf8"));
  const [rows] = await sequelize.query(`SELECT id, blocks FROM service_settings LIMIT 1`).catch(() => [[]]);
  const row = (rows as { id: string; blocks: Record<string, unknown> | null }[])[0];
  if (!row) return console.log("service_settings: no row yet, hero concepts come from the site's built-in set");
  if (Array.isArray(row.blocks?.heroConcepts) && (row.blocks!.heroConcepts as unknown[]).length) return console.log("hero concepts already set, left as is");
  if (dryRun) return console.log(`[dry-run] would set ${concepts.length} hero concepts`);
  await sequelize.query(`UPDATE service_settings SET blocks = :b::jsonb WHERE id = :id`, {
    replacements: { id: row.id, b: JSON.stringify({ ...(row.blocks || {}), heroConcepts: concepts }) },
  });
  console.log(`service_settings: set ${concepts.length} hero concepts`);
}

if (require.main === module) {
  (async () => {
    await sequelize.authenticate();
    await seedLabsPages({
      dryRun: process.env.LABS_DRY_RUN === "1",
      force: process.env.LABS_FORCE === "1",
      status: process.env.LABS_STATUS === "draft" ? "draft" : "published",
    });
    await applyMenuDefaults(process.env.LABS_DRY_RUN === "1");
    await applyLabsExtras(process.env.LABS_DRY_RUN === "1");
    await applyHeroConceptDefaults(process.env.LABS_DRY_RUN === "1");
    await applyCopyRevisions(process.env.LABS_DRY_RUN === "1");
    await applyTrustBadgeFix(process.env.LABS_DRY_RUN === "1");
    process.exit(0);
  })().catch((err) => {
    console.error("Labs page seed failed:", err);
    process.exit(1);
  });
}
