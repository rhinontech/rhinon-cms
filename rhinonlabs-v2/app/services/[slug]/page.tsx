import LabsPageTemplate from "@/components/labs/LabsPageTemplate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchServicePage } from "@/lib/servicePages";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchServicePage("services", slug);
  if (!data) return {};
  return {
    title: data.service.seo?.metaTitle || data.service.hero.title,
    description: data.service.seo?.metaDesc || data.service.hero.intro,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServiceSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await fetchServicePage("services", slug);
  if (!data) notFound();
  return <LabsPageTemplate page={data.service} shared={data.shared} family={data.service.category === "ai-ml" ? "ai-ml" : "services"} showStats />;
}
