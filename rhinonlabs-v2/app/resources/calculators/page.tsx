import { KeywordPage, keywordMetadata } from "@/components/KeywordPage";

export const metadata = keywordMetadata("/resources/calculators");

export default function Page() {
  return <KeywordPage path="/resources/calculators" links={[
    { href: "/ai-cost-calculator", label: "AI cost calculator" },
    { href: "/tools/crm-roi-calculator", label: "CRM ROI calculator" },
    { href: "/get-a-proposal", label: "Request a project estimate" },
  ]} />;
}
