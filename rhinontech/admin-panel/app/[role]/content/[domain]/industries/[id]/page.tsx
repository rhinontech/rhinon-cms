import { IndustryPageEditor } from "@/components/Admin/Content/IndustryEditor/IndustryPageEditor";

export default async function EditIndustryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <IndustryPageEditor id={id} />;
}
