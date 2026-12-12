import { KeywordPage, keywordMetadata } from "@/components/KeywordPage";

export const metadata = keywordMetadata("/faqs");

export default function Page() {
  return <KeywordPage path="/faqs" links={[
    { href: "/get-a-proposal", label: "Get a project estimate" },
    { href: "/how-we-work", label: "How we work" },
  ]} />;
}
