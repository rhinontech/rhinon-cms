import type { ServiceCategory, ServicePageData, SharedData } from "@/types/servicePage";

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
