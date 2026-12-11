import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { title: 'How We Work | RhinonLabs', description: 'See how RhinonLabs plans, builds, launches and supports digital products.' };
export default function HowWeWorkPage() { return <CompanyLandingPage pageKey="how-we-work"/>; }
