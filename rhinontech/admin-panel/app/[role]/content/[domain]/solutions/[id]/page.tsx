import { redirect } from "next/navigation";

// Pages are JSON files in rhinonlabs-v2/data/labsPages now; the editor is retired and the list screen
// is the image library. Old links land there. Original code, kept for reference:
// import { SolutionPageEditor } from "@/components/Admin/Content/SolutionEditor/SolutionPageEditor";
// 
// export default async function EditSolutionPage({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params;
//   return <SolutionPageEditor id={id} />;
// }

export default async function EditSolutionPage({ params }: { params: Promise<{ role: string; domain: string; id: string }> }) {
  const { role, domain } = await params;
  redirect(`/${role}/content/${domain}/solutions`);
}
