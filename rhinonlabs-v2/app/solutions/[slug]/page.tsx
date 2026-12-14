import LabsPageTemplate from "@/components/labs/LabsPageTemplate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchSolutionPage } from "@/lib/servicePages";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchSolutionPage("solutions", slug);
  if (!data) return {};
  return {
    title: data.solution.seo?.metaTitle || data.solution.hero.title,
    description: data.solution.seo?.metaDesc || data.solution.hero.intro,
    alternates: { canonical: `/solutions/${slug}` },
  };
}

export default async function SolutionSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await fetchSolutionPage("solutions", slug);
  if (!data) notFound();
  return <LabsPageTemplate page={data.solution} shared={data.shared} family={data.solution.category} />;
}
