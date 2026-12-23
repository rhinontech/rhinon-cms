import type { ServiceCategory, ServicePageData, SharedData } from "@/types/servicePage";
import type { SolutionCategory, SolutionPageData } from "@/types/solutionPage";
import type { IndustryPageData } from "@/types/industryPage";
// import { getCaseStudies, type CaseStudy } from "@/lib/api";
import { flagshipFirst, type CaseStudy } from "@/lib/api";
import localCaseStudies from "@/data/labsPages/caseStudies.json";
import { getLabsPage, listLabsPages } from "@/lib/labsPages";

// Pages now come from the JSON files in data/labsPages (see lib/labsPages.ts), not the backend.
// The old backend calls are kept below, commented out, in case we switch back.
// const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.rhinontech.in";

function toDeliveredWork(caseStudies: CaseStudy[]): SharedData["projects"] {
  return caseStudies.map((caseStudy) => ({
    title: caseStudy.title,
    category: caseStudy.industry || caseStudy.category || "Case study",
    description: caseStudy.description,
    image: caseStudy.image || caseStudy.images?.[0] || undefined,
    url: `/case-studies/${caseStudy.slug}`,
    client: caseStudy.client || undefined,
    liveLink: caseStudy.liveLink || undefined,
    timeline: caseStudy.timeline || undefined,
    live: true,
    stats: (caseStudy.stats || []).map((stat) => ({
      value: `${stat.value}${stat.suffix || ""}`,
      label: stat.label,
    })),
    tags: [...new Set([caseStudy.industry, caseStudy.category].filter((tag): tag is string => Boolean(tag)))],
  }));
}

async function attachDeliveredWork<T extends { shared: SharedData }>(data: T): Promise<T> {
  // "Delivered work" cards now come from data/labsPages/caseStudies.json (a copy of the live case studies).
  // const caseStudies = await getCaseStudies().catch(() => []);
  const caseStudies = flagshipFirst(localCaseStudies as CaseStudy[]);
  return { ...data, shared: { ...data.shared, projects: toDeliveredWork(caseStudies) } };
}

export async function fetchServicePage(
  category: ServiceCategory,
  slug: string
): Promise<{ service: ServicePageData; shared: SharedData } | null> {
  // try {
  //   const res = await fetch(`${API_BASE}/content/services/${category}/${slug}`, {
  //     next: { revalidate: 60 },
  //   });
  //   if (!res.ok) return null;
  //   const data = await res.json();
  //   if (!data?.service) return null;
  //   return await attachDeliveredWork(data);
  // } catch {
  //   return null;
  // }
  const data = getLabsPage("service", slug, category);
  if (!data) return null;
  return await attachDeliveredWork({ service: data.page as unknown as ServicePageData, shared: data.shared });
}

export async function fetchSolutionPage(
  category: SolutionCategory,
  slug: string
): Promise<{ solution: SolutionPageData; shared: SharedData } | null> {
  // try {
  //   const res = await fetch(`${API_BASE}/content/solutions/${category}/${slug}`, {
  //     next: { revalidate: 60 },
  //   });
  //   if (!res.ok) return null;
  //   const data = await res.json();
  //   if (!data?.solution) return null;
  //   return await attachDeliveredWork(data);
  // } catch {
  //   return null;
  // }
  const data = getLabsPage("solution", slug, category);
  if (!data) return null;
  return await attachDeliveredWork({ solution: data.page as unknown as SolutionPageData, shared: data.shared });
}

export async function fetchIndustryPage(
  slug: string
): Promise<{ industry: IndustryPageData; shared: SharedData } | null> {
  // try {
  //   const res = await fetch(`${API_BASE}/content/industries/${slug}`, {
  //     next: { revalidate: 60 },
  //   });
  //   if (!res.ok) return null;
  //   const data = await res.json();
  //   if (!data?.industry) return null;
  //   return await attachDeliveredWork(data);
  // } catch {
  //   return null;
  // }
  const data = getLabsPage("industry", slug);
  if (!data) return null;
  return await attachDeliveredWork({ industry: data.page as unknown as IndustryPageData, shared: data.shared });
}

export async function fetchAllPublishedIndustries(): Promise<
  { slug: string; nav: string; updatedAt?: string }[]
> {
  // try {
  //   const res = await fetch(`${API_BASE}/content/industries`, {
  //     next: { revalidate: 300 },
  //   });
  //   if (!res.ok) return [];
  //   const data = await res.json();
  //   return data?.industries || [];
  // } catch {
  //   return [];
  // }
  return listLabsPages("industry");
}

export async function fetchAllPublishedSolutions(category?: SolutionCategory): Promise<
  { slug: string; category: SolutionCategory; nav: string; updatedAt?: string }[]
> {
  // try {
  //   const qs = category ? `?category=${category}` : "";
  //   const res = await fetch(`${API_BASE}/content/solutions${qs}`, {
  //     next: { revalidate: 300 },
  //   });
  //   if (!res.ok) return [];
  //   const data = await res.json();
  //   return data?.solutions || [];
  // } catch {
  //   return [];
  // }
  return listLabsPages("solution", category) as { slug: string; category: SolutionCategory; nav: string; updatedAt?: string }[];
}

export async function fetchAllPublishedServices(category?: ServiceCategory): Promise<
  { slug: string; category: ServiceCategory; nav: string; updatedAt?: string }[]
> {
  // try {
  //   const qs = category ? `?category=${category}` : "";
  //   const res = await fetch(`${API_BASE}/content/services${qs}`, {
  //     next: { revalidate: 300 },
  //   });
  //   if (!res.ok) return [];
  //   const data = await res.json();
  //   return data?.services || [];
  // } catch {
  //   return [];
  // }
  return listLabsPages("service", category) as { slug: string; category: ServiceCategory; nav: string; updatedAt?: string }[];
}
