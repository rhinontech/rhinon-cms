import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { ...keywordMetadata("/how-we-work"), description: 'See how Rhinon Labs plans, builds, launches and supports digital products.' };
export default function HowWeWorkPage() { return <><CompanyLandingPage heading={keywordPages["/how-we-work"].heading} pageKey="how-we-work"/><KeywordGuide path="/how-we-work" /></>; }
