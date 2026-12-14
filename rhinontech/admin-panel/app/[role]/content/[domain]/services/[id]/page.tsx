import { redirect } from "next/navigation";

// Pages are JSON files in rhinonlabs-v2/data/labsPages now; the editor is retired and the list screen
// is the image library. Old links land there. Original code, kept for reference:
// import { ServicePageEditor } from "@/components/Admin/Content/ServiceEditor/ServicePageEditor";
// 
// export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params;
//   return <ServicePageEditor id={id} />;
// }

export default async function EditServicePage({ params }: { params: Promise<{ role: string; domain: string; id: string }> }) {
  const { role, domain } = await params;
  redirect(`/${role}/content/${domain}/services`);
}
