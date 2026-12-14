"use client";

import { TbSparkles } from "react-icons/tb";
import { ContentPageList } from "./PageEditor/PageEditorUi";

export function SolutionsManager() {
  return (
    <ContentPageList
      resource="solutions"
      title="Solutions"
      subtitle="Solution pages on the Rhinon Labs website. Published pages appear in the site's AI Solutions menu."
      newLabel="New Solution"
      empty="No solution pages yet. Create your first one."
      icon={TbSparkles}
      listUrl="/content/solutions/admin/list"
      showCategory
    />
  );
}
