import LabsPageTemplate from "@/components/labs/LabsPageTemplate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchSolutionPage } from "@/lib/servicePages";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sol = await fetchSolutionPage("healthcare", slug);
  if (sol) {
    return {
      title: sol.solution.seo?.metaTitle || sol.solution.hero.title,
      description: sol.solution.seo?.metaDesc || sol.solution.hero.intro,
      alternates: { canonical: `/healthcare/${slug}` },
    };
  }
  return {};
}

export default async function HealthcareSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sol = await fetchSolutionPage("healthcare", slug);
  if (sol) return <LabsPageTemplate page={sol.solution} shared={sol.shared} family={sol.solution.category} />;
  notFound();
}
