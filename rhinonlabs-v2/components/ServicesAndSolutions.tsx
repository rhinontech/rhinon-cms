'use client';

import {
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Bot,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GitBranch,
  Globe,
  HeartPulse,
  KeyRound,
  Rocket,
  Scale,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  UserPlus,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { ReactNode, useRef } from 'react';
import {
  AUTOMATION_SOLUTIONS,
  BENTO_SERVICES,
  MORE_SERVICES,
  SERVICES,
  WHY_PILLARS,
} from '../data/rhinonData';
import { PANEL_CONTAINER, ScrollPanel } from './motion/ScrollPanel';
import { ScrollRevealText } from './motion/ScrollRevealText';
import {
  ScrollConnector,
  ScrollTabList,
  ScrollTabsTrack,
  useScrollTabs,
} from './motion/ScrollTabs';
import { ResilientImage } from './ResilientImage';
import { useLeadCapture } from './lead/LeadCaptureProvider';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const MotionLink = motion.create(Link);
/** Pinned scroll spent on each AI solution before the next one takes over. */
const SOLUTION_STEP_PX = 420;
const pad2 = (n: number) => String(n).padStart(2, '0');

/** Image layer that drifts against the scroll inside its rounded frame (depth cue). */
function ParallaxMedia({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  return (
    <div ref={ref}>
      <motion.div style={{ y, scale: 1.16 }}>{children}</motion.div>
    </div>
  );
}

function BentoIcon({ name }: { name: 'bot' | 'smartphone' | 'globe' | 'rocket' }) {
  switch (name) {
    case 'bot':
      return <Bot className="w-6 h-6 text-[#002C70]" aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="w-6 h-6 text-[#5B7BFF]" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-6 h-6 text-[#002C70]" aria-hidden="true" />;
    default:
      return <Rocket className="w-6 h-6 text-[#5B7BFF]" aria-hidden="true" />;
  }
}

function ValueIcon({ name }: { name: 'bolt' | 'shield' | 'key' | 'users' }) {
  switch (name) {
    case 'bolt':
      return <Zap className="w-6 h-6 text-[#002C70]" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-6 h-6 text-[#5B7BFF]" aria-hidden="true" />;
    case 'key':
      return <KeyRound className="w-6 h-6 text-[#002C70]" aria-hidden="true" />;
    default:
      return <Users className="w-6 h-6 text-[#5B7BFF]" aria-hidden="true" />;
  }
}

function ServiceIcon({ name, className }: { name: string; className: string }) {
  switch (name) {
    case 'brain':
      return <Brain className={className} aria-hidden="true" />;
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={className} aria-hidden="true" />;
    default:
      return <UserPlus className={className} aria-hidden="true" />;
  }
}

function SolutionIcon({ name, className }: { name: string; className: string }) {
  switch (name) {
    case 'gitBranch':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />;
    case 'fileText':
      return <FileText className={className} aria-hidden="true" />;
    case 'audioLines':
      return <AudioLines className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'clipboardCheck':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'scale':
      return <Scale className={className} aria-hidden="true" />;
    default:
      return <HeartPulse className={className} aria-hidden="true" />;
  }
}

export function ServicesAndSolutions() {
  const { openLead, openScheduler } = useLeadCapture();
  const solutionTabs = useScrollTabs(AUTOMATION_SOLUTIONS.length);
  const activeSol = AUTOMATION_SOLUTIONS[solutionTabs.index] ?? AUTOMATION_SOLUTIONS[0];

  return (
    <>
      {/* Core Capabilities — 2x2 Bento Grid matching MetaMask Section 2 */}
      <section id="services" className="max-w-8xl box-content mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-4"
        >
          <span className="font-label text-xs uppercase tracking-[0.14em] text-[#002C70]">
            What we build
          </span>
          <ScrollRevealText
            text={'Your complete product\n& AI engineering partner'}
            className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
          />
          <p className="text-lg text-[#1F2937]">
            Senior-only engineering pods delivering autonomous AI agents, mobile apps, and scalable
            web platforms—with a fixed price and 100% IP ownership.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {BENTO_SERVICES.map((card, idx) => (
            <MotionLink
              key={card.id}
              href={card.href}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: (idx % 2) * 0.12, ease: EASE_OUT }}
              className="text-left brand-card-glow rounded-3xl p-8 sm:p-10 border border-gray-200/80 hover:border-[#002C70]/50 hover:shadow-[0_30px_60px_-30px_rgba(28,43,255,0.35)] flex flex-col justify-between transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200/70 shadow-sm flex items-center justify-center">
                    <BentoIcon name={card.iconName} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B0F19] group-hover:text-[#002C70] transition-colors">
                    <span>{card.ctaLabel}</span>
                    <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B0F19] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#1F2937] text-base leading-relaxed mb-8">{card.desc}</p>
              </div>

              <div
                className={`relative rounded-2xl overflow-hidden border border-gray-200/70 ${card.imageBg}`}
              >
                <ParallaxMedia>
                  <motion.div
                    animate={{ scale: [1, 1.025, 1] }}
                    transition={{ duration: 6 + idx, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <ResilientImage
                      src={card.image}
                      alt={`${card.title} 3D illustration`}
                      className={`w-full h-56 sm:h-64 ${card.imageFit} transition-transform duration-500 group-hover:scale-[1.03]`}
                      fallbackTitle={card.title}
                    />
                  </motion.div>
                </ParallaxMedia>
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-120%', '220%'] }}
                  transition={{
                    duration: 3.8 + idx * 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    repeatDelay: 1.8,
                  }}
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-[-20deg]"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/80 shadow-sm flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full bg-[#002C70] animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[11px] uppercase tracking-wider text-[#0B0F19] font-semibold">
                    {idx === 0
                      ? 'Agentic Pipeline'
                      : idx === 1
                        ? 'Native 60 FPS'
                        : idx === 2
                          ? 'Cloud Auto-Scale'
                          : 'Day-4 First PR'}
                  </span>
                </div>
              </div>
            </MotionLink>
          ))}
        </div>

        {/* All 6 Engineering Services Quick Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 hairline-grid rounded-3xl overflow-hidden border border-gray-200/80">
          {SERVICES.map((service, idx) => (
            <MotionLink
              key={service.title}
              href={service.href}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: EASE_OUT }}
              className="relative text-left p-7 bg-white hover:bg-[#F7F9FE] transition-colors flex flex-col justify-between gap-3 cursor-pointer group overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#002C70]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#002C70]/15"
              />
              <div className="relative flex items-center justify-between w-full">
                <span className="w-10 h-10 rounded-xl bg-[#F2F5FC] group-hover:bg-white group-hover:shadow-sm flex items-center justify-center transition-all duration-300 group-hover:-translate-y-0.5">
                  <ServiceIcon
                    name={service.iconName}
                    className="w-6 h-6 text-[#0B0F19] group-hover:text-[#002C70] transition-colors"
                  />
                </span>
                <ArrowUpRight
                  className="w-5 h-5 text-[#1F2937] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B0F19]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="relative font-display text-lg font-bold text-[#0B0F19]">{service.title}</h3>
              <p className="relative text-base text-[#1F2937] leading-relaxed">{service.desc}</p>
            </MotionLink>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-sm font-semibold text-[#4A5670]">More services</span>
          {MORE_SERVICES.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="inline-flex rounded-full border border-[#C8D2FF] bg-white px-4 py-2 text-sm font-semibold text-[#002C70] transition-colors hover:bg-[#EDF1FF]"
            >
              {service.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Why Rhinon Labs — 4-Column Pillar Strip */}
      <section id="why-us" className="max-w-8xl box-content mx-auto px-5 sm:px-8 py-12">
        <div className="max-w-2xl mb-8 space-y-3">
          <span className="font-label text-xs uppercase tracking-[0.14em] text-[#002C70]">
            Why Rhinon Labs
          </span>
          <ScrollRevealText
            text="Engineering that ships in weeks, not quarters"
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_PILLARS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.09, ease: EASE_OUT }}
              className="rounded-3xl p-7 bg-[#F2F5FC] border border-gray-200/60 hover:bg-white hover:shadow-[0_20px_50px_-30px_rgba(11,15,25,0.35)] transition-[background-color,box-shadow] duration-300"
            >
              <div className="w-11 h-11 rounded-2xl bg-white border border-gray-200/70 shadow-sm flex items-center justify-center mb-5">
                <ValueIcon name={item.iconName} />
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B0F19] mb-2">{item.title}</h3>
              <p className="text-[#1F2937] text-base leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dark AI Agents panel — rests as a narrow card, opens to full-bleed, and inside it the
          page scroll drives the solution tabs while the showcase stays pinned (ClickUp-style). */}
      <ScrollPanel id="solutions" tone="dark" className="mt-10 sm:mt-14">
        <div className={`${PANEL_CONTAINER} pt-24 sm:pt-36 lg:pt-48 flex flex-col items-center text-center`}>
          <span className="font-label text-xs uppercase tracking-[0.18em] text-[#38BDF8]">
            AI solutions, ready to deploy
          </span>
          <ScrollRevealText
            text={'Hand repetitive work to\nAI agents you can trust'}
            dimOpacity={0.22}
            className="mt-5 max-w-4xl font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-[1.02]"
          />
          <p className="mt-6 max-w-2xl text-[#A3B8CC] text-lg leading-relaxed">
            Custom AI automation built directly into your CRM, ERP, and clinical documents. A human
            approves every write, and you own the code, prompts, and data.
          </p>
          <div className="mt-6 flex items-center gap-3 font-label text-xs uppercase tracking-wider text-[#7D8DA8]">
            <span>CRM</span>
            <span aria-hidden="true">·</span>
            <span>ERP</span>
            <span aria-hidden="true">·</span>
            <span>EHR</span>
            <span aria-hidden="true">·</span>
            <span>Documents</span>
          </div>
        </div>

        <ScrollConnector className="mt-12 h-24 sm:h-36" />

        <ScrollTabsTrack
          trackRef={solutionTabs.trackRef}
          frameRef={solutionTabs.frameRef}
          count={AUTOMATION_SOLUTIONS.length}
          stepPx={SOLUTION_STEP_PX}
          className="pt-10"
        >
          <div className={PANEL_CONTAINER}>
            <div className="mb-6 lg:mb-8 flex items-center justify-between gap-4 font-label text-xs uppercase tracking-[0.14em] text-[#38BDF8]">
              <span>Autonomous agent pipelines</span>
              <span className="tabular-nums">
                <span className="text-white">{pad2(solutionTabs.index + 1)}</span> /{' '}
                {pad2(AUTOMATION_SOLUTIONS.length)}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[30%_65%] gap-6 lg:gap-[5%] items-start">
              <div>
                <ScrollTabList
                  items={AUTOMATION_SOLUTIONS.map((sol) => ({
                    key: sol.id,
                    label: sol.label,
                    note: sol.tagline,
                    icon: (
                      <SolutionIcon name={sol.iconName} className="w-6 h-6 shrink-0 text-[#38BDF8]" />
                    ),
                  }))}
                  index={solutionTabs.index}
                  progress={solutionTabs.progress}
                  onSelect={solutionTabs.select}
                  ariaLabel="AI Automation Solutions"
                  prompt="Automate anything..."
                  layoutId="solutionTabSurface"
                />
              </div>

              <div className="relative lg:-mt-6">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeSol.id}
                    initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -28, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="showcase-card solution-showcase-card rounded-3xl bg-gradient-to-br from-[#001F53] via-[#001F53]/60 to-[#0B0F19] border border-[#001F53]/80 p-5 sm:p-6 flex flex-col gap-4 shadow-[0_24px_70px_-36px_rgba(0,31,83,0.85)]"
                  >
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B0F19]">
                      <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.2, ease: EASE_OUT }}
                      >
                        <ResilientImage
                          src={activeSol.image}
                          alt={`${activeSol.label} 3D visual`}
                          className="showcase-card-image w-full h-56 sm:h-64 lg:h-auto object-cover object-center"
                          fallbackTitle={activeSol.label}
                          fallbackSubtitle={activeSol.tagline}
                          darkFallback
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3">
                        <div>
                          <span className="font-label text-[10px] sm:text-xs uppercase tracking-wider text-[#38BDF8]">
                            Autonomous Agent Pipeline
                          </span>
                          <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white mt-0.5">
                            {activeSol.label}
                          </h3>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <p className="font-display text-base sm:text-xl lg:text-4xl font-extrabold text-[#38BDF8] tabular-nums leading-none">
                            {activeSol.outcomeStat}
                          </p>
                          <p className="text-xs lg:text-sm text-white/90 mt-0.5 sm:mt-1">{activeSol.outcomeLabel}</p>
                        </div>
                      </div>
                    </div>

                    {/* On desktop the tagline already shows under the active tab. */}
                    <p className="showcase-card-description text-base sm:text-lg text-[#E2E8F0] leading-relaxed">{activeSol.tagline}</p>

                    <div className="showcase-card-steps grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.12, ease: EASE_OUT }}
                        className="p-4 rounded-2xl bg-[#090D17] border border-white/10"
                      >
                        <span className="font-label text-[11px] uppercase tracking-wider text-[#A3B8CC]">
                          01. Trigger
                        </span>
                        <p className="text-base sm:text-lg text-white mt-2 leading-relaxed">{activeSol.trigger}</p>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.22, ease: EASE_OUT }}
                        className="p-4 rounded-2xl bg-[#090D17] border border-white/15"
                      >
                        <span className="font-label text-xs uppercase tracking-wider text-[#38BDF8]">
                          02. Agent Action
                        </span>
                        <p className="text-base sm:text-lg text-white mt-2 leading-relaxed">{activeSol.agentAction}</p>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.32, ease: EASE_OUT }}
                        className="p-4 rounded-2xl bg-[#090D17] border border-white/15"
                      >
                        <span className="font-label text-[11px] uppercase tracking-wider text-[#38BDF8] flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          03. Human Gate
                        </span>
                        <p className="text-base sm:text-lg text-white mt-2 leading-relaxed">{activeSol.humanGate}</p>
                      </motion.div>
                    </div>

                    <div className="showcase-card-footer flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <span className="text-base text-[#D4DFED]">
                        Zero vendor lock-in · Deployed in your private cloud
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          openLead('automation', {
                            cta: `home.solutions.${activeSol.id}`,
                            ctaLabel: `Deploy ${activeSol.label}`,
                            interest: activeSol.label,
                          })
                        }
                        className="inline-flex items-center justify-center gap-1.5 sm:gap-2 w-full sm:w-auto max-w-full px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white text-[#0B0F19] hover:bg-gray-100 font-semibold text-[11px] sm:text-sm whitespace-nowrap transition-colors cursor-pointer"
                      >
                        <span>Deploy {activeSol.label}</span>
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </ScrollTabsTrack>

        {/* Discovery Callout Strip */}
        <div className={`${PANEL_CONTAINER} pt-16 pb-20 sm:pb-28`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="p-6 sm:p-8 rounded-3xl bg-[#111726] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="max-w-2xl space-y-2">
              <span className="font-label text-xs uppercase tracking-wider text-[#38BDF8]">
                AI AUTOMATION DISCOVERY
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Not sure where to start? Find your best use cases in weeks.
              </h3>
              <p className="text-base text-[#A3B8CC]">
                30 to 70% less time and cost on automated work in year one. That is the target we
                plan against.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  openScheduler({
                    cta: 'home.solutions.discovery-call',
                    ctaLabel: 'Book A Discovery Call',
                    interest: 'AI automation discovery call',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#0B0F19] hover:bg-gray-100 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Book A Discovery Call</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <p className="text-xs text-[#A3B8CC]">
                Free 30-minute call first. NDA before you share anything.
              </p>
            </div>
          </motion.div>
        </div>
      </ScrollPanel>
    </>
  );
}
