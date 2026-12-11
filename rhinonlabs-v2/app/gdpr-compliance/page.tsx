import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { title: 'Privacy Engineering | RhinonLabs', description: 'Plan privacy controls and data handling workflows into your product.' };
export default function GdprPage() { return <CompanyLandingPage pageKey="gdpr-compliance"/>; }
