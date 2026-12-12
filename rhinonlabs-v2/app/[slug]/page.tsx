import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { contentPagePath } from "@/lib/contentPaths";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";
import IndustryPageTemplate from "@/components/IndustryPageTemplate";
import { fetchIndustryPage, fetchServicePage, fetchSolutionPage } from "@/lib/servicePages";

export const revalidate = 60;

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

  if (slug === "hire-software-development-team") {
    const team = await fetchSolutionPage("hire-developers", slug);
    if (team) return { type: "solution" as const, data: team };
  }

  const regional = await fetchSolutionPage("regional", slug);
  if (regional) return { type: "solution" as const, data: regional };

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
      alternates: { canonical: contentPagePath(match.data.service.category, slug) },
    };
  }
  if (match.type === "industry") {
    return {
      title: match.data.industry.seo?.metaTitle || match.data.industry.hero.title,
      description: match.data.industry.seo?.metaDesc || match.data.industry.hero.intro,
      alternates: { canonical: contentPagePath("industries", slug) },
    };
  }
  return {
    title: match.data.solution.seo?.metaTitle || match.data.solution.hero.title,
    description: match.data.solution.seo?.metaDesc || match.data.solution.hero.intro,
    alternates: { canonical: contentPagePath(match.data.solution.category, slug) },
  };
}

export default async function TopLevelSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const match = await resolveTopLevel(slug);
  if (!match) notFound();
  const category = match.type === "industry" ? "industries" :
    match.type === "service" ? match.data.service.category : match.data.solution.category;
  const canonical = contentPagePath(category, slug);
  if (canonical !== `/${slug}`) permanentRedirect(canonical);

  if (match.type === "service") {
    return <ServicePageTemplate s={match.data.service} shared={match.data.shared} />;
  }
  if (match.type === "industry") {
    return <IndustryPageTemplate s={match.data.industry} shared={match.data.shared} />;
  }
  return <SolutionPageTemplate s={match.data.solution} shared={match.data.shared} />;
}
