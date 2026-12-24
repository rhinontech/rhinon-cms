import type { MetadataRoute } from "next";
import keywordPages from "@/data/keywordPages.json";
import { getBlogs, getCaseStudies } from "@/lib/api";
import { getCategorySlugForBlog, getDynamicCategories } from "@/lib/blog-categories";
import { contentPagePath } from "@/lib/contentPaths";
import { fetchAllPublishedIndustries, fetchAllPublishedServices, fetchAllPublishedSolutions } from "@/lib/servicePages";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

// Still listed in keywordPages.json or the CMS, but redirected in next.config.ts.
// A sitemap should only list final addresses.
const REDIRECTED_PATHS = new Set([
  "/about-us",
  "/resources/calculators",
  "/blogs/mobile-app-development-cost-startups-india",
]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, solutions, industries, blogs, caseStudies] = await Promise.all([
    fetchAllPublishedServices(),
    fetchAllPublishedSolutions(),
    fetchAllPublishedIndustries(),
    getBlogs().catch(() => []),
    getCaseStudies().catch(() => []),
  ]);
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();
  // Pass a date only when it is a real edit date: Google ignores lastmod on sites where it isn't accurate.
  const add = (path: string, lastModified?: string) => {
    if (REDIRECTED_PATHS.has(path) || entries.has(path)) return;
    entries.set(path, { url: `${SITE_URL}${path}`, lastModified });
  };

  const staticPaths = [
    ...Object.keys(keywordPages),
    "/about", "/blogs", "/case-studies", "/healthcare", "/privacy-terms",
    "/tools/crm-roi-calculator", "/tools/employee-onboarding-checklist",
  ];
  for (const path of staticPaths) add(path);

  for (const item of [...services, ...solutions, ...industries.map((item) => ({ ...item, category: "industries" }))]) {
    add(contentPagePath(item.category, item.slug), item.updatedAt);
  }

  for (const caseStudy of caseStudies) add(`/case-studies/${caseStudy.slug}`, caseStudy.updatedAt);

  for (const blog of blogs) add(`/blogs/${blog.slug}`, blog.updatedAt || blog.publishedAt);

  // A category page changes when one of its posts does.
  for (const category of getDynamicCategories(blogs)) {
    const editDates = blogs
      .filter((blog) => getCategorySlugForBlog(blog) === category.slug)
      .map((blog) => blog.updatedAt || blog.publishedAt)
      .sort();
    add(`/blogs/category/${category.slug}`, editDates.at(-1));
  }

  return [...entries.values()];
}
