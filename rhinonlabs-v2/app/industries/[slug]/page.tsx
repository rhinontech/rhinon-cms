import LabsPageTemplate from "@/components/labs/LabsPageTemplate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchIndustryPage } from "@/lib/servicePages";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchIndustryPage(slug);
  if (!data) return {};
  return {
    title: data.industry.seo?.metaTitle || data.industry.hero.title,
    description: data.industry.seo?.metaDesc || data.industry.hero.intro,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustrySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await fetchIndustryPage(slug);
  if (!data) notFound();
  return <LabsPageTemplate page={data.industry} shared={data.shared} family="industries" />;
}
