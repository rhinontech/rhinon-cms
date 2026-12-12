import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { ...keywordMetadata("/gdpr-compliance"), description: 'Plan privacy controls and data handling workflows into your product.' };
export default function GdprPage() { return <><CompanyLandingPage heading={keywordPages["/gdpr-compliance"].heading} pageKey="gdpr-compliance"/><KeywordGuide path="/gdpr-compliance" /></>; }
