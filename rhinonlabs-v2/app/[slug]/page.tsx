import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";
import IndustryPageTemplate from "@/components/IndustryPageTemplate";
import { fetchIndustryPage, fetchServicePage, fetchSolutionPage } from "@/lib/servicePages";

export const revalidate = 300;

async function resolveTopLevel(slug: string) {
  const svc = await fetchServicePage("services", slug);
  if (svc) return { type: "service" as const, data: svc };

  const sol = await fetchSolutionPage("solutions", slug);
  if (sol) return { type: "solution" as const, data: sol };

  const aiSvc = await fetchServicePage("ai-ml", slug);
  if (aiSvc) return { type: "service" as const, data: aiSvc };

  const aiSol = await fetchSolutionPage("ai-ml", slug);
  if (aiSol) return { type: "solution" as const, data: aiSol };

  const hcSol = await fetchSolutionPage("healthcare", slug);
  if (hcSol) return { type: "solution" as const, data: hcSol };

  const ind = await fetchIndustryPage(slug);
  if (ind) return { type: "industry" as const, data: ind };

  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const match = await resolveTopLevel(slug);
  if (!match) return {};
  if (match.type === "service") {
    return {
      title: match.data.service.seo?.metaTitle || match.data.service.hero.title,
      description: match.data.service.seo?.metaDesc || match.data.service.hero.intro,
    };
  }
  if (match.type === "industry") {
    return {
      title: match.data.industry.seo?.metaTitle || match.data.industry.hero.title,
      description: match.data.industry.seo?.metaDesc || match.data.industry.hero.intro,
    };
  }
  return {
    title: match.data.solution.seo?.metaTitle || match.data.solution.hero.title,
    description: match.data.solution.seo?.metaDesc || match.data.solution.hero.intro,
  };
}

export default async function TopLevelSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const match = await resolveTopLevel(slug);
  if (!match) notFound();
  if (match.type === "service") {
    return <ServicePageTemplate s={match.data.service} shared={match.data.shared} />;
  }
  if (match.type === "industry") {
    return <IndustryPageTemplate s={match.data.industry} shared={match.data.shared} />;
  }
  return <SolutionPageTemplate s={match.data.solution} shared={match.data.shared} />;
}
