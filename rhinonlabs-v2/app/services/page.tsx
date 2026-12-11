import type { Metadata } from 'next';
import ServicesLanding from '@/components/Pages/Services/ServicesLanding';
import { getCaseStudies } from '@/lib/api';

export const metadata: Metadata = {
  title: 'AI and Software Development Services | RhinonLabs',
  description:
    'Explore AI, mobile, web, cloud and product engineering services from RhinonLabs. Get a clear scope and estimate from a senior engineering team.',
};

export default async function ServicesPage() {
  const caseStudies = await getCaseStudies().catch(() => []);
  return <ServicesLanding caseStudies={caseStudies} />;
}
