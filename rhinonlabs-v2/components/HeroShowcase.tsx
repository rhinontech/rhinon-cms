'use client';

import { ArrowUpRight, Check, Cloud, CloudCog, Cpu } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from 'motion/react';
import { Fragment, useRef, useState } from 'react';
import { GENERATED_IMAGES, IMPACT_TICKER, SHOWCASE_ITEMS } from '../data/rhinonData';
import { CountUp } from './motion/CountUp';
import { ScrollRevealText } from './motion/ScrollRevealText';
import { useAutoCycle } from './motion/useAutoCycle';
import { ResilientImage } from './ResilientImage';

interface HeroShowcaseProps {
  onNavigateContact: (presetTopic?: string) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const HERO_LINES = ['AI-native engineering.', 'Ship in weeks.'];
const SHOWCASE_INTERVAL_MS = 6000;

export function HeroShowcase({ onNavigateContact }: HeroShowcaseProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const frameY = useTransform(heroProgress, [0, 1], [0, -70]);
  const imageY = useTransform(heroProgress, [0, 1], [0, 60]);
  const imageScale = useTransform(heroProgress, [0, 1], [1.06, 1.14]);
  const chipTopY = useTransform(heroProgress, [0, 1], [0, -50]);
  const chipBottomY = useTransform(heroProgress, [0, 1], [0, 40]);

  const showcaseRef = useRef<HTMLDivElement>(null);
  const showcaseInView = useInView(showcaseRef, { amount: 0.35 });
  const [hovered, setHovered] = useState(false);
  const { index: activeIdx, select, progress } = useAutoCycle(
    SHOWCASE_ITEMS.length,
    SHOWCASE_INTERVAL_MS,
    showcaseInView && !hovered
  );
  const activeItem = SHOWCASE_ITEMS[activeIdx] ?? SHOWCASE_ITEMS[0];

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'center center'],
  });
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const cardRotateX = useTransform(scrollYProgress, [0, 1], [8, 0]);

  let wordIdx = 0;

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-14">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="gradient-ring inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-label text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#121314]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#FF6A2B] opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF6A2B]" />
              </span>
              Trusted by startups &amp; enterprises across 22+ countries
            </motion.p>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-[4.5rem] font-extrabold tracking-[-0.04em] leading-[1.02] text-[#121314]">
              {HERO_LINES.map((line, lineIdx) => (
                <span key={line} className="block">
                  {line.split(' ').map((word, i) => {
                    const delay = 0.08 + wordIdx++ * 0.07;
                    return (
                      <Fragment key={`${lineIdx}-${i}`}>
                        {i > 0 && ' '}
                        <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
                          <motion.span
                            className="inline-block"
                            initial={{ y: '110%' }}
                            animate={{ y: '0%' }}
                            transition={{ duration: 0.9, delay, ease: EASE_OUT }}
                          >
                            {word}
                          </motion.span>
                        </span>
                      </Fragment>
                    );
                  })}
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT }}
              className="text-lg sm:text-xl text-[#535A61] max-w-xl leading-relaxed"
            >
              We design, build, and run autonomous AI agents, mobile apps, and web platforms across
              the USA, UK, UAE, and India. Fixed scope, fixed price, and 100% IP ownership.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => onNavigateContact()}
                className="group bg-[#121314] hover:bg-[#2A2D30] text-white font-semibold px-7 py-4 rounded-full text-base transition-all duration-300 hover:shadow-[0_12px_30px_-10px_rgba(255,106,43,0.6)] inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book A 30-Minute Call</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
              <a
                href="#work"
                className="bg-[#F4F5F7] hover:bg-gray-200/80 text-[#121314] font-semibold px-7 py-4 rounded-full text-base transition-colors"
              >
                Explore 13 Case Studies
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="text-sm text-[#6B7280]"
            >
              Senior architect replies within 12 hours. NDA first if you prefer.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
            className="lg:col-span-6 relative"
          >
            <motion.div style={{ y: frameY }} className="relative">
              <div className="metamask-gradient rounded-[2rem] p-3 sm:p-4 shadow-[0_40px_80px_-30px_rgba(155,135,245,0.55)]">
                <div className="overflow-hidden rounded-[1.5rem] bg-white">
                  <motion.div style={{ y: imageY, scale: imageScale }}>
                    <ResilientImage
                      src={GENERATED_IMAGES.coralHero}
                      alt="RhinonLabs 3D AI-native engineering sculptural centerpiece"
                      className="w-full h-[300px] sm:h-[400px] lg:h-[440px] object-cover"
                      fallbackTitle="RhinonLabs AI Engineering"
                      fallbackSubtitle="Autonomous AI Agents · Mobile Apps · Web Platforms"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Floating "live" chips, the way ClickUp layers product UI over its hero */}
              <motion.div
                style={{ y: chipTopY }}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.7, ease: EASE_OUT }}
                className="hidden sm:block absolute -left-6 top-10"
              >
                <div className="float-y flex items-center gap-3 rounded-2xl bg-white/90 backdrop-blur-md border border-gray-200/80 shadow-xl px-4 py-3">
                  <span className="w-9 h-9 rounded-xl metamask-gradient flex items-center justify-center text-white text-sm font-bold">
                    R
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold text-[#121314] tabular-nums">340+ agents</p>
                    <p className="text-xs text-[#535A61]">running in production</p>
                  </div>
                  <span className="ml-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                </div>
              </motion.div>

              <motion.div
                style={{ y: chipBottomY }}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.85, ease: EASE_OUT }}
                className="hidden sm:block absolute -right-5 bottom-10"
              >
                <div
                  className="float-y flex items-center gap-2.5 rounded-2xl bg-[#121314]/90 backdrop-blur-md border border-white/10 shadow-xl px-4 py-3 text-white"
                  style={{ animationDelay: '-2.5s' }}
                >
                  <Check className="w-4 h-4 text-[#FF6A2B]" aria-hidden="true" />
                  <p className="text-sm font-semibold">First PR on day 4</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Live production impact strip — infinite marquee with faded edges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14 pt-8 border-t border-gray-100 flex items-center gap-6"
        >
          <span className="hidden md:block shrink-0 font-label text-xs uppercase tracking-[0.14em] text-[#6B7280]">
            Live in production
          </span>
          <div className="marquee-mask overflow-hidden flex-1 py-1">
            <div className="marquee-track">
              {[...IMPACT_TICKER, ...IMPACT_TICKER].map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  aria-hidden={idx >= IMPACT_TICKER.length ? 'true' : undefined}
                  className="mr-3 flex items-center gap-3 bg-[#F4F5F7] hover:bg-gray-200/70 transition-colors rounded-full pl-3 pr-5 py-2.5 shrink-0"
                >
                  <div className="w-8 h-8 rounded-full metamask-gradient flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {item.name[0]}
                  </div>
                  <div className="text-sm whitespace-nowrap">
                    <span className="font-semibold text-[#121314]">{item.name}</span>
                    <span className="text-[#535A61] ml-1.5 text-xs">{item.tag}</span>
                  </div>
                  <div className="text-sm font-semibold ml-2 text-[#121314] tabular-nums whitespace-nowrap">
                    {`${item.stat} `}
                    <span className="text-[#FF6A2B] ml-1 font-medium">{item.delta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Interactive Product & Client Showcase Frame */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-16">
        <ScrollRevealText
          text={'Built by RhinonLabs,\nrunning in production today'}
          className="text-center font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] text-[#121314] mb-8"
        />
        <div
          ref={showcaseRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setHovered(true)}
          onBlurCapture={() => setHovered(false)}
          className="flex flex-col items-center gap-6 [perspective:1400px]"
        >
          <div
            role="tablist"
            aria-label="Built by RhinonLabs showcase"
            className="flex flex-wrap justify-center gap-2"
          >
            {SHOWCASE_ITEMS.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => select(idx)}
                  className={`relative overflow-hidden px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'bg-[#F4F5F7] text-[#535A61] hover:text-[#121314]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="heroShowcasePill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#121314]"
                    >
                      <span className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-white/20 overflow-hidden">
                        <motion.span
                          style={{ scaleX: progress }}
                          className="absolute inset-0 origin-left bg-[#FF6A2B]"
                        />
                      </span>
                    </motion.span>
                  )}
                  <span className="relative z-10">{item.pillLabel}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            style={{ scale: cardScale, y: cardY, rotateX: cardRotateX }}
            className="w-full metamask-card-glow rounded-3xl border border-gray-200/80 p-6 sm:p-10 shadow-[0_30px_80px_-40px_rgba(18,19,20,0.25)] origin-top"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.32, ease: EASE_OUT }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left"
              >
                <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-label">
                      <span className="uppercase text-[#FF6A2B] font-semibold">
                        {activeItem.tag}
                      </span>
                      <span aria-hidden="true" className="text-[#535A61]">
                        ·
                      </span>
                      <span className="text-[#535A61] uppercase">BUILT BY RHINONLABS</span>
                    </div>

                    <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#121314]">
                      {activeItem.title}
                    </h2>

                    <p className="text-base text-[#535A61] leading-relaxed">{activeItem.desc}</p>

                    <ul className="flex flex-col gap-2 text-sm text-[#121314] pt-1">
                      {activeItem.highlights.map((hl, i) => (
                        <motion.li
                          key={hl}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: 0.12 + i * 0.07, ease: EASE_OUT }}
                          className="flex items-center gap-2.5"
                        >
                          <Check className="w-4 h-4 text-[#FF6A2B] shrink-0" aria-hidden="true" />
                          <span>{hl}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-5 border-t border-gray-200/80">
                    <div>
                      <CountUp
                        value={activeItem.s1}
                        className="block font-display text-2xl sm:text-3xl font-extrabold text-[#121314] tabular-nums"
                      />
                      <p className="text-sm text-[#535A61] mt-0.5">{activeItem.l1}</p>
                    </div>
                    <div>
                      <CountUp
                        value={activeItem.s2}
                        className="block font-display text-2xl sm:text-3xl font-extrabold text-[#121314] tabular-nums"
                      />
                      <p className="text-sm text-[#535A61] mt-0.5">{activeItem.l2}</p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-gray-200/80 bg-white">
                  <motion.div
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.1, ease: EASE_OUT }}
                  >
                    <ResilientImage
                      src={activeItem.image}
                      alt={`${activeItem.title} 3D architectural visualization`}
                      className="w-full h-64 sm:h-80 lg:h-[380px] object-cover transition-transform duration-500 hover:scale-[1.03]"
                      fallbackTitle={activeItem.title}
                      fallbackSubtitle={activeItem.desc}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="w-full pt-4 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm font-medium text-[#535A61]"
          >
            <span className="font-label text-xs uppercase tracking-wider text-[#6B7280]">
              Cloud &amp; AI Partners
            </span>
            <div className="flex items-center gap-2 text-[#121314] font-semibold">
              <Cloud className="w-4 h-4 text-[#9B87F5]" aria-hidden="true" />
              <span>Microsoft Azure</span>
            </div>
            <div className="flex items-center gap-2 text-[#121314] font-semibold">
              <Cpu className="w-4 h-4 text-[#FF6A2B]" aria-hidden="true" />
              <span>AWS Partner Network</span>
            </div>
            <div className="flex items-center gap-2 text-[#121314] font-semibold">
              <CloudCog className="w-4 h-4 text-[#9B87F5]" aria-hidden="true" />
              <span>Google Cloud</span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
