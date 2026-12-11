"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { motion, Variants } from "framer-motion";
import type { CaseStudy } from "@/lib/api";
import { Button } from "@/components/ui/button";
import SchedulerModal from "@/components/CTA/SchedulerModal";

const FALLBACK_COVER = "/images/background/q3lzdr4u88731.jpg";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0.9, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0.9 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function CaseStudiesIndex({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);

  const filteredAll = caseStudies.filter((cs) => {
    const query = searchQuery.toLowerCase();
    return (
      cs.title.toLowerCase().includes(query) ||
      cs.description.toLowerCase().includes(query) ||
      (cs.category && cs.category.toLowerCase().includes(query)) ||
      (cs.industry && cs.industry.toLowerCase().includes(query)) ||
      (cs.client && cs.client.toLowerCase().includes(query))
    );
  });

  const recentCaseStudies = caseStudies.slice(0, 2);
  const displayedAll = searchQuery ? filteredAll : caseStudies.slice(2);

  return (
    <div className="landing-polish blog-theme min-h-screen bg-white relative selection:bg-[#1C2BFF]/50 flex flex-col pt-32 pb-24 overflow-hidden">
      {/* Background Image with Mask matching Home Page theme */}
      <div className="absolute inset-0 top-64 max-sm:top-52 -z-10 opacity-30 pointer-events-none">
        <div className="mask-[linear-gradient(to_bottom,transparent,white_30%,white_60%,transparent)] mask-mode:luminance relative w-full h-full">
          <div
            aria-hidden="true"
            // Decorative only: a CSS background, not an <img>, so search engines
            // never pick it as the page's thumbnail (they did, in Google results).
            className="site-bg absolute inset-0 bg-cover bg-center"
          />
        </div>
      </div>

      <div className="grow flex flex-col items-center">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center text-center mb-16 px-6 max-w-3xl"
        >
          <motion.div
            variants={fadeUpVariant}
            className="mb-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gray-200 bg-[#F2F5FC] backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#1C2BFF] animate-pulse" />
            <span className="text-xs font-medium tracking-widest text-[#1C2BFF] uppercase font-sans">
              Rhinon Labs Work
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUpVariant}
            className="font-display text-[42px] sm:text-5xl md:text-7xl font-extrabold leading-[1.06] tracking-[-0.04em] text-transparent bg-clip-text bg-linear-to-b from-[#0B0F19] to-[#4A5670] mb-6 py-2"
          >
            Selected{" "}
            <span className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Works
            </span>
          </motion.h1>
          <motion.p variants={fadeUpVariant} className="text-[#0B0F19]/85 sm:text-lg max-w-2xl mx-auto mb-5 px-4 leading-relaxed">
            Mission-critical digital platforms for forward-thinking enterprises — scalable, high-performance tools
            that drive business growth.
          </motion.p>
          <motion.div variants={fadeUpVariant} className="max-w-2xl mx-auto mb-8 px-4 space-y-4">
            <p className="text-[#4A5670] text-sm sm:text-[15px] leading-relaxed">
              Every project below was built from scratch by our team — no templates, no off-the-shelf platforms. We work
              directly with founders and ops leads to scope, design and ship internal tools, SaaS products and client
              portals. These real products used by real teams every day:
            </p>
            <div className="rounded-2xl border border-gray-200 bg-[#F2F5FC] backdrop-blur-md divide-y divide-white/5 text-left shadow-[inset_0_1px_1px_rgba(207,231,255,0.12)]">
              <div className="flex items-start sm:items-center gap-3 px-5 py-3.5">
                <span className="mt-1.5 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                <p className="text-xs sm:text-[13px] text-[#4A5670] leading-relaxed">
                  <strong className="text-[#0B0F19] font-semibold">FurrCircle</strong> — A pet-parent app on iOS and Android.
                </p>
              </div>
              <div className="flex items-start sm:items-center gap-3 px-5 py-3.5">
                <span className="mt-1.5 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                <p className="text-xs sm:text-[13px] text-[#4A5670] leading-relaxed">
                  <strong className="text-[#0B0F19] font-semibold">SR Fitout</strong> — A Bengaluru interiors studio&apos;s client portal and admin dashboard.
                </p>
              </div>
              <div className="flex items-start sm:items-center gap-3 px-5 py-3.5">
                <span className="mt-1.5 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <p className="text-xs sm:text-[13px] text-[#4A5670] leading-relaxed">
                  <strong className="text-[#0B0F19] font-semibold">Apexis Pro</strong> — A construction SaaS managing drawings, snag tracking and handover across sites.
                </p>
              </div>
            </div>
          </motion.div>
          <motion.div variants={fadeUpVariant}>
            <Button
              onClick={() => setIsSchedulerOpen(true)}
              size="lg"
              className="rounded-2xl max-sm:py-5 px-8 bg-[#1C2BFF] hover:bg-[#1522D9] text-white max-sm:text-sm font-medium"
            >
              Book a Free Discovery Call
            </Button>
          </motion.div>
        </motion.div>

        {/* Recent Work Section (Only visible when no search query is active) */}
        {!searchQuery && recentCaseStudies.length > 0 && (
          <div className="w-full max-w-[1200px] mx-auto px-6 mb-20 relative z-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F19] mb-8 border-b border-gray-200 pb-4">Recent Work</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentCaseStudies.map((cs, idx) => {
                const cover = cs.image || cs.images?.[0] || FALLBACK_COVER;
                return (
                  <Link
                    key={cs.id}
                    href={`/case-studies/${cs.slug}`}
                    className="group flex flex-col rounded-[20px] border border-gray-200 bg-white/50 backdrop-blur-md overflow-hidden shadow-[inset_0_2px_1px_rgba(207,231,255,0.15)] hover:border-gray-300 transition-all duration-300"
                  >
                    <div className="aspect-[21/9] overflow-hidden relative bg-[#F2F5FC]">
                      <Image
                        src={cover}
                        alt={cs.title}
                        fill
                        priority={idx === 0}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        loading={idx === 0 ? "eager" : "lazy"}
                        sizes="(min-width: 1024px) 580px, 100vw"
                        quality={85}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80 pointer-events-none" />
                      {(cs.category || cs.industry) && (
                        <div className="absolute top-4 left-4 z-10">
                          <span className="px-2.5 py-1 rounded-lg bg-gray-100 backdrop-blur-md border border-gray-200 text-[9px] font-black uppercase tracking-widest text-[#0B0F19]/90">
                            {cs.category || cs.industry}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl md:text-2xl font-semibold text-[#0B0F19] mb-2 group-hover:text-[#0B0F19] transition-colors leading-tight">
                        {cs.title}
                      </h3>
                      <p className="text-[#4A5670] text-sm line-clamp-2 mb-4 leading-relaxed">{cs.description}</p>

                      <div className="mt-auto pt-4 border-t border-gray-200 flex items-center justify-between">
                        <div>
                          {cs.client && <p className="text-[10px] font-bold text-[#0B0F19] uppercase tracking-wider">{cs.client}</p>}
                          {cs.timeline && <p className="text-[9px] text-[#4A5670] uppercase tracking-wider">{cs.timeline}</p>}
                        </div>
                        <div className="w-9 h-9 rounded-full bg-[#F2F5FC] flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* All Work Section */}
        <div className="w-full max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-gray-200 pb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F19]">
              {searchQuery ? `Search Results (${filteredAll.length})` : "All Work"}
            </h2>

            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A5670]" />
              <input
                type="text"
                placeholder="Search case studies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-[#0B0F19] placeholder:text-[#4A5670] focus:outline-none focus:border-gray-300 transition-colors bg-[#F2F5FC]"
              />
            </div>
          </div>

          {displayedAll.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedAll.map((cs, idx) => {
                const cover = cs.image || cs.images?.[0] || FALLBACK_COVER;
                return (
                  <Link
                    key={cs.id}
                    href={`/case-studies/${cs.slug}`}
                    className="group flex flex-col rounded-[16px] border border-gray-200 bg-white/30 overflow-hidden shadow-[inset_0_2px_1px_rgba(207,231,255,0.1)] hover:border-gray-300 transition-all duration-300"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative bg-[#F2F5FC]">
                      <Image
                        src={cover}
                        alt={cs.title}
                        fill
                        sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                        quality={85}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading={idx < 3 ? "eager" : "lazy"}
                        priority={idx < 2}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80 pointer-events-none" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      {(cs.category || cs.industry) && (
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A5670] mb-2">
                          {cs.category || cs.industry}
                        </span>
                      )}
                      <h3 className="text-lg font-semibold text-[#0B0F19] mb-2 group-hover:text-[#0B0F19] transition-colors leading-tight">
                        {cs.title}
                      </h3>
                      <p className="text-sm text-[#6B7891] line-clamp-2 mb-4 leading-relaxed">{cs.description}</p>

                      <div className="mt-auto pt-4 border-t border-gray-200 flex items-center justify-between">
                        <span className="text-[10px] font-bold text-[#4A5670] uppercase tracking-wider">
                          {cs.client || "Rhinon Labs"}
                        </span>
                        {cs.date && <span className="text-[10px] text-[#4A5670]">{cs.date}</span>}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center border border-dashed border-gray-200 rounded-2xl">
              <p className="text-[#4A5670]">No case studies found matching "{searchQuery}".</p>
            </div>
          )}
        </div>

        {/* Similar Problems We Solve */}
        <motion.div
          className="mt-20 max-w-4xl mx-auto px-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3 text-center">
              <p className="uppercase text-sm md:text-base text-[#4A5670]">Enterprise Challenges</p>
              <h2 className="text-3xl md:text-5xl font-semibold text-[#0B0F19]">Similar Problems We Solve</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Legacy dashboards that slow decision-making",
                "Manual ops workflows creating bottlenecks",
                "Admin tools that don't scale with teams",
                "Disconnected systems across ops & product",
                "Internal tools built by engineers, not designers",
                "Dashboards that can't handle complex permissions",
              ].map((problem, index) => (
                <div
                  key={index}
                  className="p-5 border border-gray-200 bg-[#F2F5FC] backdrop-blur-sm rounded-lg hover:border-gray-300 transition-all"
                >
                  <p className="text-[#0B0F19]/90">{problem}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Glow Elements matching the overall website design */}
      <div
        className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-[1200px] h-[4px] pointer-events-none"
        style={{
          background: "radial-gradient(50% 50% at 50% 50%, rgba(216, 231, 242, 0.07) 0%, rgba(216, 231, 242, 0) 100%)",
        }}
      />
      <div
        className="absolute -bottom-[249px] left-0 right-0 mx-auto w-[793px] h-[499px] opacity-10 pointer-events-none -rotate-13 rounded-[10px]"
        style={{
          background: "radial-gradient(50% 50% at 50% 50%, rgba(213, 219, 230, 0.7) 0%, rgba(213, 219, 230, 0) 100%)",
          zIndex: 1,
        }}
      />
      <SchedulerModal isOpen={isSchedulerOpen} onClose={() => setIsSchedulerOpen(false)} />
    </div>
  );
}
