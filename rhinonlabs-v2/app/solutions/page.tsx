import HubDirectory from "@/components/HubDirectory";
import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import SolutionsLanding from '@/components/Pages/Solutions/SolutionsLanding';
import { getCaseStudies } from '@/lib/api';
import { fetchAllPublishedSolutions } from '@/lib/servicePages';

export const revalidate = 300;

export const metadata: Metadata = {
  ...keywordMetadata("/solutions"),
  description:
    'Explore AI automation, healthcare and hiring solutions, SaaS platforms, marketplaces and enterprise software from RhinonLabs.',
};

export default async function SolutionsHubPage() {
  const [solutions, caseStudies] = await Promise.all([
    fetchAllPublishedSolutions(),
    getCaseStudies().catch(() => []),
  ]);

  return <><SolutionsLanding heading={keywordPages["/solutions"].heading} solutions={solutions} caseStudies={caseStudies} /><HubDirectory hub="solutions" title="All solutions" /><KeywordGuide path="/solutions" /></>;
}
