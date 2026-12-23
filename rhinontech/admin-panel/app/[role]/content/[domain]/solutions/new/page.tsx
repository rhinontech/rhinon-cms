import { redirect } from "next/navigation";

// Pages are JSON files in rhinonlabs-v2/data/labsPages now; the editor is retired and the list screen
// is the image library. Old links land there. Original code, kept for reference:
// import { SolutionPageEditor } from "@/components/Admin/Content/SolutionEditor/SolutionPageEditor";
// 
// export default function NewSolutionPage() {
//   return <SolutionPageEditor />;
// }

export default async function NewSolutionPage({ params }: { params: Promise<{ role: string; domain: string }> }) {
  const { role, domain } = await params;
  redirect(`/${role}/content/${domain}/solutions`);
}
