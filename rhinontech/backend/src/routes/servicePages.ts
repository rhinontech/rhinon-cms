import { Router, Response } from "express";
import { ServicePage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { authenticate, authorize, requirePlatformOrg, AuthRequest } from "../middleware/authenticate";
import { revalidateSite } from "../services/revalidate";
import {
  pickFields,
  sendError,
  DEFAULT_SHARED_SETTINGS,
  SERVICE_PAGE_FIELDS,
  SERVICE_SETTINGS_FIELDS,
  SERVICE_PROJECT_FIELDS,
  SERVICE_TESTIMONIAL_FIELDS,
  appliesToSlug,
} from "./contentPageHelpers";

const router = Router();

// This router is mounted ahead of content.ts's own `requirePlatformOrg`, and
// these tables are global (not tenant-scoped): every write path must carry the
// platform-org gate itself, or any customer workspace could edit rhinonlabs.com.
const canRead = [authenticate, requirePlatformOrg, authorize("content:read")];
const canWrite = [authenticate, requirePlatformOrg, authorize("content:write")];

const asString = (v: unknown): string | undefined => (typeof v === "string" && v ? v : undefined);

/** Site paths that render a service page: /services/:slug, the top-level /:slug, and the index. */
function servicePaths(category: string, slug: string): string[] {
  return [`/${slug}`, `/${category}/${slug}`, "/services", "/sitemap.xml"];
}

/** Shared settings/projects/testimonials feed every service page, so refresh them all. */
async function revalidateAllServicePages(): Promise<void> {
  const rows = await ServicePage.findAll({ attributes: ["slug", "category"] });
  const paths = rows.flatMap((r) => servicePaths(r.category, r.slug));
  // The site's revalidate endpoint accepts at most 20 paths per call.
  const unique = [...new Set(paths)];
  for (let i = 0; i < unique.length; i += 20) {
    await revalidateSite(unique.slice(i, i + 20));
  }
}

async function buildSharedForSlug(slug: string, relatedSlugs: string[] = []) {
  const [settingsRow, allProjects, allTestimonials, relatedRows] = await Promise.all([
    ServiceSettings.findOne(),
    ServiceProject.findAll(),
    ServiceTestimonial.findAll(),
    relatedSlugs.length > 0
      ? ServicePage.findAll({
          where: { slug: relatedSlugs, status: "published" },
          attributes: ["slug", "category", "nav", "hero"],
        })
      : Promise.resolve([]),
  ]);

  const settings = settingsRow ? settingsRow.toJSON() : DEFAULT_SHARED_SETTINGS;
  const projects = allProjects
    .map((p) => p.toJSON())
    .filter((p) => appliesToSlug(p, slug));

  const testimonials = allTestimonials
    .map((t) => t.toJSON())
    .filter((t) => appliesToSlug(t, slug));

  const related = relatedRows.map((r) => {
    const json = r.toJSON();
    const href = json.category === "ai-ml" ? `/${json.slug}` : `/services/${json.slug}`;
    return {
      slug: json.slug,
      href,
      title: json.nav || json.hero?.title || json.slug,
    };
  });

  return {
    founder: settings.founder,
    trustBadges: settings.trustBadges,
    defaultHow: settings.defaultHow,
    defaultAfterLaunch: settings.defaultAfterLaunch,
    offices: settings.offices,
    contact: settings.contact,
    blocks: (settings as { blocks?: unknown }).blocks || {},
    projects,
    testimonials,
    related,
  };
}

// ─── Public Routes (Published Only) ───────────────────────────────────────────

router.get("/", async (req, res: Response) => {
  try {
    const where: Record<string, unknown> = { status: "published" };
    const category = asString(req.query.category);
    if (category) where.category = category;
    const items = await ServicePage.findAll({
      where,
      attributes: ["id", "slug", "category", "nav", "menuGroup", "showInMenu", "seo", "hero", "updatedAt"],
      order: [["updatedAt", "DESC"]],
    });
    res.json({ services: items });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to fetch services", err);
  }
});

// ─── Admin Routes (Platform org only) ─────────────────────────────────────────

router.get("/admin/list", ...canRead, async (req: AuthRequest, res: Response) => {
  try {
    const where: Record<string, unknown> = {};
    const category = asString(req.query.category);
    const status = asString(req.query.status);
    if (category) where.category = category;
    if (status) where.status = status;
    const items = await ServicePage.findAll({
      where,
      order: [["updatedAt", "DESC"]],
    });
    res.json({ services: items });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to list services", err);
  }
});

router.get("/admin/:id", ...canRead, async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServicePage.findByPk(req.params.id);
    if (!service) {
      res.status(404).json({ error: "Service page not found" });
      return;
    }
    res.json({ service });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to load service", err);
  }
});

router.post("/", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const created = await ServicePage.create(pickFields(req.body, SERVICE_PAGE_FIELDS) as never);
    void revalidateSite(servicePaths(created.category, created.slug));
    res.status(201).json({ service: created });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to create service", err);
  }
});

router.put("/:id", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServicePage.findByPk(req.params.id);
    if (!service) {
      res.status(404).json({ error: "Service page not found" });
      return;
    }
    const old = { category: service.category, slug: service.slug };
    await service.update(pickFields(req.body, SERVICE_PAGE_FIELDS) as never);
    const moved = old.slug !== service.slug || old.category !== service.category;
    void revalidateSite([
      ...servicePaths(service.category, service.slug),
      ...(moved ? servicePaths(old.category, old.slug) : []),
    ]);
    res.json({ service });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to update service", err);
  }
});

router.delete("/:id", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServicePage.findByPk(req.params.id);
    if (!service) {
      res.status(404).json({ error: "Service page not found" });
      return;
    }
    const { category, slug } = service;
    await service.destroy();
    void revalidateSite(servicePaths(category, slug));
    res.json({ deleted: true });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to delete service", err);
  }
});

// ─── Shared Data Admin Routes (Platform org only) ─────────────────────────────

router.get("/shared/settings", ...canRead, async (_req: AuthRequest, res: Response) => {
  try {
    let settings = await ServiceSettings.findOne();
    if (!settings) {
      settings = await ServiceSettings.create(DEFAULT_SHARED_SETTINGS);
    }
    res.json({ settings });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to load settings", err);
  }
});

router.put("/shared/settings", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const patch = pickFields(req.body, SERVICE_SETTINGS_FIELDS);
    let settings = await ServiceSettings.findOne();
    if (!settings) {
      settings = await ServiceSettings.create({ ...DEFAULT_SHARED_SETTINGS, ...patch } as never);
    } else {
      await settings.update(patch as never);
    }
    void revalidateAllServicePages().catch((e) => console.error("[revalidate] services", e));
    res.json({ settings });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to save settings", err);
  }
});

router.get("/shared/projects", ...canRead, async (_req: AuthRequest, res: Response) => {
  try {
    const projects = await ServiceProject.findAll({ order: [["createdAt", "DESC"]] });
    res.json({ projects });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to load projects", err);
  }
});

router.post("/shared/projects", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const project = await ServiceProject.create(pickFields(req.body, SERVICE_PROJECT_FIELDS) as never);
    void revalidateAllServicePages().catch((e) => console.error("[revalidate] services", e));
    res.status(201).json({ project });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to create project", err);
  }
});

router.put("/shared/projects/:id", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const project = await ServiceProject.findByPk(req.params.id);
    if (!project) { res.status(404).json({ error: "Not found" }); return; }
    await project.update(pickFields(req.body, SERVICE_PROJECT_FIELDS) as never);
    void revalidateAllServicePages().catch((e) => console.error("[revalidate] services", e));
    res.json({ project });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to update project", err);
  }
});

router.delete("/shared/projects/:id", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const project = await ServiceProject.findByPk(req.params.id);
    if (!project) { res.status(404).json({ error: "Not found" }); return; }
    await project.destroy();
    void revalidateAllServicePages().catch((e) => console.error("[revalidate] services", e));
    res.json({ deleted: true });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to delete project", err);
  }
});

router.get("/shared/testimonials", ...canRead, async (_req: AuthRequest, res: Response) => {
  try {
    const testimonials = await ServiceTestimonial.findAll({ order: [["createdAt", "DESC"]] });
    res.json({ testimonials });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to load testimonials", err);
  }
});

router.post("/shared/testimonials", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const testimonial = await ServiceTestimonial.create(pickFields(req.body, SERVICE_TESTIMONIAL_FIELDS) as never);
    void revalidateAllServicePages().catch((e) => console.error("[revalidate] services", e));
    res.status(201).json({ testimonial });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to create testimonial", err);
  }
});

router.put("/shared/testimonials/:id", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const testimonial = await ServiceTestimonial.findByPk(req.params.id);
    if (!testimonial) { res.status(404).json({ error: "Not found" }); return; }
    await testimonial.update(pickFields(req.body, SERVICE_TESTIMONIAL_FIELDS) as never);
    void revalidateAllServicePages().catch((e) => console.error("[revalidate] services", e));
    res.json({ testimonial });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to update testimonial", err);
  }
});

router.delete("/shared/testimonials/:id", ...canWrite, async (req: AuthRequest, res: Response) => {
  try {
    const testimonial = await ServiceTestimonial.findByPk(req.params.id);
    if (!testimonial) { res.status(404).json({ error: "Not found" }); return; }
    await testimonial.destroy();
    void revalidateAllServicePages().catch((e) => console.error("[revalidate] services", e));
    res.json({ deleted: true });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to delete testimonial", err);
  }
});

// Keep /:category/:slug last so it never shadows /admin/* or /shared/*
router.get("/:category/:slug", async (req, res: Response) => {
  try {
    const { category, slug } = req.params;
    const service = await ServicePage.findOne({
      where: { category, slug, status: "published" },
    });

    if (!service) {
      res.status(404).json({ error: "Service page not found" });
      return;
    }

    const serviceJson = service.toJSON();
    const shared = await buildSharedForSlug(slug, serviceJson.relatedSlugs || []);
    res.json({ service: serviceJson, shared });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to fetch service page", err);
  }
});

export default router;
