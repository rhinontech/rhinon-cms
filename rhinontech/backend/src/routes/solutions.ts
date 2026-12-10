import { Router, Response } from "express";
import { SolutionPage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { authenticate, requirePlatformOrg, AuthRequest } from "../middleware/authenticate";
import { revalidateSite, solutionPath } from "../services/revalidate";

const router = Router();

const ALLOWED_FIELDS = ["slug", "category", "status", "nav", "seo", "hero", "sections"] as const;

function pickAllowed(body: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const key of ALLOWED_FIELDS) {
    if (body[key] !== undefined) {
      out[key] = body[key];
    }
  }
  return out;
}

// ─── Admin Routes (kept above /:category/:slug) ───────────────────────────────

router.get("/admin/list", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const where: Record<string, unknown> = {};
    if (req.query.category) where.category = req.query.category;
    const items = await SolutionPage.findAll({
      where,
      order: [["updatedAt", "DESC"]],
    });
    res.json({ solutions: items });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to list solutions" });
  }
});

router.get("/admin/:id", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const solution = await SolutionPage.findByPk(req.params.id);
    if (!solution) {
      res.status(404).json({ error: "Solution not found" });
      return;
    }
    res.json({ solution });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to load solution" });
  }
});

router.post("/", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const created = await SolutionPage.create(pickAllowed(req.body || {}) as never);
    void revalidateSite([solutionPath(created.category, created.slug)]);
    res.status(201).json({ solution: created });
  } catch (err: unknown) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to create solution" });
  }
});

router.put("/:id", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const solution = await SolutionPage.findByPk(req.params.id);
    if (!solution) {
      res.status(404).json({ error: "Solution not found" });
      return;
    }
    const oldSlug = solution.slug;
    await solution.update(pickAllowed(req.body || {}) as never);
    void revalidateSite([
      solutionPath(solution.category, solution.slug),
      ...(oldSlug && oldSlug !== solution.slug ? [solutionPath(solution.category, oldSlug)] : []),
    ]);
    res.json({ solution });
  } catch (err: unknown) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to update solution" });
  }
});

router.delete("/:id", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const solution = await SolutionPage.findByPk(req.params.id);
    if (!solution) {
      res.status(404).json({ error: "Solution not found" });
      return;
    }
    const { category, slug } = solution;
    await solution.destroy();
    void revalidateSite([solutionPath(category, slug)]);
    res.json({ deleted: true });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to delete solution" });
  }
});

// ─── Public Routes (Published Only) ───────────────────────────────────────────

router.get("/", async (req, res: Response) => {
  try {
    const where: Record<string, unknown> = { status: "published" };
    if (req.query.category) where.category = req.query.category;
    const items = await SolutionPage.findAll({
      where,
      attributes: ["id", "slug", "category", "nav", "seo", "hero", "updatedAt"],
      order: [["updatedAt", "DESC"]],
    });
    res.json({ solutions: items });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to fetch solutions" });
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
        ...(settingsRow ? settingsRow.toJSON() : {
          founder: { name: "Prabhat Patra", role: "Founder @ Rhinon Labs" },
          trustBadges: [],
          defaultHow: [],
          defaultAfterLaunch: { watch: [], ship: [] },
          offices: [],
          contact: { email: "hello@rhinonlabs.com", phone: "", whatsapp: "918249291789" },
        }),
        projects,
        testimonials,
        related: [],
      },
    });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to fetch solution" });
  }
});

export default router;
