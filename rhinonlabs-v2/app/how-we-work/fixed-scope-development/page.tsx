import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import type { Metadata } from 'next';
import CompanyLandingPage from '@/components/Pages/Company/CompanyLandingPage';
export const metadata: Metadata = { ...keywordMetadata("/how-we-work/fixed-scope-development"), description: 'Plan a software project with a defined scope, milestones and price.' };
export default function FixedScopePage() { return <><CompanyLandingPage heading={keywordPages["/how-we-work/fixed-scope-development"].heading} pageKey="fixed-scope-development"/><KeywordGuide path="/how-we-work/fixed-scope-development" /></>; }
