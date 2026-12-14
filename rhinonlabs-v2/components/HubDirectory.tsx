import Link from "next/link";
import { getHubDirectory, groupAnchor } from "@/lib/navMenus";

/** Full, grouped list of a hub's published pages; the menu's "See all" links land on these anchors. */
export default async function HubDirectory({ hub, title }: { hub: "services" | "solutions" | "industries"; title: string }) {
  const groups = await getHubDirectory(hub);
  if (!groups.length) return null;
  return (
    <section id="all" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-16 sm:px-8">
      <h2 className="mb-10 font-display text-3xl font-bold tracking-tight text-[#0B0F19]">{title}</h2>
      <div className="space-y-12">
        {groups.map((group) => (
          <div key={group.title} id={groupAnchor(group.title)} className="scroll-mt-28">
            <h3 className="mb-4 font-label text-xs font-semibold uppercase tracking-[0.12em] text-[#6B7891]">
              {group.href && !group.href.includes("#") ? (
                <Link href={group.href} className="hover:text-[#1C2BFF]">{group.title} →</Link>
              ) : (
                group.title
              )}
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-xl border border-[#E3E8F2] p-4 font-semibold text-[#0B0F19] hover:border-[#AAB8FF] hover:text-[#1C2BFF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
