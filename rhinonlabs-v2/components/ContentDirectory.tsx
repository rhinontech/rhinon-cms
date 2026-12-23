import Link from "next/link";
import { KeywordPage } from "@/components/KeywordPage";
import { contentPagePath, type DirectoryCategory } from "@/lib/contentPaths";
import { fetchAllPublishedSolutions } from "@/lib/servicePages";

export default async function ContentDirectory({ category }: { category: DirectoryCategory }) {
  const pages = await fetchAllPublishedSolutions(category);
  return (
    <KeywordPage path={`/${category}`} links={[{ href: "/schedule-call", label: "Book a discovery call" }]}>
      <section className="mx-auto max-w-8xl box-content px-5 py-12 sm:px-8">
        <h2 className="mb-5 font-display text-2xl font-bold">Explore {category === "hire-developers" ? "developer roles" : category === "ai-platforms" ? "AI platforms" : "technologies"}</h2>
        {pages.length ? (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pages.map(({ nav, slug }) => (
              <li key={slug}><Link className="block rounded-xl border border-[#E3E8F2] p-4 font-semibold hover:border-[#AAB8FF] hover:text-[#002C70]" href={contentPagePath(category, slug)}>{nav}</Link></li>
            ))}
          </ul>
        ) : <p className="text-[#4A5670]">Contact us to discuss your requirements.</p>}
      </section>
    </KeywordPage>
  );
}
