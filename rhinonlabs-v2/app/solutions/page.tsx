import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchAllPublishedSolutions } from "@/lib/servicePages";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "AI Solutions & Automation | Rhinon Labs",
  description:
    "Explore custom AI automation, healthcare software, and enterprise solutions engineered by Rhinon Labs.",
};

export default async function SolutionsHubPage() {
  const solutions = await fetchAllPublishedSolutions();

  return (
    <div className="bg-white text-[#0B0F19]">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] font-label text-[11px] uppercase tracking-[0.14em] font-semibold mb-6">
          AI Solutions
        </div>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0B0F19] max-w-3xl mx-auto leading-[1.08]">
          Ready to deploy <span className="text-[#1C2BFF]">AI automation</span> for your business.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A5670] max-w-2xl mx-auto">
          From sales and operations automation to HIPAA-ready healthcare systems, explore our production solutions.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        {solutions.length === 0 ? (
          <div className="p-12 text-center rounded-3xl border border-gray-200 bg-[#F2F5FC] text-sm text-[#4A5670]">
            No published solutions yet. Publish solutions from the Admin Panel to see them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((sol) => (
              <Link
                key={`${sol.category}-${sol.slug}`}
                href={`/${sol.slug}`}
                className="group p-7 rounded-3xl border border-gray-200 bg-white hover:bg-[#F2F5FC] hover:border-[#1C2BFF]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="font-label text-[11px] uppercase tracking-wider text-[#1C2BFF] font-semibold">
                    {sol.category}
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#0B0F19] group-hover:text-[#1C2BFF] transition-colors">
                    {sol.nav}
                  </h2>
                </div>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0F19] group-hover:text-[#1C2BFF]">
                  <span>Explore solution</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
