import ContentDirectory from "@/components/ContentDirectory";
import { keywordMetadata } from "@/components/KeywordPage";

export const revalidate = 60;
export const metadata = keywordMetadata("/ai-platforms");

export default function Page() {
  return <ContentDirectory category="ai-platforms" />;
}
