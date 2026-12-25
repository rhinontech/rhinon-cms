'use client';

import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';
import { SHOWCASE_ITEMS } from '@/data/rhinonData';
import { ResilientImage } from './ResilientImage';

const CARD_ACCENTS: Record<string, string> = {
  apexis: '#E97824',
  furrcircle: '#B83268',
  srfitout: '#13866B',
  careloop: '#0E9F9A',
  relay: '#7556D8',
};

export function BuiltWorkShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('[data-product-card]');
    track.scrollBy({ left: direction * ((card?.offsetWidth ?? 360) + 20), behavior: 'smooth' });
  };

  return (
    <section id="built-work" className="overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-8xl box-content px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="max-w-5xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-[#0B0F19] sm:text-6xl lg:text-7xl">
              Built by Rhinon Labs,
              <br className="hidden sm:block" /> running in production today
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Products we build, launch and support—from live platforms to carefully developed concepts.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous products" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE3F0] bg-white text-[#0B0F19] transition hover:border-[#002C70] hover:text-[#002C70]">
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next products" className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDE3F0] bg-white text-[#0B0F19] transition hover:border-[#002C70] hover:text-[#002C70]">
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div ref={trackRef} role="region" aria-label="Rhinon Labs products" className="mt-6 overflow-x-auto overscroll-x-contain px-5 pt-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-8 lg:mt-8">
        <div className="mx-auto flex w-max snap-x snap-mandatory gap-5">
        {SHOWCASE_ITEMS.map((item) => {
          const isConcept = item.tag.startsWith('CONCEPT');
          const accent = CARD_ACCENTS[item.id] ?? item.accentColor;
          return (
            <article data-product-card key={item.id} style={{ borderColor: `${accent}55`, boxShadow: `0 18px 48px -30px ${accent}45` }} className="group relative flex w-[min(86vw,360px)] shrink-0 snap-start flex-col overflow-hidden rounded-[1.75rem] border-2 bg-gradient-to-br from-white to-[#EEF2FF] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_-24px_rgba(11,15,25,0.32)] sm:w-[min(47vw,390px)] xl:w-[380px]">
              <div style={{ borderColor: `${accent}35` }} className="relative h-48 shrink-0 border-b-2 bg-white/70 p-3">
                <ResilientImage src={item.image} alt={`${item.title} product preview`} className="h-full w-full rounded-2xl object-cover" fallbackTitle={item.title} fallbackSubtitle={item.desc} loading="lazy" />
                <span style={{ color: accent, borderColor: `${accent}55` }} className="absolute left-5 top-5 rounded-full border bg-white/95 px-3.5 py-1.5 text-xs font-bold shadow-md transition-transform duration-300 group-hover:scale-105">
                  {isConcept ? 'Concept' : 'Live product'}
                </span>
              </div>
              <div style={{ background: `linear-gradient(180deg, ${accent}0C 0%, rgba(255,255,255,.96) 48%)` }} className="flex flex-1 flex-col p-5 sm:p-6">
                <div style={{ borderColor: `${accent}35`, borderLeftColor: accent }} className="border-b border-l-4 pb-4 pl-3">
                  <p style={{ color: accent }} className="font-label text-[10px] font-bold uppercase tracking-[0.12em]">{item.tag}</p>
                  <h3 style={{ color: accent }} className="mt-2 font-display text-2xl font-extrabold tracking-[-0.035em] transition-colors">
                    {item.caseStudyHref ? (
                      // The ::after covers the card, so a click anywhere on it opens the case study.
                      <Link href={item.caseStudyHref} className="inline-flex items-center gap-1.5 after:absolute after:inset-0 after:rounded-[1.6rem] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[#002C70]">
                        {item.title}
                        <span className="sr-only"> case study</span>
                        <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                      </Link>
                    ) : (
                      item.title
                    )}
                  </h3>
                </div>
                <p style={{ borderColor: `${accent}30`, backgroundColor: `${accent}0A` }} className="mt-4 min-h-[4.5rem] rounded-xl border px-3.5 py-3 text-sm leading-relaxed text-[#1F2937] shadow-sm">{item.desc}</p>
                <div className="mt-auto pt-4">
                  <p style={{ color: accent }} className="mb-2 font-label text-[10px] font-bold uppercase tracking-[0.12em]">What it includes</p>
                  <ul className="flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => <li key={highlight} style={{ borderColor: `${accent}40`, backgroundColor: `${accent}0A` }} className="rounded-full border px-2.5 py-1 text-[11px] font-medium text-[#344054]">{highlight}</li>)}
                  </ul>
                </div>
                <div className="mt-auto grid grid-cols-2 items-stretch gap-2.5 border-t border-[#DDE3F0] pt-4 sm:gap-3">
                  <div style={{ borderColor: `${accent}40`, backgroundColor: `${accent}0D` }} className="flex min-h-[96px] flex-col justify-center rounded-xl border px-2.5 py-2.5 shadow-sm sm:min-h-[82px] sm:px-3"><p style={{ color: accent }} className="font-display text-base font-extrabold leading-tight sm:text-lg">{item.s1}</p><p className="mt-0.5 text-[11px] leading-snug text-[#4B5563] sm:text-xs">{item.l1}</p></div>
                  <div style={{ borderColor: `${accent}40`, backgroundColor: `${accent}0D` }} className="flex min-h-[96px] flex-col justify-center rounded-xl border px-2.5 py-2.5 shadow-sm sm:min-h-[82px] sm:px-3"><p style={{ color: accent }} className="font-display text-base font-extrabold leading-tight sm:text-lg">{item.s2}</p><p className="mt-0.5 text-[11px] leading-snug text-[#4B5563] sm:text-xs">{item.l2}</p></div>
                </div>
              </div>
            </article>
          );
        })}
        </div>
      </div>
    </section>
  );
}
