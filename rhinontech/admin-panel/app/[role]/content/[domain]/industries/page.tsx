// Industry pages are JSON files in rhinonlabs-v2/data/labsPages now, so this screen only holds their images.
// import { IndustriesManager } from "@/components/Admin/Content/IndustriesManager";
import { PageImageLibrary } from "@/components/Admin/Content/PageImages/PageImageLibrary";

export default function ContentIndustriesPage() {
  // return <IndustriesManager />;
  return <PageImageLibrary screen="industries" title="Industries" />;
}
