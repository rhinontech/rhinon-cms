import LabsPageTemplate from "@/components/labs/LabsPageTemplate";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { contentPagePath, isDirectoryCategory } from "@/lib/contentPaths";
import { fetchSolutionPage } from "@/lib/servicePages";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string; detail: string }> };

async function fetchDirectoryPage({ params }: Props) {
  const { slug: category, detail: slug } = await params;
  if (!isDirectoryCategory(category)) notFound();
  const data = await fetchSolutionPage(category, slug);
  if (!data) notFound();
  const path = contentPagePath(category, slug);
  if (path !== `/${category}/${slug}`) permanentRedirect(path);
  return { ...data, path };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { solution, path } = await fetchDirectoryPage(props);
  return {
    title: solution.seo?.metaTitle || solution.hero.title,
    description: solution.seo?.metaDesc || solution.hero.intro,
    alternates: { canonical: path },
  };
}

export default async function DirectoryDetailPage(props: Props) {
  const { solution, shared } = await fetchDirectoryPage(props);
  return <LabsPageTemplate page={solution} shared={shared} family={solution.category} />;
}
