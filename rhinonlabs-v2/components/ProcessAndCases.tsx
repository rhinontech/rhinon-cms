'use client';

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { CASE_STUDIES, CaseStudy, VELOCITY_STEPS } from '../data/rhinonData';
import type { CaseStudy as ApiCaseStudy } from '@/lib/api';
import { ScrollRevealText } from './motion/ScrollRevealText';
import { conceptsFor } from './doodles/TemplateDoodles';

interface ProcessAndCasesProps {
  onOpenEstimator: () => void;
  onOpenAllCases: () => void;
  onSelectCase: (cs: CaseStudy) => void;
  caseStudies?: ApiCaseStudy[];
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

type VelocityStep = (typeof VELOCITY_STEPS)[number];

/** Steps count as reached once their top edge passes this fraction of the viewport height. */
const STEP_TRIGGER = 0.55;

/** One step on the rail. */
function ProcessStep({
  step,
  idx,
  state,
  itemRef,
}: {
  step: VelocityStep;
  idx: number;
  state: 'active' | 'done' | 'upcoming';
  itemRef: (el: HTMLLIElement | null) => void;
}) {
  const isActive = state === 'active';
  const isDone = state === 'done';

  return (
    <li ref={itemRef} className="relative pl-16">
      <span
        aria-hidden="true"
        className={`absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full border font-label text-xs font-semibold tabular-nums transition-all duration-500 ${
          isActive
            ? 'border-transparent brand-gradient text-white scale-110 shadow-[0_0_0_6px_rgba(28,43,255,0.12)]'
            : isDone
              ? 'border-[#0B0F19] bg-[#0B0F19] text-white'
              : 'border-gray-200 bg-white text-[#6B7891]'
        }`}
      >
        {String(idx + 1).padStart(2, '0')}
      </span>
      <div
        className={`p-7 sm:p-8 rounded-3xl border transition-all duration-500 ${
          isActive
            ? 'bg-white border-[#1C2BFF]/40 shadow-[0_30px_60px_-35px_rgba(28,43,255,0.45)] lg:translate-x-0'
            : 'bg-[#F2F5FC] border-gray-200/70 lg:opacity-45 lg:translate-x-2'
        }`}
      >
        <span className="font-label text-xs uppercase tracking-wider text-[#1C2BFF] tabular-nums">
          {step.step}
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#0B0F19]">{step.title}</h3>
        <p className="mt-2 text-base text-[#1F2937] leading-relaxed">{step.desc}</p>
      </div>
    </li>
  );
}

export function ProcessAndCases({
  onOpenEstimator,
  onOpenAllCases,
  onSelectCase,
  caseStudies = [],
}: ProcessAndCasesProps) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [activeStep, setActiveStep] = useState(0);

  const railRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const { scrollYProgress: railProgress } = useScroll({
    target: railRef,
    offset: ['start 0.55', 'end 0.55'],
  });

  // Active step = the last one whose top has crossed the trigger line. Unlike an in-view
  // band this never leaves a gap between widely spaced steps.
  useMotionValueEvent(railProgress, 'change', () => {
    const line = window.innerHeight * STEP_TRIGGER;
    let next = 0;
    stepRefs.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top < line) next = i;
    });
    setActiveStep((prev) => (prev === next ? prev : next));
  });

  const conceptCards = conceptsFor('services').map((c) => ({
    name: c.name,
    cat: c.what,
    desc: c.pitch || c.what,
    m1: c.facts?.[0]?.value || 'Concept',
    m2: c.facts?.[1]?.value || 'Design',
    tags: 'CONCEPT · PRODUCT DESIGN',
    problem: c.pitch || c.what,
    built: c.pitch || c.what,
    sector: 'Construction' as const,
    slug: undefined as string | undefined,
    image: c.src,
  }));

  const liveCards =
    caseStudies.length > 0
      ? caseStudies.map((cs) => ({
          name: cs.title,
          cat: cs.category || cs.industry || 'Case Study',
          desc: cs.description,
          m1: cs.timeline || '4 Weeks',
          m2: cs.liveLink ? cs.liveLink.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : cs.client || 'Production',
          tags: Array.from(new Set([cs.category, cs.industry].filter(Boolean))).join(' · '),
          problem: cs.description,
          built: cs.description,
          sector: 'Construction' as const,
          slug: cs.slug as string | undefined,
          image: cs.image || cs.images?.[0] || '/images/background/q3lzdr4u88731.jpg',
        }))
      : CASE_STUDIES.map((c) => ({ ...c, slug: undefined as string | undefined, image: undefined as string | undefined }));

  const sourceCases = [...liveCards, ...conceptCards].slice(0, 8);

  const visibleCases = [
    sourceCases[caseIdx % sourceCases.length],
    sourceCases[(caseIdx + 1) % sourceCases.length],
    sourceCases[(caseIdx + 2) % sourceCases.length],
  ];

  const handlePrev = () => {
    setDirection(-1);
    setCaseIdx((prev) => (prev - 1 + sourceCases.length) % sourceCases.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCaseIdx((prev) => (prev + 1) % sourceCases.length);
  };

  return (
    <>
      <section id="process" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Pinned intro — holds while the steps scroll past (ClickUp's sticky frame) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 flex flex-col gap-5">
              <span className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">
                How we deliver
              </span>
              <ScrollRevealText
                text="AI Velocity Pods: Pay for outcomes, not hours"
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
              />
              <p className="text-lg text-[#1F2937] leading-relaxed">
                AI writes the first draft, senior engineers review and own every line, and tests run
                on every commit. You know the full price before we start.
              </p>

              <div className="hidden lg:flex items-end gap-3 pt-2" aria-hidden="true">
                <div className="relative h-[72px] overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={activeStep}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={{ y: '-100%', opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE_OUT }}
                      className="block font-display text-[72px] leading-none font-extrabold tracking-[-0.05em] text-[#0B0F19] tabular-nums"
                    >
                      {String(activeStep + 1).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="pb-2 font-label text-sm text-[#6B7891] tabular-nums">
                  / {String(VELOCITY_STEPS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="group bg-[#0B0F19] hover:bg-[#1A2238] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Estimate an AI build in two minutes</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="bg-[#F2F5FC] hover:bg-gray-200/80 text-[#0B0F19] font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
                >
                  How AI Velocity Pods work
                </button>
              </div>
            </div>
          </div>

          {/* Scrolling steps with a progress rail that fills as you scroll */}
          <div ref={railRef} className="lg:col-span-7 relative">
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-8 bottom-8 w-[2px] rounded-full bg-gray-200 overflow-hidden"
            >
              <motion.div
                style={{ scaleY: railProgress }}
                className="absolute inset-0 origin-top bg-gradient-to-b from-[#1C2BFF] via-[#8FA6FF] to-[#5B7BFF]"
              />
            </div>
            <ol className="flex flex-col gap-6 lg:gap-[14vh] lg:py-[8vh]">
              {VELOCITY_STEPS.map((step, idx) => (
                <ProcessStep
                  key={step.step}
                  step={step}
                  idx={idx}
                  state={idx === activeStep ? 'active' : idx < activeStep ? 'done' : 'upcoming'}
                  itemRef={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                />
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#F2F5FC] py-20 sm:py-24 border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">
                Our work
              </span>
              <ScrollRevealText
                text="Products we built, launched and still support"
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
              />
              <p className="text-lg text-[#1F2937]">
                Each case study shows the problem, what we built, and the results—with figures
                reported by each client.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span
                id="case-counter"
                className="font-label text-sm font-semibold text-[#0B0F19] tabular-nums mr-1"
              >
                {caseIdx + 1} / {sourceCases.length}
              </span>
              <button
                id="case-prev"
                type="button"
                onClick={handlePrev}
                aria-label="Previous case studies"
                className="w-11 h-11 rounded-full border border-gray-200 bg-white text-[#0B0F19] hover:bg-[#0B0F19] hover:text-white hover:border-[#0B0F19] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                id="case-next"
                type="button"
                onClick={handleNext}
                aria-label="Next case studies"
                className="w-11 h-11 rounded-full border border-gray-200 bg-white text-[#0B0F19] hover:bg-[#0B0F19] hover:text-white hover:border-[#0B0F19] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                href="/case-studies"
                className="bg-[#0B0F19] hover:bg-[#1A2238] text-white text-sm font-semibold px-5 py-3 rounded-full ml-1 cursor-pointer whitespace-nowrap transition-colors"
              >
                All case studies
              </Link>
            </div>
          </div>

          <motion.div
            id="case-grid"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="flex md:grid md:grid-cols-2 lg:flex lg:justify-center gap-3 items-stretch overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0"
          >
            {[...Array(sourceCases.length)].map((_, i) => {
              const actualIdx = (caseIdx + i) % sourceCases.length;
              const c = sourceCases[actualIdx];
              const desktopVisibility =
                i === 2 ? 'md:hidden lg:flex' : i >= 3 ? 'md:hidden' : '';
              return (
              <motion.article
                key={c.name}
                initial={{ opacity: 0, x: direction * 48 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: Math.min(i, 2) * 0.06, ease: EASE_OUT }}
                onClick={() => {
                  if (c.slug) {
                    window.location.href = `/case-studies/${c.slug}`;
                  } else {
                    onSelectCase(c);
                  }
                }}
                className={`group h-[560px] w-full max-w-[340px] mx-auto min-w-[85%] sm:min-w-[70%] md:min-w-0 snap-center overflow-hidden rounded-3xl bg-white border border-gray-200/80 hover:border-[#1C2BFF]/60 hover:shadow-[0_30px_60px_-35px_rgba(11,15,25,0.35)] hover:-translate-y-1 transition-[border-color,box-shadow,translate] duration-300 flex flex-col justify-between cursor-pointer ${
                  desktopVisibility
                }`}
              >
                {c.image && (
                  <div className="relative h-[230px] shrink-0 overflow-hidden bg-gradient-to-br from-[#FDECE4] via-[#F7F2FF] to-[#E8EEFF] px-3 pt-12 pb-0">
                    <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B0F19] shadow-sm">
                        {c.cat}
                      </span>
                      <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C2BFF] shadow-sm">
                        <span className={`h-1.5 w-1.5 rounded-full ${c.slug ? 'bg-[#1C2BFF]' : 'bg-[#F5B700]'}`} />
                        {c.slug ? 'Live' : 'Concept'}
                      </span>
                    </div>
                    <div className="flex h-full w-full flex-col overflow-hidden rounded-t-xl border border-black/10 bg-white shadow-sm">
                      <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#F8FAFC] px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                        <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                        <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.image}
                        alt={c.name}
                        loading="lazy"
                        className="min-h-0 flex-1 w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                )}
                <div
                  className="flex flex-1 flex-col justify-between gap-3 sm:gap-4 p-4 sm:p-6 text-white"
                  style={{ background: ['#7A1747', '#1C2BFF', '#4E23B2', '#17145A'][actualIdx % 4] }}
                >
                  <div className="min-w-0">
                    <span className="inline-block w-fit rounded-lg bg-white px-2.5 sm:px-3 py-1 sm:py-1.5 font-display text-xs sm:text-sm font-extrabold tracking-tight text-[#0B0F19]">
                      {c.name.split('—')[0].trim()}
                    </span>
                    <p className="mt-3 sm:mt-4 line-clamp-3 min-h-[4.25rem] sm:min-h-[5.25rem] text-sm sm:text-lg font-medium leading-6 sm:leading-7 text-white">
                      {c.desc}
                    </p>
                    <div className="mt-4 sm:mt-5 grid grid-cols-2 gap-3 sm:gap-4 border-y border-white/20 py-3 sm:py-4">
                      <div className="min-w-0">
                        <p className="font-display text-sm sm:text-lg font-extrabold leading-tight text-white break-words">{c.m1}</p>
                        <p className="mt-0.5 text-[11px] sm:text-xs text-white/75">Timeline / Scope</p>
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm sm:text-lg font-extrabold leading-tight text-white truncate" title={c.m2}>{c.m2}</p>
                        <p className="mt-0.5 text-[11px] sm:text-xs text-white/75">Live in production</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-white/20 pt-3 sm:pt-4 text-[11px] sm:text-xs text-white/85">
                    <span className="font-label min-w-0 truncate uppercase tracking-wider">{c.tags}</span>
                    <span className="shrink-0 font-semibold text-white whitespace-nowrap transition-transform duration-300 group-hover:translate-x-1">
                      Read details →
                    </span>
                  </div>
                </div>
              </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>
    </>
  );
}
