'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { getCaseStudies, type CaseStudy } from '@/lib/api';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

const PLACEHOLDER_IMG = '/images/photos/b_ai.jpg';

interface CaseStudiesProps {
  slugs?: string[];
  items?: CaseStudy[];
}

/** `slugs` limits the grid to related work (service pages); omitted → every case study.
 *  `items` can be passed from the server for instant SSR and search crawler visibility. */
export function CaseStudies({ slugs, items }: CaseStudiesProps = {}) {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(items ?? []);

  useEffect(() => {
    if (items && items.length > 0) return;
    let active = true;
    getCaseStudies().then((data) => {
      if (active) setCaseStudies(data);
    });
    return () => {
      active = false;
    };
  }, [items]);

  const related = slugs?.length
    ? slugs
        .map((s) => caseStudies.find((cs) => cs.slug === s))
        .filter((cs): cs is CaseStudy => Boolean(cs))
    : [];
  const shown = related.length ? related : caseStudies;

  if (shown.length === 0) return null;

  return (
    <section
      id="case-studies"
      className="py-20 sm:py-28 border-t border-gray-200/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <EyebrowPill className="mb-4">OUR CLIENTS</EyebrowPill>
            <ScrollRevealText
              text="Real Results. Real Impact"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="mt-4 text-base sm:text-lg text-[#4A5670] leading-relaxed">
              Discover how businesses and creators achieve results
            </p>
          </div>
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-sm font-semibold text-white transition-colors"
          >
            View all case studies
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((cs, idx) => {
            const cover = cs.image || cs.images?.[0] || PLACEHOLDER_IMG;
            return (
              <Link
                key={cs.id}
                href={`/case-studies/${cs.slug}`}
                className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)]"
              >
                <div className="aspect-[16/10] overflow-hidden relative bg-[#F2F5FC]">
                  <Image
                    src={cover}
                    alt={cs.title}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                    quality={90}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    priority={idx === 0}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  {(cs.category || cs.industry) && (
                    <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF] mb-2.5">
                      {cs.category || cs.industry}
                    </span>
                  )}
                  <h3 className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#0B0F19] mb-2.5 group-hover:text-[#1C2BFF] transition-colors">
                    {cs.title}
                  </h3>
                  <p className="text-sm text-[#4A5670] leading-relaxed line-clamp-2 mb-5">
                    {cs.description}
                  </p>

                  {cs.stats && cs.stats.length > 0 && (
                    <div className="flex gap-6 mt-auto pt-4 border-t border-gray-200/70">
                      {cs.stats.slice(0, 2).map((stat, i) => (
                        <div key={i}>
                          <div className="font-display text-xl font-extrabold text-[#0B0F19] tabular-nums">
                            {stat.value}
                            <span className="text-xs font-semibold text-[#1C2BFF] ml-0.5">
                              {stat.suffix}
                            </span>
                          </div>
                          <div className="text-xs text-[#6B7891] mt-0.5">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
