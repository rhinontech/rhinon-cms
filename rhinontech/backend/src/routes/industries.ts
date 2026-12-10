import { Router, Response } from "express";
import { IndustryPage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { authenticate, requirePlatformOrg, AuthRequest } from "../middleware/authenticate";
import { revalidateSite } from "../services/revalidate";

const router = Router();

const ALLOWED_FIELDS = ["slug", "status", "nav", "seo", "hero", "sections"] as const;

function pickAllowed(body: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const key of ALLOWED_FIELDS) {
    if (body[key] !== undefined) {
      out[key] = body[key];
    }
  }
  return out;
}

// Admin routes
router.get("/admin/list", authenticate, requirePlatformOrg, async (_req: AuthRequest, res: Response) => {
  try {
    const items = await IndustryPage.findAll({ order: [["updatedAt", "DESC"]] });
    res.json({ industries: items });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to list industries" });
  }
});

router.get("/admin/:id", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const industry = await IndustryPage.findByPk(req.params.id);
    if (!industry) { res.status(404).json({ error: "Industry not found" }); return; }
    res.json({ industry });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to load industry" });
  }
});

router.post("/", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const created = await IndustryPage.create(pickAllowed(req.body || {}) as never);
    void revalidateSite([`/${created.slug}`, `/industries/${created.slug}`, "/industries"]);
    res.status(201).json({ industry: created });
  } catch (err: unknown) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to create industry" });
  }
});

router.put("/:id", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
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
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to update industry" });
  }
});

router.delete("/:id", authenticate, requirePlatformOrg, async (req: AuthRequest, res: Response) => {
  try {
    const industry = await IndustryPage.findByPk(req.params.id);
    if (!industry) { res.status(404).json({ error: "Industry not found" }); return; }
    const { slug } = industry;
    await industry.destroy();
    void revalidateSite([`/${slug}`, `/industries/${slug}`, "/industries"]);
    res.json({ deleted: true });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to delete industry" });
  }
});

// Public routes (Published Only)
router.get("/", async (_req, res: Response) => {
  try {
    const items = await IndustryPage.findAll({
      where: { status: "published" },
      attributes: ["id", "slug", "nav", "seo", "hero", "updatedAt"],
      order: [["updatedAt", "DESC"]],
    });
    res.json({ industries: items });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to fetch industries" });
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
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to fetch industry" });
  }
});

export default router;
