import type { Metadata } from 'next';
import SolutionsLanding from '@/components/Pages/Solutions/SolutionsLanding';
import { getCaseStudies } from '@/lib/api';
import { fetchAllPublishedSolutions } from '@/lib/servicePages';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'AI Solutions and Automation for Business | RhinonLabs',
  description:
    'Explore AI automation, healthcare and hiring solutions, SaaS platforms, marketplaces and enterprise software from RhinonLabs.',
};

export default async function SolutionsHubPage() {
  const [solutions, caseStudies] = await Promise.all([
    fetchAllPublishedSolutions(),
    getCaseStudies().catch(() => []),
  ]);

  return <SolutionsLanding solutions={solutions} caseStudies={caseStudies} />;
}
