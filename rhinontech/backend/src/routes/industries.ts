import { Router, Response } from "express";
import { IndustryPage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { authenticate, authorize, requirePlatformOrg, AuthRequest } from "../middleware/authenticate";
import { revalidateSite } from "../services/revalidate";
import { pickFields, sendError, DEFAULT_SHARED_SETTINGS } from "./contentPageHelpers";

const router = Router();

const ALLOWED_FIELDS = ["slug", "status", "nav", "menuGroup", "showInMenu", "seo", "hero", "sections"] as const;

const pickAllowed = (body: unknown) => pickFields(body, ALLOWED_FIELDS);

// Admin routes
router.get("/admin/list", authenticate, requirePlatformOrg, authorize("content:read"), async (_req: AuthRequest, res: Response) => {
  try {
    const items = await IndustryPage.findAll({ order: [["updatedAt", "DESC"]] });
    res.json({ industries: items });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to list industries", err);
  }
});

router.get("/admin/:id", authenticate, requirePlatformOrg, authorize("content:read"), async (req: AuthRequest, res: Response) => {
  try {
    const industry = await IndustryPage.findByPk(req.params.id);
    if (!industry) { res.status(404).json({ error: "Industry not found" }); return; }
    res.json({ industry });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to load industry", err);
  }
});

router.post("/", authenticate, requirePlatformOrg, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const created = await IndustryPage.create(pickAllowed(req.body || {}) as never);
    void revalidateSite([`/${created.slug}`, `/industries/${created.slug}`, "/industries"]);
    res.status(201).json({ industry: created });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to create industry", err);
  }
});

router.put("/:id", authenticate, requirePlatformOrg, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const industry = await IndustryPage.findByPk(req.params.id);
    if (!industry) { res.status(404).json({ error: "Industry not found" }); return; }
    const oldSlug = industry.slug;
    await industry.update(pickAllowed(req.body || {}) as never);
    void revalidateSite([
      `/${industry.slug}`,
      `/industries/${industry.slug}`,
      "/industries",
      ...(oldSlug && oldSlug !== industry.slug ? [`/${oldSlug}`, `/industries/${oldSlug}`] : []),
    ]);
    res.json({ industry });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to update industry", err);
  }
});

router.delete("/:id", authenticate, requirePlatformOrg, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const industry = await IndustryPage.findByPk(req.params.id);
    if (!industry) { res.status(404).json({ error: "Industry not found" }); return; }
    const { slug } = industry;
    await industry.destroy();
    void revalidateSite([`/${slug}`, `/industries/${slug}`, "/industries"]);
    res.json({ deleted: true });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to delete industry", err);
  }
});

// Public routes (Published Only)
router.get("/", async (_req, res: Response) => {
  try {
    const items = await IndustryPage.findAll({
      where: { status: "published" },
      attributes: ["id", "slug", "nav", "menuGroup", "showInMenu", "seo", "hero", "updatedAt"],
      order: [["updatedAt", "DESC"]],
    });
    res.json({ industries: items });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to fetch industries", err);
  }
});

router.get("/:slug", async (req, res: Response) => {
  try {
    const { slug } = req.params;
    const row = await IndustryPage.findOne({ where: { slug, status: "published" } });
    if (!row) { res.status(404).json({ error: "Industry page not found" }); return; }

    const json = row.toJSON();
    const { sections, ...rest } = json;
    const [settingsRow, allProjects, allTestimonials] = await Promise.all([
      ServiceSettings.findOne(),
      ServiceProject.findAll(),
      ServiceTestimonial.findAll(),
    ]);

    const projects = allProjects.map((p) => p.toJSON()).filter((p) => Array.isArray(p.services) && p.services.includes(slug));
    const testimonials = allTestimonials.map((t) => t.toJSON()).filter((t) => Array.isArray(t.services) && t.services.includes(slug));

    res.json({
      industry: { ...rest, ...(sections || {}) },
      shared: {
        ...(settingsRow ? settingsRow.toJSON() : DEFAULT_SHARED_SETTINGS),
        projects,
        testimonials,
        related: [],
      },
    });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to fetch industry", err);
  }
});

export default router;
