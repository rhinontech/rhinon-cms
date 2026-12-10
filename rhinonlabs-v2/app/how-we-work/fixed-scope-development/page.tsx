import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { title: 'Fixed-Scope Development | RhinonLabs', description: 'Plan a software project with a defined scope, milestones and price.' };
export default function FixedScopePage() { return <CompanyLandingPage pageKey="fixed-scope-development"/>; }
