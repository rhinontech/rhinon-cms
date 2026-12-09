import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { fetchServicePage } from "@/lib/servicePages";

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchServicePage("services", slug);
  if (!data) return {};
  return {
    title: data.service.seo?.metaTitle || data.service.hero.title,
    description: data.service.seo?.metaDesc || data.service.hero.intro,
  };
}

export default async function TopLevelServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await fetchServicePage("services", slug);
  if (!data) notFound();
  return <ServicePageTemplate s={data.service} shared={data.shared} />;
}
