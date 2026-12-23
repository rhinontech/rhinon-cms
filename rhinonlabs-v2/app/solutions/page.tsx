import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import SolutionsLanding from '@/components/Pages/Solutions/SolutionsLanding';
import { getCaseStudies } from '@/lib/api';

export const revalidate = 300;

export const metadata: Metadata = {
  ...keywordMetadata("/solutions"),
  description:
    'Explore AI automation, healthcare and hiring solutions, SaaS platforms, marketplaces and enterprise software from Rhinon Labs.',
};

export default async function SolutionsHubPage() {
  const caseStudies = await getCaseStudies().catch(() => []);
  return <><SolutionsLanding heading={keywordPages["/solutions"].heading} caseStudies={caseStudies} /><KeywordGuide path="/solutions" /></>;
}
