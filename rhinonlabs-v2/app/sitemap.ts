import type { MetadataRoute } from "next";
import { fetchAllPublishedServices, fetchAllPublishedSolutions } from "@/lib/servicePages";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, solutions] = await Promise.all([
    fetchAllPublishedServices(),
    fetchAllPublishedSolutions(),
  ]);

  const staticRoutes = ["", "/about", "/blogs", "/build", "/case-studies", "/contact-us", "/services", "/solutions", "/industries", "/healthcare", "/tools", "/privacy-terms", "/company/careers", "/how-we-work", "/how-we-work/fixed-scope-development", "/security-and-compliance", "/hipaa-compliance", "/gdpr-compliance", "/ip-protection"].map(
    (path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: new Date(),
    })
  );

  const serviceRoutes = services.map((s) => ({
    url: `${SITE_URL}${s.category === "ai-ml" ? `/${s.slug}` : `/${s.category}/${s.slug}`}`,
    lastModified: s.updatedAt ? new Date(s.updatedAt) : new Date(),
  }));

  const solutionRoutes = solutions.map((s) => ({
    url: `${SITE_URL}${s.category === "ai-ml" ? `/${s.slug}` : `/${s.category}/${s.slug}`}`,
    lastModified: s.updatedAt ? new Date(s.updatedAt) : new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...solutionRoutes];
}
