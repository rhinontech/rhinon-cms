'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import type { CaseStudy } from '@/lib/api';
import SchedulerModal from '@/components/CTA/SchedulerModal';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

const FALLBACK_COVER = '/images/photos/b_ai.jpg';

export default function CaseStudiesIndex({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const [searchQuery, setSearchQuery] = useState('');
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
    <div className="min-h-screen text-[#0B0F19] relative flex flex-col overflow-x-clip">
      {/* Header Section */}
      <section className="pt-14 sm:pt-20 pb-14 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
          <div className="mb-7">
            <EyebrowPill>Rhinon Labs Work</EyebrowPill>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-[-0.04em] text-[#0B0F19] mb-6">
            Selected{' '}
            <span className="serif-accent text-[1.08em]">Works</span>
          </h1>
          <p className="text-[#4A5670] text-base sm:text-lg max-w-2xl mx-auto mb-5 leading-relaxed">
            Mission-critical digital platforms for forward-thinking enterprises — scalable, high-performance tools
            that drive business growth.
          </p>
          <div className="max-w-2xl mx-auto mb-8 space-y-5">
            <p className="text-[#4A5670] text-sm sm:text-[15px] leading-relaxed">
              Every project below was built from scratch by our team — no templates, no off-the-shelf platforms. We work
              directly with founders and ops leads to scope, design and ship internal tools, SaaS products and client
              portals. These real products used by real teams every day:
            </p>
            <div className="rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm divide-y divide-gray-100 text-left shadow-[0_14px_36px_-26px_rgba(11,15,25,0.2)]">
              <div className="flex items-start sm:items-center gap-3 px-5 py-4">
                <span className="mt-1.5 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-[#1C2BFF]" />
                <p className="text-xs sm:text-sm text-[#4A5670] leading-relaxed">
                  <strong className="text-[#0B0F19] font-semibold">FurrCircle</strong> — A pet-parent app on iOS and Android.
                </p>
              </div>
              <div className="flex items-start sm:items-center gap-3 px-5 py-4">
                <span className="mt-1.5 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-[#1C2BFF]" />
                <p className="text-xs sm:text-sm text-[#4A5670] leading-relaxed">
                  <strong className="text-[#0B0F19] font-semibold">SR Fitout</strong> — A Bengaluru interiors studio&apos;s client portal and admin dashboard.
                </p>
              </div>
              <div className="flex items-start sm:items-center gap-3 px-5 py-4">
                <span className="mt-1.5 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-[#1C2BFF]" />
                <p className="text-xs sm:text-sm text-[#4A5670] leading-relaxed">
                  <strong className="text-[#0B0F19] font-semibold">Apexis Pro</strong> — A construction SaaS managing drawings, snag tracking and handover across sites.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsSchedulerOpen(true)}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors shadow-[0_14px_30px_-14px_rgba(28,43,255,0.6)] cursor-pointer"
          >
            <span>Book a Free Discovery Call</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </section>

      {/* Recent Work Section */}
      {!searchQuery && recentCaseStudies.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F2F5FC]/70 border-y border-gray-200/70 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 pb-4 border-b border-gray-200/80">
              <ScrollRevealText
                text="Recent Work"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentCaseStudies.map((cs, idx) => {
                const cover = cs.image || cs.images?.[0] || FALLBACK_COVER;
                return (
                  <Link
                    key={cs.id}
                    href={`/case-studies/${cs.slug}`}
                    className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white overflow-hidden hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.3)] transition-all duration-300"
                  >
                    <div className="aspect-[21/9] overflow-hidden relative bg-[#F2F5FC]">
                      <Image
                        src={cover}
                        alt={cs.title}
                        fill
                        priority={idx === 0}
                        sizes="(min-width: 1024px) 580px, 100vw"
                        quality={85}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      {(cs.category || cs.industry) && (
                        <div className="absolute top-4 left-4 z-10">
                          <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/80 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1C2BFF]">
                            {cs.category || cs.industry}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-7 flex flex-col flex-grow">
                      <h3 className="font-display text-xl md:text-2xl font-extrabold text-[#0B0F19] mb-2 group-hover:text-[#1C2BFF] transition-colors leading-snug">
                        {cs.title}
                      </h3>
                      <p className="text-[#4A5670] text-sm line-clamp-2 mb-5 leading-relaxed">
                        {cs.description}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                        <div>
                          {cs.client && (
                            <p className="font-label text-[11px] font-bold text-[#0B0F19] uppercase tracking-wider">
                              {cs.client}
                            </p>
                          )}
                          {cs.timeline && (
                            <p className="text-[11px] text-[#6B7891] uppercase tracking-wider">
                              {cs.timeline}
                            </p>
                          )}
                        </div>
                        <div className="w-9 h-9 rounded-full bg-[#F2F5FC] text-[#1C2BFF] flex items-center justify-center group-hover:bg-[#1C2BFF] group-hover:text-white transition-all">
                          <ArrowRight size={16} />
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* All Work Section */}
      <section className="py-16 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-gray-200/80">
            <ScrollRevealText
              text={searchQuery ? `Search Results (${filteredAll.length})` : 'All Work'}
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
            />

            <div className="relative w-full max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7891]" />
              <input
                type="text"
                placeholder="Search case studies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-full text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#1C2BFF] bg-white/95 transition-colors"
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
                    className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white overflow-hidden hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)] transition-all duration-300"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative bg-[#F2F5FC]">
                      <Image
                        src={cover}
                        alt={cs.title}
                        fill
                        sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                        quality={85}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        loading={idx < 3 ? 'eager' : 'lazy'}
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      {(cs.category || cs.industry) && (
                        <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF] mb-2">
                          {cs.category || cs.industry}
                        </span>
                      )}
                      <h3 className="font-display text-lg font-extrabold text-[#0B0F19] mb-2 group-hover:text-[#1C2BFF] transition-colors leading-snug">
                        {cs.title}
                      </h3>
                      <p className="text-sm text-[#4A5670] line-clamp-2 mb-5 leading-relaxed">
                        {cs.description}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-[#6B7891]">
                        <span className="font-semibold text-[#0B0F19] uppercase tracking-wider text-[10px]">
                          {cs.client || 'Rhinon Labs'}
                        </span>
                        {cs.date && <span className="tabular-nums">{cs.date}</span>}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="py-16 text-center border border-dashed border-gray-300 rounded-3xl bg-white/90">
              <p className="text-[#4A5670] text-sm">
                No case studies found matching &ldquo;{searchQuery}&rdquo;.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Similar Problems We Solve (Sleek Dark Contrast Band) */}
      <section className="py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto rounded-[2rem] bg-[#0B0F19] border border-white/10 p-8 sm:p-14 text-white">
          <div className="flex flex-col gap-3 items-center text-center mb-10">
            <EyebrowPill tone="dark">Enterprise Challenges</EyebrowPill>
            <ScrollRevealText
              text="Similar Problems We Solve"
              dimOpacity={0.28}
              className="font-display text-3xl md:text-5xl font-extrabold tracking-[-0.03em] text-white"
            />
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              'Legacy dashboards that slow decision-making',
              'Manual ops workflows creating bottlenecks',
              "Admin tools that don't scale with teams",
              'Disconnected systems across ops & product',
              'Internal tools built by engineers, not designers',
              "Dashboards that can't handle complex permissions",
            ].map((problem, index) => (
              <div
                key={index}
                className="p-5 border border-white/12 bg-white/[0.05] rounded-2xl hover:border-[#5B7BFF]/60 transition-colors flex items-start gap-3.5"
              >
                <span className="font-label text-xs font-semibold text-[#8FA6FF] tabular-nums mt-0.5">
                  0{index + 1}
                </span>
                <p className="text-white/95 text-sm sm:text-base font-medium">{problem}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SchedulerModal isOpen={isSchedulerOpen} onClose={() => setIsSchedulerOpen(false)} />
    </div>
  );
}
