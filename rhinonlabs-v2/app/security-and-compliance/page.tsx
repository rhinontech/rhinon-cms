import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { ...keywordMetadata("/security-and-compliance"), description: 'Learn how Rhinon Labs plans practical security controls into software delivery.' };
export default function SecurityPage() { return <><CompanyLandingPage heading={keywordPages["/security-and-compliance"].heading} pageKey="security-and-compliance"/><KeywordGuide path="/security-and-compliance" /></>; }
