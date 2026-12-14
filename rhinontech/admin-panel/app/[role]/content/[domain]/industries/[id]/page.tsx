import { redirect } from "next/navigation";

// Pages are JSON files in rhinonlabs-v2/data/labsPages now; the editor is retired and the list screen
// is the image library. Old links land there. Original code, kept for reference:
// import { IndustryPageEditor } from "@/components/Admin/Content/IndustryEditor/IndustryPageEditor";
// 
// export default async function EditIndustryPage({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params;
//   return <IndustryPageEditor id={id} />;
// }

export default async function EditIndustryPage({ params }: { params: Promise<{ role: string; domain: string; id: string }> }) {
  const { role, domain } = await params;
  redirect(`/${role}/content/${domain}/industries`);
}
