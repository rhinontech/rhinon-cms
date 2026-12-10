import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { title: 'Healthcare Data Engineering | RhinonLabs', description: 'Engineering considerations for software handling healthcare data and HIPAA-related safeguards.' };
export default function HipaaPage() { return <CompanyLandingPage pageKey="hipaa-compliance"/>; }
