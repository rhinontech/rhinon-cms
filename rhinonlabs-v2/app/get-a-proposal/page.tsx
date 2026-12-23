import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import ContactUs from "@/components/Pages/ContactUs/ContactUs";
import keywordPages from "@/data/keywordPages.json";

export const metadata = keywordMetadata("/get-a-proposal");

export default function GetAProposalPage() {
  return (
    <>
      <ContactUs heading={keywordPages["/get-a-proposal"].heading} source="get_a_proposal_page" />
      <KeywordGuide path="/get-a-proposal" />
    </>
  );
}
