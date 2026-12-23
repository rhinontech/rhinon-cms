'use client';

import { ArrowUpRight, Bot, Code2, Rocket, ShieldCheck } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Fragment, useRef } from 'react';
import Link from 'next/link';
import { IMPACT_TICKER } from '../data/rhinonData';
import { CloudPartners } from './CloudPartners';
import { HeroProductShowcase } from './HeroProductShowcase';

interface HeroShowcaseProps {
  onNavigateContact: (presetTopic?: string) => void;
  onOpenScheduler?: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** Line set in rhinonlabs' italic serif accent (blue gradient). */
const ACCENT_LINE = 1;

export function HeroShowcase({ onNavigateContact, onOpenScheduler, heading }: HeroShowcaseProps & { heading: string }) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const frameY = useTransform(heroProgress, [0, 1], [0, -70]);

  let wordIdx = 0;

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative isolate mx-auto max-w-8xl box-content overflow-hidden px-5 pt-10 pb-14 sm:px-8 sm:pt-14">
        <svg aria-hidden="true" viewBox="0 0 900 760" preserveAspectRatio="none" className="pointer-events-none absolute -right-24 top-0 -z-10 h-full w-[72%] opacity-65">
          <g fill="none" stroke="#D9DFFF" strokeWidth="1">
            <ellipse cx="540" cy="380" rx="210" ry="360" />
            <ellipse cx="540" cy="380" rx="310" ry="360" />
            <ellipse cx="540" cy="380" rx="410" ry="360" />
            <path d="M120 380H960M188 190C420 330 660 430 900 570M188 570C420 430 660 330 900 190" />
          </g>
          <g fill="#AAB7FF">
            <circle cx="330" cy="20" r="3"/><circle cx="640" cy="80" r="3"/><circle cx="820" cy="170" r="3"/>
            <circle cx="230" cy="380" r="3"/><circle cx="855" cy="380" r="3"/><circle cx="680" cy="690" r="3"/>
          </g>
        </svg>
        <div className="relative grid items-center lg:grid-cols-12 lg:gap-0">
          <div className="space-y-6 lg:col-span-5 lg:pr-2">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="gradient-ring inline-flex max-w-full xl:max-w-none items-center gap-2 rounded-2xl sm:rounded-full px-3.5 py-1.5 font-label text-[10px] sm:text-[11px] xl:text-[10px] uppercase tracking-[0.05em] xl:tracking-[0.04em] xl:whitespace-nowrap text-[#0B0F19]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#002C70] opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#002C70]" />
              </span>
              For startups and growing businesses
            </motion.p>

            <h1 className="font-display text-5xl sm:text-6xl xl:text-[62px] font-extrabold tracking-[-0.04em] leading-[1.02] text-[#0B0F19]">
              {[heading, "Make room for what’s next."].map((line, lineIdx) => (
                <span key={line} className="block">
                  {line.split(' ').map((word, i) => {
                    const delay = 0.08 + wordIdx++ * 0.07;
                    return (
                      <Fragment key={`${lineIdx}-${i}`}>
                        {i > 0 && ' '}
                        <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
                          <motion.span
                            className={`inline-block ${lineIdx === ACCENT_LINE ? 'serif-accent text-[1.08em]' : ''}`}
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
              className="text-lg sm:text-xl text-[#1F2937] max-w-xl leading-relaxed"
            >
              We build operations software for growing businesses—custom software that scales
              operations, from web and mobile apps to dashboards and thoughtful AI automation.
              Bring us one recurring handoff and explore how a smoother workflow could help your
              team focus on what comes next.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <button
                type="button"
                onClick={() => (onOpenScheduler ? onOpenScheduler() : onNavigateContact())}
                className="group bg-[#002C70] hover:bg-[#001F52] text-white font-semibold px-5 py-3 sm:pl-7 sm:pr-10 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-300 hover:shadow-[0_12px_30px_-10px_rgba(28,43,255,0.6)] inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Explore your next step</span>
                <ArrowUpRight
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
              <Link
                href="/case-studies"
                className="bg-[#F2F5FC] hover:bg-gray-200/80 text-[#0B0F19] font-semibold px-7 py-4 rounded-full text-base transition-colors"
              >
                Explore Case Studies
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="text-sm text-[#6B7891]"
            >
              A relaxed 30-minute conversation with an engineer. NDA before project details.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
            className="relative lg:col-span-7 lg:-ml-1"
          >
            <motion.div style={{ y: frameY }}>
              <HeroProductShowcase />
              {/* Inside the parallax frame so the logos travel with the industry tabs above them */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-7 sm:mt-8"
              >
                <CloudPartners className="lg:justify-end" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Selected proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14 pt-8 border-t border-gray-100 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6"
        >
          <span className="shrink-0 font-label text-xs uppercase tracking-[0.14em] text-[#6B7891]">
            Built and shipped
          </span>
          <div className="marquee-mask overflow-hidden flex-1 py-1">
            <div className="marquee-track">
              {[...IMPACT_TICKER, ...IMPACT_TICKER].map((item, idx) => {
                const hrefMap: Record<string, string> = {
                  'Apexis Pro': '/case-studies/apexispro',
                  FurrCircle: 'case-studies/furrcircle-the-all-in-one-app-for-pet-parents',
                  'SR Fitout': '/case-studies/srfitout',
                  MVPs: 'services/mvp-development',
                  Ownership: '/ip-protection',
                  'AI Agents': '/solutions',
                  Developers: '/hire-developers',
                };
                return (
                <Link
                  key={`${item.name}-${idx}`}
                  href={hrefMap[item.name] || '/case-studies'}
                  aria-hidden={idx >= IMPACT_TICKER.length ? 'true' : undefined}
                  className="mr-3 flex items-center gap-3 bg-[#F2F5FC] hover:bg-gray-200/70 transition-colors rounded-full pl-1.5 pr-4 py-1 shrink-0"
                >
                  {(() => {
                    const logos: Record<string, { src: string; dark?: boolean }> = {
                      'Apexis Pro': { src: '/images/photos/apexispro.png' },
                      FurrCircle: { src: '/images/photos/furrcircle-light.png' },
                      'SR Fitout': { src: '/images/photos/sr-fitout-white.png', dark: true },
                    };
                    const logo = logos[item.name];
                    if (logo) {
                      return (
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 overflow-hidden ${logo.dark ? 'bg-[#0B0F19]' : 'bg-white border border-gray-200'}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={logo.src} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                      );
                    }
                    const icons: Record<string, typeof Rocket> = {
                      MVPs: Rocket,
                      Ownership: ShieldCheck,
                      'AI Agents': Bot,
                      Developers: Code2,
                    };
                    const Icon = icons[item.name];
                    return (
                      <div className="w-16 h-16 rounded-full brand-gradient flex items-center justify-center text-white shrink-0">
                        {Icon ? <Icon className="w-8 h-8" aria-hidden="true" /> : <span className="text-xs font-bold">{item.name[0]}</span>}
                      </div>
                    );
                  })()}
                  <div className="text-sm whitespace-nowrap">
                    <span className="font-semibold text-[#0B0F19]">{item.name}</span>
                    <span className="text-[#1F2937] ml-1.5 text-xs">{item.tag}</span>
                  </div>
                  <div className="text-sm font-semibold ml-2 text-[#0B0F19] tabular-nums whitespace-nowrap">
                    {`${item.stat} `}
                    <span className="text-[#002C70] ml-1 font-medium">{item.delta}</span>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>


    </>
  );
}
