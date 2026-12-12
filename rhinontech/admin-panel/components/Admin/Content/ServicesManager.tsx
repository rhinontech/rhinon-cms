"use client";

import { TbBriefcase } from "react-icons/tb";
import { ContentPageList } from "./PageEditor/PageEditorUi";

export function ServicesManager() {
  return (
    <ContentPageList
      resource="services"
      title="Services"
      subtitle="Service pages on the Rhinon Labs website. Published pages appear in the site's Services menu."
      newLabel="New Service"
      empty="No service pages yet. Create your first one."
      icon={TbBriefcase}
      listUrl="/content/services/admin/list"
      showCategory
    />
  );
}
