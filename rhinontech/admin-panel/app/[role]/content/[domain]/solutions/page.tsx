// Solution pages are JSON files in rhinonlabs-v2/data/labsPages now, so this screen only holds their images.
// import { SolutionsManager } from "@/components/Admin/Content/SolutionsManager";
import { PageImageLibrary } from "@/components/Admin/Content/PageImages/PageImageLibrary";

export default function ContentSolutionsPage() {
  // return <SolutionsManager />;
  return <PageImageLibrary screen="solutions" title="AI Solutions" />;
}
