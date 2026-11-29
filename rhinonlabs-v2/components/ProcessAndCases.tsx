'use client';

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { CASE_STUDIES, CaseStudy, VELOCITY_STEPS } from '../data/rhinonData';
import { ScrollRevealText } from './motion/ScrollRevealText';

interface ProcessAndCasesProps {
  onOpenEstimator: () => void;
  onOpenAllCases: () => void;
  onSelectCase: (cs: CaseStudy) => void;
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
            ? 'border-transparent metamask-gradient text-white scale-110 shadow-[0_0_0_6px_rgba(255,106,43,0.12)]'
            : isDone
              ? 'border-[#121314] bg-[#121314] text-white'
              : 'border-gray-200 bg-white text-[#6B7280]'
        }`}
      >
        {String(idx + 1).padStart(2, '0')}
      </span>
      <div
        className={`p-7 sm:p-8 rounded-3xl border transition-all duration-500 ${
          isActive
            ? 'bg-white border-[#FF6A2B]/40 shadow-[0_30px_60px_-35px_rgba(255,106,43,0.45)] lg:translate-x-0'
            : 'bg-[#F4F5F7] border-gray-200/70 lg:opacity-45 lg:translate-x-2'
        }`}
      >
        <span className="font-label text-xs uppercase tracking-wider text-[#FF6A2B] tabular-nums">
          {step.step}
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#121314]">{step.title}</h3>
        <p className="mt-2 text-base text-[#535A61] leading-relaxed">{step.desc}</p>
      </div>
    </li>
  );
}

export function ProcessAndCases({
  onOpenEstimator,
  onOpenAllCases,
  onSelectCase,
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

  const visibleCases = [
    CASE_STUDIES[caseIdx % CASE_STUDIES.length],
    CASE_STUDIES[(caseIdx + 1) % CASE_STUDIES.length],
    CASE_STUDIES[(caseIdx + 2) % CASE_STUDIES.length],
  ];

  const handlePrev = () => {
    setDirection(-1);
    setCaseIdx((prev) => (prev - 1 + CASE_STUDIES.length) % CASE_STUDIES.length);
  };

  const handleNext = () => {
    setDirection(1);
    setCaseIdx((prev) => (prev + 1) % CASE_STUDIES.length);
  };

  return (
    <>
      <section id="process" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Pinned intro — holds while the steps scroll past (ClickUp's sticky frame) */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 flex flex-col gap-5">
              <span className="font-label text-xs uppercase tracking-[0.14em] text-[#FF6A2B]">
                How we deliver
              </span>
              <ScrollRevealText
                text="AI Velocity Pods: Pay for outcomes, not hours"
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#121314]"
              />
              <p className="text-lg text-[#535A61] leading-relaxed">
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
                      className="block font-display text-[72px] leading-none font-extrabold tracking-[-0.05em] text-[#121314] tabular-nums"
                    >
                      {String(activeStep + 1).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="pb-2 font-label text-sm text-[#6B7280] tabular-nums">
                  / {String(VELOCITY_STEPS.length).padStart(2, '0')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="group bg-[#121314] hover:bg-[#2A2D30] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer inline-flex items-center gap-2"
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
                  className="bg-[#F4F5F7] hover:bg-gray-200/80 text-[#121314] font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer"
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
                className="absolute inset-0 origin-top bg-gradient-to-b from-[#FF6A2B] via-[#C882F5] to-[#9B87F5]"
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

      <section id="work" className="bg-[#F4F5F7] py-20 sm:py-24 border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="font-label text-xs uppercase tracking-[0.14em] text-[#FF6A2B]">
                Our work
              </span>
              <ScrollRevealText
                text="Products we built, launched and still support"
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#121314]"
              />
              <p className="text-lg text-[#535A61]">
                Each case study shows the problem, what we built, and the results—with figures
                reported by each client.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span
                id="case-counter"
                className="font-label text-sm font-semibold text-[#121314] tabular-nums mr-1"
              >
                {caseIdx + 1} / {CASE_STUDIES.length}
              </span>
              <button
                id="case-prev"
                type="button"
                onClick={handlePrev}
                aria-label="Previous case studies"
                className="w-11 h-11 rounded-full border border-gray-200 bg-white text-[#121314] hover:bg-[#121314] hover:text-white hover:border-[#121314] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                id="case-next"
                type="button"
                onClick={handleNext}
                aria-label="Next case studies"
                className="w-11 h-11 rounded-full border border-gray-200 bg-white text-[#121314] hover:bg-[#121314] hover:text-white hover:border-[#121314] flex items-center justify-center cursor-pointer transition-colors"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenAllCases}
                className="bg-[#121314] hover:bg-[#2A2D30] text-white text-sm font-semibold px-5 py-3 rounded-full ml-1 cursor-pointer whitespace-nowrap transition-colors"
              >
                All 13 case studies
              </button>
            </div>
          </div>

          <motion.div
            id="case-grid"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {visibleCases.map((c, idx) => (
              <motion.article
                key={`${c.name}-${caseIdx}`}
                initial={{ opacity: 0, x: direction * 48 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                onClick={() => onSelectCase(c)}
                className={`group h-full p-7 rounded-3xl bg-white border border-gray-200/80 hover:border-[#FF6A2B]/60 hover:shadow-[0_30px_60px_-35px_rgba(18,19,20,0.35)] hover:-translate-y-1 transition-[border-color,box-shadow,translate] duration-300 flex flex-col justify-between gap-5 cursor-pointer ${
                  idx === 2 ? 'hidden lg:flex' : ''
                }`}
              >
                <div className="space-y-2">
                  <span className="font-label text-xs uppercase tracking-wider text-[#FF6A2B]">
                    {c.cat}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#121314]">{c.name}</h3>
                  <p className="text-sm text-[#535A61] leading-relaxed">{c.desc}</p>
                </div>
                <div className="flex flex-col gap-1.5 pt-4 border-t border-gray-100 text-sm font-semibold text-[#121314] tabular-nums">
                  <span>{c.m1}</span>
                  <span>{c.m2}</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-label text-[#6B7280]">{c.tags}</span>
                  <span className="font-semibold text-[#121314] transition-transform duration-300 group-hover:translate-x-1">
                    Read details →
                  </span>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
