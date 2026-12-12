'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function BlogSideRail({
  heading = 'Get an honest MVP assessment in 5 minutes.',
  subheading = "We tell you what to build, what to skip, and what it'll actually cost. No fluff.",
  ctaLabel = 'Assess My Idea',
}: {
  title?: string;
  url: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl brand-card-glow border border-gray-200/80 p-6 sm:p-7 shadow-[0_18px_40px_-30px_rgba(11,15,25,0.16)]">
        <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF] mb-3">
          RhinonLabs
        </p>

        <p className="font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-[#0B0F19] mb-3">
          {heading}
        </p>
        <p className="mb-6 text-sm leading-relaxed text-[#4A5670]">
          {subheading}
        </p>

        <Link
          href="/contact-us"
          className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-5 py-3.5 text-sm font-semibold text-white transition-colors shadow-[0_12px_28px_-14px_rgba(28,43,255,0.65)]"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <div className="mt-5 border-t border-gray-200/80 pt-4">
          <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#6B7891]">
            Free · 5 minutes · No obligation
          </p>
        </div>
      </div>
    </div>
  );
}
