import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { title: 'Security and Compliance | RhinonLabs', description: 'Learn how RhinonLabs plans practical security controls into software delivery.' };
export default function SecurityPage() { return <CompanyLandingPage pageKey="security-and-compliance"/>; }
