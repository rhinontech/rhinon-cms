import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { title: 'IP Protection | RhinonLabs', description: 'Learn how project agreements can define confidentiality, ownership and code handover.' };
export default function IpProtectionPage() { return <CompanyLandingPage pageKey="ip-protection"/>; }
