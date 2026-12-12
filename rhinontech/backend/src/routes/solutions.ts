import { Router, Response } from "express";
import { SolutionPage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { authenticate, authorize, requirePlatformOrg, AuthRequest } from "../middleware/authenticate";
import { revalidateSite, solutionPath } from "../services/revalidate";
import { pickFields, sendError, DEFAULT_SHARED_SETTINGS } from "./contentPageHelpers";

const router = Router();

const ALLOWED_FIELDS = ["slug", "category", "status", "nav", "menuGroup", "showInMenu", "seo", "hero", "sections"] as const;

const pickAllowed = (body: unknown) => pickFields(body, ALLOWED_FIELDS);

// ─── Admin Routes (kept above /:category/:slug) ───────────────────────────────

router.get("/admin/list", authenticate, requirePlatformOrg, authorize("content:read"), async (req: AuthRequest, res: Response) => {
  try {
    const where: Record<string, unknown> = {};
    if (typeof req.query.category === "string" && req.query.category) where.category = req.query.category;
    const items = await SolutionPage.findAll({
      where,
      order: [["updatedAt", "DESC"]],
    });
    res.json({ solutions: items });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to list solutions", err);
  }
});

router.get("/admin/:id", authenticate, requirePlatformOrg, authorize("content:read"), async (req: AuthRequest, res: Response) => {
  try {
    const solution = await SolutionPage.findByPk(req.params.id);
    if (!solution) {
      res.status(404).json({ error: "Solution not found" });
      return;
    }
    res.json({ solution });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to load solution", err);
  }
});

router.post("/", authenticate, requirePlatformOrg, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const created = await SolutionPage.create(pickAllowed(req.body || {}) as never);
    void revalidateSite([solutionPath(created.category, created.slug), `/${created.category}`, "/sitemap.xml"]);
    res.status(201).json({ solution: created });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to create solution", err);
  }
});

router.put("/:id", authenticate, requirePlatformOrg, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const solution = await SolutionPage.findByPk(req.params.id);
    if (!solution) {
      res.status(404).json({ error: "Solution not found" });
      return;
    }
    const old = { category: solution.category, slug: solution.slug };
    await solution.update(pickAllowed(req.body || {}) as never);
    void revalidateSite([
      solutionPath(solution.category, solution.slug),
      `/${solution.category}`,
      "/sitemap.xml",
      ...(old.slug !== solution.slug || old.category !== solution.category
        ? [solutionPath(old.category, old.slug), `/${old.category}`]
        : []),
    ]);
    res.json({ solution });
  } catch (err: unknown) {
    sendError(res, 400, "Failed to update solution", err);
  }
});

router.delete("/:id", authenticate, requirePlatformOrg, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const solution = await SolutionPage.findByPk(req.params.id);
    if (!solution) {
      res.status(404).json({ error: "Solution not found" });
      return;
    }
    const { category, slug } = solution;
    await solution.destroy();
    void revalidateSite([solutionPath(category, slug), `/${category}`, "/sitemap.xml"]);
    res.json({ deleted: true });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to delete solution", err);
  }
});

// ─── Public Routes (Published Only) ───────────────────────────────────────────

router.get("/", async (req, res: Response) => {
  try {
    const where: Record<string, unknown> = { status: "published" };
    if (typeof req.query.category === "string" && req.query.category) where.category = req.query.category;
    const items = await SolutionPage.findAll({
      where,
      attributes: ["id", "slug", "category", "nav", "menuGroup", "showInMenu", "seo", "hero", "updatedAt"],
      order: [["updatedAt", "DESC"]],
    });
    res.json({ solutions: items });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to fetch solutions", err);
  }
});

router.get("/:category/:slug", async (req, res: Response) => {
  try {
    const { category, slug } = req.params;
    const row = await SolutionPage.findOne({
      where: { category, slug, status: "published" },
    });
    if (!row) {
      res.status(404).json({ error: "Solution page not found" });
      return;
    }

    const json = row.toJSON();
    const { sections, ...rest } = json;
    const [settingsRow, allProjects, allTestimonials] = await Promise.all([
      ServiceSettings.findOne(),
      ServiceProject.findAll(),
      ServiceTestimonial.findAll(),
    ]);

    const projects = allProjects
      .map((p) => p.toJSON())
      .filter((p) => Array.isArray(p.services) && p.services.includes(slug));

    const testimonials = allTestimonials
      .map((t) => t.toJSON())
      .filter((t) => Array.isArray(t.services) && t.services.includes(slug));

    res.json({
      solution: { ...rest, ...(sections || {}) },
      shared: {
        ...(settingsRow ? settingsRow.toJSON() : DEFAULT_SHARED_SETTINGS),
        projects,
        testimonials,
        related: [],
      },
    });
  } catch (err: unknown) {
    sendError(res, 500, "Failed to fetch solution", err);
  }
});

export default router;
