import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import SolutionPageTemplate from "@/components/SolutionPageTemplate";
import { fetchServicePage, fetchSolutionPage } from "@/lib/servicePages";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sol = await fetchSolutionPage("healthcare", slug);
  if (sol) {
    return {
      title: sol.solution.seo?.metaTitle || sol.solution.hero.title,
      description: sol.solution.seo?.metaDesc || sol.solution.hero.intro,
    };
  }
  const svc = await fetchServicePage("healthcare", slug);
  if (!svc) return {};
  return {
    title: svc.service.seo?.metaTitle || svc.service.hero.title,
    description: svc.service.seo?.metaDesc || svc.service.hero.intro,
  };
}

export default async function HealthcareSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sol = await fetchSolutionPage("healthcare", slug);
  if (sol) return <SolutionPageTemplate s={sol.solution} shared={sol.shared} />;
  const svc = await fetchServicePage("healthcare", slug);
  if (svc) return <ServicePageTemplate s={svc.service} shared={svc.shared} />;
  notFound();
}
