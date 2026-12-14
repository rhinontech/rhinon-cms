import { SolutionPageEditor } from "@/components/Admin/Content/SolutionEditor/SolutionPageEditor";

export default async function EditSolutionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SolutionPageEditor id={id} />;
}
