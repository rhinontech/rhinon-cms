import keywordPages from "@/data/keywordPages.json";
import HomeLanding from "@/components/HomeLanding";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import { getCaseStudies } from "@/lib/api";

export const metadata = keywordMetadata("/");
export const revalidate = 300;

export default async function HomePage() {
  const caseStudies = await getCaseStudies().catch(() => []);
  return <><HomeLanding heading={keywordPages["/"].heading} caseStudies={caseStudies} /><KeywordGuide path="/" /></>;
}
