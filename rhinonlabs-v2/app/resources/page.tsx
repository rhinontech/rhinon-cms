import { KeywordPage, keywordMetadata } from "@/components/KeywordPage";

export const metadata = keywordMetadata("/resources");

export default function Page() {
  return <KeywordPage path="/resources" links={[
    { href: "/resources/calculators", label: "Calculators" },
    { href: "/tools", label: "Tools" },
    { href: "/blogs", label: "Engineering articles" },
    { href: "/case-studies", label: "Case studies" },
  ]} />;
}
