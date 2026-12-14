import ContentDirectory from "@/components/ContentDirectory";
import { keywordMetadata } from "@/components/KeywordPage";

export const revalidate = 60;
export const metadata = keywordMetadata("/hire-developers");

export default function Page() {
  return <ContentDirectory category="hire-developers" />;
}
