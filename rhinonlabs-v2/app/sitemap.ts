import type { MetadataRoute } from "next";
import keywordPages from "@/data/keywordPages.json";
import { contentPagePath } from "@/lib/contentPaths";
import { fetchAllPublishedIndustries, fetchAllPublishedServices, fetchAllPublishedSolutions } from "@/lib/servicePages";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, solutions, industries] = await Promise.all([
    fetchAllPublishedServices(),
    fetchAllPublishedSolutions(),
    fetchAllPublishedIndustries(),
  ]);
  const staticPaths = [
    ...Object.keys(keywordPages),
    "/blogs", "/case-studies", "/healthcare", "/privacy-terms",
    "/tools/crm-roi-calculator", "/tools/employee-onboarding-checklist",
  ];
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const path of staticPaths) {
    entries.set(path, { url: `${SITE_URL}${path}` });
  }
  for (const item of [...services, ...solutions, ...industries.map((item) => ({ ...item, category: "industries" }))]) {
    const path = contentPagePath(item.category, item.slug);
    if (!entries.has(path)) {
      entries.set(path, { url: `${SITE_URL}${path}`, lastModified: item.updatedAt });
    }
  }
  return [...entries.values()];
}
