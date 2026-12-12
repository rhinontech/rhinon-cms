import keywordPages from "@/data/keywordPages.json";
import HomeLanding from "@/components/HomeLanding";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";

export const metadata = keywordMetadata("/");

export default function HomePage() {
  return <><HomeLanding heading={keywordPages["/"].heading} /><KeywordGuide path="/" /></>;
}
