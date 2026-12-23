import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { ...keywordMetadata("/company/careers"), description: 'Build thoughtful software and AI products with the Rhinon Labs team.' };
export default function CareersPage() { return <><CompanyLandingPage heading={keywordPages["/company/careers"].heading} pageKey="careers"/><KeywordGuide path="/company/careers" /></>; }
