"use client";

import { TbBuilding } from "react-icons/tb";
import { ContentPageList } from "./PageEditor/PageEditorUi";

export function IndustriesManager() {
  return (
    <ContentPageList
      resource="industries"
      title="Industries"
      subtitle="Industry pages on the Rhinon Labs website. Published pages appear in the site's Industries menu."
      newLabel="New Industry"
      empty="No industry pages yet. Create your first one."
      icon={TbBuilding}
      listUrl="/content/industries/admin/list"
    />
  );
}
