// Service pages are JSON files in rhinonlabs-v2/data/labsPages now, so this screen only holds their images.
// import { ServicesManager } from "@/components/Admin/Content/ServicesManager";
import { PageImageLibrary } from "@/components/Admin/Content/PageImages/PageImageLibrary";

export default function ContentServicesPage() {
  // return <ServicesManager />;
  return <PageImageLibrary screen="services" title="Services" />;
}
