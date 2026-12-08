'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { getCaseStudies, type CaseStudy } from '@/lib/api';

const PLACEHOLDER_IMG = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800&auto=format&fit=crop";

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
        return () => { active = false; };
    }, [items]);

    const related = slugs?.length
        ? slugs.map((s) => caseStudies.find((cs) => cs.slug === s)).filter((cs): cs is CaseStudy => Boolean(cs))
        : [];
    const shown = related.length ? related : caseStudies;

    // Nothing published (or everything deleted in the CMS) — hide the section entirely.
    if (shown.length === 0) return null;

    return (
        <section id="case-studies" className="py-24 relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto px-6 relative z-10 flex flex-col items-center">

                {/* Header Section */}
                <div className="flex flex-col items-center text-center mb-16">
                    <div className="mb-6 inline-flex items-center px-4 py-1.5 rounded-full border border-gray-200 bg-[#0F131C] backdrop-blur-md">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/60 mr-2" />
                        <span className="text-[11px] font-semibold tracking-wider text-[#0B0F19] uppercase font-sans">
                            OUR CLIENTS
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-transparent bg-clip-text bg-linear-to-b from-[#0B0F19] to-[#4A5670] mb-4">
                        Real Results. <span className="font-display font-bold text-transparent bg-clip-text">Real Impact</span>
                    </h2>
                    <p className="opacity-60 text-sm md:text-base">
                        Discover how businesses and creators achieve results
                    </p>
                </div>

                {/* Clickable grid */}
                <div className="flex flex-wrap justify-center gap-6 w-full">
                    {shown.map((cs, idx) => {
                        const cover = cs.image || cs.images?.[0] || PLACEHOLDER_IMG;
                        return (
                            <Link
                                key={cs.id}
                                href={`/case-studies/${cs.slug}`}
                                className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] group flex flex-col rounded-[16px] border border-gray-200 bg-white overflow-hidden shadow-[inset_0_2px_1px_rgba(207,231,255,0.2)] hover:border-gray-300 transition-all"
                            >
                                <div className="aspect-[16/10] overflow-hidden relative">
                                    <Image
                                        src={cover}
                                        alt={cs.title}
                                        fill
                                        sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                                        quality={90}
                                        loading={idx < 2 ? "eager" : "lazy"}
                                        priority={idx === 0}
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    {(cs.category || cs.industry) && (
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7891] mb-2">
                                            {cs.category || cs.industry}
                                        </span>
                                    )}
                                    <h3 className="text-lg font-semibold text-[#0B0F19] mb-2 group-hover:text-[#0B0F19] transition-colors">
                                        {cs.title}
                                    </h3>
                                    <p className="text-sm opacity-60 line-clamp-2 mb-4">{cs.description}</p>

                                    {cs.stats && cs.stats.length > 0 && (
                                        <div className="flex gap-4 mt-auto pt-2">
                                            {cs.stats.slice(0, 2).map((stat, i) => (
                                                <div key={i}>
                                                    <div className="text-xl font-medium text-[#0B0F19]">
                                                        {stat.value}<span className="text-xs text-[#4A5670]">{stat.suffix}</span>
                                                    </div>
                                                    <div className="text-[11px] opacity-50">{stat.label}</div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </Link>
                        );
                    })}
                </div>

                {/* View all */}
                <Link
                    href="/case-studies"
                    className="mt-12 inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 bg-[#F2F5FC] text-sm text-[#0B0F19]/90 hover:bg-gray-100 transition-colors"
                >
                    View all case studies
                    <ArrowRight size={16} />
                </Link>
            </div>

            {/* Background Glows */}
            <div
                className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-[1200px] h-[4px]"
                style={{
                    background: 'radial-gradient(50% 50% at 50% 50%, rgba(216, 231, 242, 0.07) 0%, rgba(216, 231, 242, 0) 100%)'
                }}
            />
            <div
                className="absolute -bottom-[249px] left-0 right-0 mx-auto w-[793px] h-[499px] opacity-10 pointer-events-none -rotate-13 rounded-[10px]"
                style={{
                    background: 'radial-gradient(50% 50% at 50% 50%, rgba(213, 219, 230, 0.7) 0%, rgba(213, 219, 230, 0) 100%)',
                    zIndex: 1
                }}
            />
        </section>
    );
}
