import type { ServiceCategory, ServicePageData, SharedData } from "@/types/servicePage";
import type { SolutionCategory, SolutionPageData } from "@/types/solutionPage";
import type { IndustryPageData } from "@/types/industryPage";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.rhinontech.in";

export async function fetchServicePage(
  category: ServiceCategory,
  slug: string
): Promise<{ service: ServicePageData; shared: SharedData } | null> {
  try {
    const res = await fetch(`${API_BASE}/content/services/${category}/${slug}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.service) return null;
    return data;
  } catch {
    return null;
  }
}

export async function fetchSolutionPage(
  category: SolutionCategory,
  slug: string
): Promise<{ solution: SolutionPageData; shared: SharedData } | null> {
  try {
    const res = await fetch(`${API_BASE}/content/solutions/${category}/${slug}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.solution) return null;
    return data;
  } catch {
    return null;
  }
}

export async function fetchIndustryPage(
  slug: string
): Promise<{ industry: IndustryPageData; shared: SharedData } | null> {
  try {
    const res = await fetch(`${API_BASE}/content/industries/${slug}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.industry) return null;
    return data;
  } catch {
    return null;
  }
}

export async function fetchAllPublishedIndustries(): Promise<
  { slug: string; nav: string; updatedAt?: string }[]
> {
  try {
    const res = await fetch(`${API_BASE}/content/industries`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data?.industries || [];
  } catch {
    return [];
  }
}

export async function fetchAllPublishedSolutions(category?: SolutionCategory): Promise<
  { slug: string; category: SolutionCategory; nav: string; updatedAt?: string }[]
> {
  try {
    const qs = category ? `?category=${category}` : "";
    const res = await fetch(`${API_BASE}/content/solutions${qs}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data?.solutions || [];
  } catch {
    return [];
  }
}

export async function fetchAllPublishedServices(category?: ServiceCategory): Promise<
  { slug: string; category: ServiceCategory; nav: string; updatedAt?: string }[]
> {
  try {
    const qs = category ? `?category=${category}` : "";
    const res = await fetch(`${API_BASE}/content/services${qs}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data?.services || [];
  } catch {
    return [];
  }
}
