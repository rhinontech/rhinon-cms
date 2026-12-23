import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import ServicesLanding from '@/components/Pages/Services/ServicesLanding';
import { getCaseStudies } from '@/lib/api';

export const metadata: Metadata = {
  ...keywordMetadata("/services"),
  description:
    'Explore AI, mobile, web, cloud and product engineering services from Rhinon Labs. Get a clear scope and estimate from a senior engineering team.',
};

export default async function ServicesPage() {
  const caseStudies = await getCaseStudies().catch(() => []);
  return <><ServicesLanding heading={keywordPages["/services"].heading} caseStudies={caseStudies} /><KeywordGuide path="/services" /></>;
}
