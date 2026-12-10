import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { title: 'Careers | RhinonLabs', description: 'Build thoughtful software and AI products with the RhinonLabs team.' };
export default function CareersPage() { return <CompanyLandingPage pageKey="careers"/>; }
