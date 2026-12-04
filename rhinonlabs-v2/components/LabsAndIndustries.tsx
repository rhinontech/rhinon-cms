'use client';

import { ArrowRight, Check, Sparkles, Terminal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import {
  CASE_STUDIES,
  CaseStudy,
  INDUSTRIES,
  LABS_PRODUCTS,
  STITCH_IMAGES,
  TESTIMONIALS,
  TestimonialItem,
} from '../data/rhinonData';
import { BackgroundVideo } from './motion/BackgroundVideo';
import { CountUp } from './motion/CountUp';
import { PANEL_CONTAINER, ScrollPanel } from './motion/ScrollPanel';
import { ScrollRevealText } from './motion/ScrollRevealText';
import {
  ScrollConnector,
  ScrollTabList,
  ScrollTabsTrack,
  useScrollTabs,
} from './motion/ScrollTabs';
import { ResilientImage } from './ResilientImage';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** Pinned scroll spent on each Labs product before the next one takes over. */
const LAB_STEP_PX = 480;
const pad2 = (n: number) => String(n).padStart(2, '0');

interface LabsAndIndustriesProps {
  onNavigateContact: (presetTopic?: string, presetRequest?: string) => void;
  onSelectCase: (cs: CaseStudy) => void;
  onSelectTestimonial: (item: TestimonialItem) => void;
}

export function LabsAndIndustries({
  onNavigateContact,
  onSelectCase,
  onSelectTestimonial,
}: LabsAndIndustriesProps) {
  const labTabs = useScrollTabs(LABS_PRODUCTS.length);
  const [activeIndustryId, setActiveIndustryId] = useState('healthcare');
  const [showAllVoices, setShowAllVoices] = useState(false);

  const activeLab = LABS_PRODUCTS[labTabs.index] ?? LABS_PRODUCTS[0];
  const activeIndustry = INDUSTRIES.find((i) => i.id === activeIndustryId) ?? INDUSTRIES[0];
  const visibleVoices = showAllVoices ? TESTIMONIALS : TESTIMONIALS.slice(0, 3);

  const handleOpenIndustryCase = () => {
    const found = CASE_STUDIES.find((c) => c.name === activeIndustry.linkedCaseName);
    if (found) {
      onSelectCase(found);
    } else {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* RhinonLabs Labs — narrow card → full-bleed; inside, scroll steps through the products
          while the showcase stays pinned (ClickUp-style). */}
      <ScrollPanel id="labs" tone="dark" className="grain">
        {/* Veo loop: Rhinon Labs' circuit rhino on the right; intro text sits in the dark left */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[820px] overflow-hidden">
          <BackgroundVideo
            src="/videos/labs.mp4"
            poster="/videos/labs-poster.jpg"
            className="h-full w-full object-cover object-right opacity-45 lg:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] from-35% via-[#0B0F19]/75 via-55% to-transparent to-85%" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/30 via-transparent to-[#0B0F19]" />
        </div>

        <div className={`${PANEL_CONTAINER} pt-24 sm:pt-36 lg:pt-44 lg:min-h-[640px] flex flex-col items-start text-left`}>
          <span className="font-label text-xs uppercase tracking-[0.18em] text-[#5B7BFF]">
            RhinonLabs Labs
          </span>
          <ScrollRevealText
            text={'We ship our own\nAI products,\nnot just yours'}
            dimOpacity={0.22}
            className="mt-5 max-w-2xl font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-[1.02]"
          />
          <p className="mt-6 max-w-xl text-[#A3B8CC] text-lg leading-relaxed">
            Five production AI systems we built and operate ourselves—autonomous teammates you can
            @mention, delegate work to, and govern with the same senior team we bring to client
            builds.
          </p>
        </div>

        <ScrollConnector className="mt-12 h-24 sm:h-36" />

        <ScrollTabsTrack
          trackRef={labTabs.trackRef}
          frameRef={labTabs.frameRef}
          count={LABS_PRODUCTS.length}
          stepPx={LAB_STEP_PX}
          className="pt-10 pb-20 sm:pb-28"
        >
          <div className={PANEL_CONTAINER}>
            <div className="mb-6 lg:mb-8 flex items-center justify-between gap-4 font-label text-xs uppercase tracking-[0.14em] text-[#7D8DA8]">
              <span>Built and operated by RhinonLabs</span>
              <span className="tabular-nums">
                <span className="text-white">{pad2(labTabs.index + 1)}</span> /{' '}
                {pad2(LABS_PRODUCTS.length)}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-4">
                <ScrollTabList
                  items={LABS_PRODUCTS.map((lab) => ({
                    key: lab.id,
                    label: lab.label,
                    note: lab.subtitle,
                  }))}
                  index={labTabs.index}
                  progress={labTabs.progress}
                  onSelect={labTabs.select}
                  ariaLabel="RhinonLabs Labs Products"
                  prompt="Delegate any task..."
                  layoutId="labsTabSurface"
                />
              </div>

              <div className="lg:col-span-8 relative">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeLab.id}
                    initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -28, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="rounded-3xl bg-[#0F1421] border border-white/10 p-5 sm:p-6 flex flex-col gap-5"
                  >
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F19]">
                      <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.2, ease: EASE_OUT }}
                      >
                        <ResilientImage
                          src={activeLab.image}
                          alt={`${activeLab.title} sculptural 3D product art`}
                          className="w-full h-52 sm:h-60 lg:h-40 xl:h-44 object-cover"
                          fallbackTitle={activeLab.title}
                          fallbackSubtitle={activeLab.desc}
                          darkFallback
                        />
                      </motion.div>
                      <motion.div
                        aria-hidden="true"
                        animate={{ x: ['-100%', '220%'] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }}
                        className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/30 to-transparent" />

                      <div className="absolute top-3.5 left-3.5 hidden sm:flex px-3.5 py-1.5 rounded-full bg-[#0B0F19]/80 backdrop-blur-md border border-white/15 items-center gap-2">
                        <img
                          src={STITCH_IMAGES.logoLight}
                          alt="RhinonLabs Logo"
                          referrerPolicy="no-referrer"
                          className="h-3.5 w-auto object-contain shrink-0"
                        />
                        <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                        <Sparkles className="w-3.5 h-3.5 text-[#5B7BFF] shrink-0" aria-hidden="true" />
                        <span className="font-label text-[11px] uppercase tracking-wider text-white">
                          DELEGATE ANY TASK
                        </span>
                      </div>
                      <div className="absolute top-3.5 right-3.5 px-3 py-1.5 rounded-full bg-[#0B0F19]/80 backdrop-blur-md border border-white/15 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" aria-hidden="true" />
                        <span className="font-label text-[11px] uppercase tracking-wider text-[#2DD4BF]">
                          INFINITE MEMORY
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2 font-label text-xs uppercase">
                          <span className="text-[#5B7BFF] font-semibold">{activeLab.badge1}</span>
                          <span aria-hidden="true" className="text-[#7D8DA8]">
                            ·
                          </span>
                          <span className="text-[#2DD4BF] font-semibold">{activeLab.badge2}</span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                          {activeLab.title}
                        </h3>
                        <p className="lg:hidden text-sm text-[#C5D3E8] mt-0.5">{activeLab.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-base text-[#C5D3E8] leading-relaxed">{activeLab.desc}</p>

                    <div className="p-3.5 rounded-2xl bg-[#090D17] border border-white/10 flex items-start gap-3">
                      <Terminal className="w-4 h-4 text-[#5B7BFF] shrink-0 mt-1" aria-hidden="true" />
                      <code className="font-label text-xs sm:text-sm text-gray-200 leading-relaxed">
                        {activeLab.agentExample}
                      </code>
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#C5D3E8]">
                      {activeLab.capabilities.map((cap) => (
                        <span key={cap} className="inline-flex items-center gap-1.5">
                          <Check className="w-4 h-4 text-[#2DD4BF] shrink-0" aria-hidden="true" />
                          <span>{cap}</span>
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/10">
                      <div>
                        <CountUp
                          value={activeLab.s1}
                          className="block font-display text-2xl font-extrabold text-white tabular-nums whitespace-nowrap"
                        />
                        <p className="text-xs text-[#A3B8CC] mt-0.5">{activeLab.l1}</p>
                      </div>
                      <div>
                        <CountUp
                          value={activeLab.s2}
                          className="block font-display text-2xl font-extrabold text-white tabular-nums whitespace-nowrap"
                        />
                        <p className="text-xs text-[#A3B8CC] mt-0.5">{activeLab.l2}</p>
                      </div>
                      <div>
                        <CountUp
                          value={activeLab.s3}
                          className="block font-display text-2xl font-extrabold text-white tabular-nums whitespace-nowrap"
                        />
                        <p className="text-xs text-[#A3B8CC] mt-0.5">{activeLab.l3}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigateContact(
                            'AI or AI agents',
                            `Interested in exploring ${activeLab.title} for our organization.`
                          )
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0B0F19] hover:bg-gray-100 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore {activeLab.title}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigateContact(
                            'AI or AI agents',
                            `Requesting a live demo of ${activeLab.title}.`
                          )
                        }
                        className="px-5 py-2.5 rounded-full border border-white/15 text-white hover:bg-white/10 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Book a demo
                      </button>
                    </div>

                    {/* Desktop advances by scrolling; this link is the tap path on smaller screens. */}
                    <button
                      type="button"
                      onClick={() => labTabs.select((labTabs.index + 1) % LABS_PRODUCTS.length)}
                      className="lg:hidden self-start text-sm font-semibold text-[#2DD4BF] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      See next Labs product →
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </ScrollTabsTrack>
      </ScrollPanel>

      {/* Industries Section */}
      <section id="industries" className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-3">
              <span className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">
                Industries
              </span>
              <ScrollRevealText
                text="Proven in the sectors where precision matters"
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
              />
              <p className="text-lg text-[#4A5670]">
                From patient records to high-throughput payments, we engineer platforms where
                security, scale, and compliance cannot slip.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigateContact(
                  'New product or MVP',
                  'Inquiry across regulated industry product engineering.'
                )
              }
              className="self-start md:self-auto text-sm font-semibold text-[#0B0F19] hover:text-[#1C2BFF] cursor-pointer whitespace-nowrap"
            >
              All industries →
            </button>
          </div>

          <div role="tablist" aria-label="Industries" className="flex flex-wrap gap-2">
            {INDUSTRIES.map((ind) => {
              const isSelected = ind.id === activeIndustry.id;
              return (
                <button
                  key={ind.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndustryId(ind.id)}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'bg-[#F2F5FC] text-[#4A5670] hover:text-[#0B0F19]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="industryTabPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0B0F19]"
                    />
                  )}
                  <span className="relative z-10">{ind.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="brand-card-glow p-7 sm:p-10 rounded-3xl border border-gray-200/80"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 flex flex-col gap-4">
                  <h3 className="font-display text-3xl font-bold text-[#0B0F19]">
                    {activeIndustry.title}
                  </h3>
                  <p className="text-base sm:text-lg text-[#4A5670] leading-relaxed">
                    {activeIndustry.desc}
                  </p>
                  <p className="text-sm sm:text-base text-[#0B0F19] font-semibold">
                    {activeIndustry.cs}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigateContact(
                          'New product or MVP',
                          `Exploring a ${activeIndustry.title} build.`
                        )
                      }
                      className="px-6 py-3 rounded-full bg-[#0B0F19] hover:bg-[#1A2238] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Explore {activeIndustry.title}
                    </button>
                    <button
                      type="button"
                      onClick={handleOpenIndustryCase}
                      className="text-sm font-semibold text-[#0B0F19] hover:text-[#1C2BFF] cursor-pointer"
                    >
                      Read the {activeIndustry.linkedCaseName ?? activeIndustry.title} case study →
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  <div className="p-6 rounded-2xl bg-white border border-gray-200/80">
                    <CountUp
                      value={activeIndustry.m1}
                      className="block font-display text-3xl font-extrabold text-[#0B0F19] tabular-nums"
                    />
                    <p className="text-sm text-[#4A5670] mt-1">{activeIndustry.l1}</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-gray-200/80">
                    <CountUp
                      value={activeIndustry.m2}
                      className="block font-display text-3xl font-extrabold text-[#1C2BFF] tabular-nums"
                    />
                    <p className="text-sm text-[#4A5670] mt-1">{activeIndustry.l2}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Client Voices */}
      <section id="voices" className="bg-[#F2F5FC] py-14 sm:py-20 border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="max-w-3xl space-y-2">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">
              Client voices
            </span>
            <ScrollRevealText
              text="What clients say after the build"
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {visibleVoices.map((voice, idx) => (
              <motion.article
                key={voice.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1, ease: EASE_OUT }}
                className="p-7 rounded-3xl bg-white border border-gray-200/80 hover:shadow-[0_30px_60px_-35px_rgba(11,15,25,0.35)] hover:-translate-y-1 transition-[box-shadow,translate] duration-300 flex flex-col justify-between gap-5"
              >
                <p className="text-sm sm:text-base text-[#4A5670] leading-relaxed">
                  &ldquo;{voice.quote}&rdquo;
                </p>
                <footer className="pt-4 border-t border-gray-100 flex flex-col gap-1">
                  <span className="font-display text-base font-bold text-[#0B0F19]">
                    {voice.author}
                  </span>
                  <span className="text-xs text-[#6B7891]">{voice.role}</span>
                  <div className="flex flex-wrap items-center gap-4 pt-2 font-label text-xs text-[#0B0F19]">
                    {voice.links.map((lnk) => (
                      <button
                        key={lnk.label}
                        type="button"
                        onClick={() => {
                          if (lnk.action === 'case' && lnk.target) {
                            const found = CASE_STUDIES.find((c) => c.name === lnk.target);
                            if (found) {
                              onSelectCase(found);
                              return;
                            }
                          }
                          onSelectTestimonial(voice);
                        }}
                        className="hover:text-[#1C2BFF] font-semibold cursor-pointer"
                      >
                        {lnk.label}
                      </button>
                    ))}
                  </div>
                </footer>
              </motion.article>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              id="toggle-voices-btn"
              type="button"
              onClick={() => setShowAllVoices((prev) => !prev)}
              className="px-7 py-3 rounded-full border border-gray-200 bg-white text-[#0B0F19] text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {showAllVoices ? 'Show Less' : 'Show More Client Stories'}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
