import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { ...keywordMetadata("/ip-protection"), description: 'Learn how project agreements can define confidentiality, ownership and code handover.' };
export default function IpProtectionPage() { return <><CompanyLandingPage heading={keywordPages["/ip-protection"].heading} pageKey="ip-protection"/><KeywordGuide path="/ip-protection" /></>; }
