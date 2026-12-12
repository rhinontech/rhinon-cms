import AiCostCalculator from "@/components/AiCostCalculator";
import { KeywordPage, keywordMetadata } from "@/components/KeywordPage";

export const metadata = keywordMetadata("/ai-cost-calculator");

export default function AiCostCalculatorPage() {
  return (
    <KeywordPage path="/ai-cost-calculator" links={[{ href: "/get-a-proposal", label: "Get a build estimate" }]}>
      <AiCostCalculator />
    </KeywordPage>
  );
}
