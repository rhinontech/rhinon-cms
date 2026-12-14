import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { ...keywordMetadata("/hipaa-compliance"), description: 'Engineering considerations for software handling healthcare data and HIPAA-related safeguards.' };
export default function HipaaPage() { return <><CompanyLandingPage heading={keywordPages["/hipaa-compliance"].heading} pageKey="hipaa-compliance"/><KeywordGuide path="/hipaa-compliance" /></>; }
