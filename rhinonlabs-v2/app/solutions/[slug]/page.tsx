import LabsPageTemplate, { CRUMB } from "@/components/labs/LabsPageTemplate";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchSolutionPage } from "@/lib/servicePages";
import { labsPageJsonLd } from "@/lib/labsSchema";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchSolutionPage("solutions", slug);
  if (!data) return {};
  const title = data.solution.seo?.metaTitle || data.solution.hero.title;
  const description = data.solution.seo?.metaDesc || data.solution.hero.intro;
  const path = `/solutions/${slug}`;
  // openGraph/twitter replace the layout's objects rather than merging, so the image is restated here.
  const image = data.solution.seo?.ogImage || "/og-image.jpg";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: "Rhinon Labs",
      images: [{ url: image, width: 1200, height: 630, alt: "Rhinon Labs" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function SolutionSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await fetchSolutionPage("solutions", slug);
  if (!data) notFound();
  const page = data.solution;
  const jsonLd = labsPageJsonLd({
    path: `/solutions/${slug}`,
    name: page.nav || page.hero.title,
    description: page.seo?.metaDesc || page.hero.intro,
    crumb: CRUMB.solutions,
    faqs: page.faqs,
  });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LabsPageTemplate page={page} shared={data.shared} family={page.category} />
    </>
  );
}
