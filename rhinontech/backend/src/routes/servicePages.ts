import { Router, Response } from "express";
import { ServicePage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { authenticate, authorize, AuthRequest } from "../middleware/authenticate";

const router = Router();

const DEFAULT_SHARED = {
  founder: {
    name: "",
    role: "",
    photo: "",
    linkedin: "",
    bio: "",
  },
  trustBadges: ["HIPAA Ready", "GDPR Compliant", "NDA First", "100% IP Ownership"],
  defaultHow: [
    { title: "Discovery & Scope", text: "We map your workflows, architecture, and fixed timeline in 48 hours." },
    { title: "Design & Prototype", text: "Interactive Figma flows and system architecture signed off before coding." },
    { title: "Sprint Delivery", text: "Weekly production demos with CI/CD, automated tests, and clean code." },
    { title: "Launch & Scale", text: "Zero-downtime deployment, monitoring, and dedicated post-launch support." },
  ],
  defaultAfterLaunch: {
    watch: ["99.9% uptime SLA monitoring", "Real-time error & latency alerts", "Security & dependency patching"],
    ship: ["Bi-weekly feature iterations", "Performance & query optimization", "New AI workflow integrations"],
  },
  offices: [
    { city: "Bengaluru", address: "HSR Layout, Sector 2, Bengaluru, India", phone: "+91 82492 91789", email: "hello@rhinonlabs.com" },
    { city: "Dover", address: "8 The Green, Dover, DE 19901, USA", phone: "+1 (415) 890-4210", email: "hello@rhinonlabs.com" },
  ],
  contact: {
    email: "hello@rhinonlabs.com",
    phone: "+91 82492 91789",
    whatsapp: "918249291789",
  },
};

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

  const settings = settingsRow ? settingsRow.toJSON() : DEFAULT_SHARED;
  const projects = allProjects
    .map((p) => p.toJSON())
    .filter((p) => Array.isArray(p.services) && p.services.includes(slug));

  const testimonials = allTestimonials
    .map((t) => t.toJSON())
    .filter((t) => Array.isArray(t.services) && t.services.includes(slug));

  const related = relatedRows.map((r) => {
    const json = r.toJSON();
    const href = `/${json.slug}`;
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
    projects,
    testimonials,
    related,
  };
}

// ─── Public Routes (Published Only) ───────────────────────────────────────────

router.get("/", async (req, res: Response) => {
  try {
    const where: Record<string, unknown> = { status: "published" };
    if (req.query.category) {
      where.category = req.query.category;
    }
    const items = await ServicePage.findAll({
      where,
      attributes: ["id", "slug", "category", "nav", "seo", "hero", "updatedAt"],
      order: [["updatedAt", "DESC"]],
    });
    res.json({ services: items });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to fetch services" });
  }
});

// ─── Admin Routes (Authenticated) ─────────────────────────────────────────────

router.get("/admin/list", authenticate, authorize("content:read"), async (req: AuthRequest, res: Response) => {
  try {
    const where: Record<string, unknown> = {};
    if (req.query.category) where.category = req.query.category;
    if (req.query.status) where.status = req.query.status;
    const items = await ServicePage.findAll({
      where,
      order: [["updatedAt", "DESC"]],
    });
    res.json({ services: items });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to list services" });
  }
});

router.get("/admin/:id", authenticate, authorize("content:read"), async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServicePage.findByPk(req.params.id);
    if (!service) {
      res.status(404).json({ error: "Service page not found" });
      return;
    }
    res.json({ service });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to load service" });
  }
});

router.post("/", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const created = await ServicePage.create(req.body);
    res.status(201).json({ service: created });
  } catch (err: unknown) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to create service" });
  }
});

router.put("/:id", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServicePage.findByPk(req.params.id);
    if (!service) {
      res.status(404).json({ error: "Service page not found" });
      return;
    }
    await service.update(req.body);
    res.json({ service });
  } catch (err: unknown) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to update service" });
  }
});

router.delete("/:id", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    const service = await ServicePage.findByPk(req.params.id);
    if (!service) {
      res.status(404).json({ error: "Service page not found" });
      return;
    }
    await service.destroy();
    res.json({ deleted: true });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to delete service" });
  }
});

// ─── Shared Data Admin Routes ─────────────────────────────────────────────────

router.get("/shared/settings", authenticate, authorize("content:read"), async (_req: AuthRequest, res: Response) => {
  try {
    let settings = await ServiceSettings.findOne();
    if (!settings) {
      settings = await ServiceSettings.create(DEFAULT_SHARED);
    }
    res.json({ settings });
  } catch (err: unknown) {
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to load settings" });
  }
});

router.put("/shared/settings", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  try {
    let settings = await ServiceSettings.findOne();
    if (!settings) {
      settings = await ServiceSettings.create(req.body);
    } else {
      await settings.update(req.body);
    }
    res.json({ settings });
  } catch (err: unknown) {
    res.status(400).json({ error: err instanceof Error ? err.message : "Failed to save settings" });
  }
});

router.get("/shared/projects", authenticate, authorize("content:read"), async (_req: AuthRequest, res: Response) => {
  const projects = await ServiceProject.findAll({ order: [["createdAt", "DESC"]] });
  res.json({ projects });
});

router.post("/shared/projects", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const project = await ServiceProject.create(req.body);
  res.status(201).json({ project });
});

router.put("/shared/projects/:id", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const project = await ServiceProject.findByPk(req.params.id);
  if (!project) { res.status(404).json({ error: "Not found" }); return; }
  await project.update(req.body);
  res.json({ project });
});

router.delete("/shared/projects/:id", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const project = await ServiceProject.findByPk(req.params.id);
  if (!project) { res.status(404).json({ error: "Not found" }); return; }
  await project.destroy();
  res.json({ deleted: true });
});

router.get("/shared/testimonials", authenticate, authorize("content:read"), async (_req: AuthRequest, res: Response) => {
  const testimonials = await ServiceTestimonial.findAll({ order: [["createdAt", "DESC"]] });
  res.json({ testimonials });
});

router.post("/shared/testimonials", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const testimonial = await ServiceTestimonial.create(req.body);
  res.status(201).json({ testimonial });
});

router.put("/shared/testimonials/:id", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const testimonial = await ServiceTestimonial.findByPk(req.params.id);
  if (!testimonial) { res.status(404).json({ error: "Not found" }); return; }
  await testimonial.update(req.body);
  res.json({ testimonial });
});

router.delete("/shared/testimonials/:id", authenticate, authorize("content:write"), async (req: AuthRequest, res: Response) => {
  const testimonial = await ServiceTestimonial.findByPk(req.params.id);
  if (!testimonial) { res.status(404).json({ error: "Not found" }); return; }
  await testimonial.destroy();
  res.json({ deleted: true });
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
    res.status(500).json({ error: err instanceof Error ? err.message : "Failed to fetch service page" });
  }
});

export default router;
