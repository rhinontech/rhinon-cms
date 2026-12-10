import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fetchAllPublishedIndustries } from "@/lib/servicePages";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Industries We Serve | Rhinon Labs",
  description:
    "Domain expertise across Healthcare, Fintech, Retail & Ecommerce, Logistics, Real Estate, and eLearning.",
};

export default async function IndustriesHubPage() {
  const industries = await fetchAllPublishedIndustries();

  return (
    <div className="bg-white text-[#0B0F19]">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] font-label text-[11px] uppercase tracking-[0.14em] font-semibold mb-6">
          Industries
        </div>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0B0F19] max-w-3xl mx-auto leading-[1.08]">
          Domain expertise where <span className="text-[#1C2BFF]">compliance and scale</span> matter.
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#4A5670] max-w-2xl mx-auto">
          Custom software, mobile apps, and AI platforms built for regulated and high-growth industries.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        {industries.length === 0 ? (
          <div className="p-12 text-center rounded-3xl border border-gray-200 bg-[#F2F5FC] text-sm text-[#4A5670]">
            No published industries yet. Publish industries from the Admin Panel to see them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/${ind.slug}`}
                className="group p-7 rounded-3xl border border-gray-200 bg-white hover:bg-[#F2F5FC] hover:border-[#1C2BFF]/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <h2 className="font-display text-xl font-bold text-[#0B0F19] group-hover:text-[#1C2BFF] transition-colors">
                  {ind.nav}
                </h2>
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0F19] group-hover:text-[#1C2BFF]">
                  <span>Explore industry</span>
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
