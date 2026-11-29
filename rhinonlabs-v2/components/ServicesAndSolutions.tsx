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
import { ReactNode, useRef } from 'react';
import {
  AUTOMATION_SOLUTIONS,
  BENTO_SERVICES,
  SERVICES,
  WHY_PILLARS,
} from '../data/rhinonData';
import { Aurora } from './motion/Aurora';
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

interface ServicesAndSolutionsProps {
  onNavigateContact: (presetTopic?: string, presetRequest?: string) => void;
}

function BentoIcon({ name }: { name: 'bot' | 'smartphone' | 'globe' | 'rocket' }) {
  switch (name) {
    case 'bot':
      return <Bot className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="w-6 h-6 text-[#9B87F5]" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
    default:
      return <Rocket className="w-6 h-6 text-[#9B87F5]" aria-hidden="true" />;
  }
}

function ValueIcon({ name }: { name: 'bolt' | 'shield' | 'key' | 'users' }) {
  switch (name) {
    case 'bolt':
      return <Zap className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="w-6 h-6 text-[#9B87F5]" aria-hidden="true" />;
    case 'key':
      return <KeyRound className="w-6 h-6 text-[#FF6B35]" aria-hidden="true" />;
    default:
      return <Users className="w-6 h-6 text-[#9B87F5]" aria-hidden="true" />;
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

export function ServicesAndSolutions({ onNavigateContact }: ServicesAndSolutionsProps) {
  const solutionTabs = useScrollTabs(AUTOMATION_SOLUTIONS.length);
  const activeSol = AUTOMATION_SOLUTIONS[solutionTabs.index] ?? AUTOMATION_SOLUTIONS[0];

  return (
    <>
      {/* Core Capabilities — 2x2 Bento Grid matching MetaMask Section 2 */}
      <section id="services" className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-4"
        >
          <span className="font-label text-xs uppercase tracking-[0.14em] text-[#FF6A2B]">
            What we build
          </span>
          <ScrollRevealText
            text={'Your complete product\n& AI engineering partner'}
            className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#121314]"
          />
          <p className="text-lg text-[#535A61]">
            Senior-only engineering pods delivering autonomous AI agents, mobile apps, and scalable
            web platforms—with a fixed price and 100% IP ownership.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {BENTO_SERVICES.map((card, idx) => (
            <motion.button
              key={card.id}
              type="button"
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: (idx % 2) * 0.12, ease: EASE_OUT }}
              onClick={() => onNavigateContact(card.formOption, `Interested in ${card.title}: `)}
              className="text-left metamask-card-glow rounded-3xl p-8 sm:p-10 border border-gray-200/80 hover:border-[#FF6A2B]/50 hover:shadow-[0_30px_60px_-30px_rgba(255,106,43,0.35)] flex flex-col justify-between transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200/70 shadow-sm flex items-center justify-center">
                    <BentoIcon name={card.iconName} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121314] group-hover:text-[#FF6A2B] transition-colors">
                    <span>{card.ctaLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121314] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#535A61] text-base leading-relaxed mb-8">{card.desc}</p>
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
                    className="w-2 h-2 rounded-full bg-[#FF6A2B] animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[11px] uppercase tracking-wider text-[#121314] font-semibold">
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
            </motion.button>
          ))}
        </div>

        {/* All 6 Engineering Services Quick Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 hairline-grid rounded-3xl overflow-hidden border border-gray-200/80">
          {SERVICES.map((service, idx) => (
            <motion.button
              key={service.title}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease: EASE_OUT }}
              onClick={() =>
                onNavigateContact(service.formOption, `Interested in ${service.title}: `)
              }
              className="relative text-left p-7 bg-white hover:bg-[#FAFAFB] transition-colors flex flex-col justify-between gap-3 cursor-pointer group overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#FF6A2B]/0 blur-2xl transition-colors duration-500 group-hover:bg-[#FF6A2B]/15"
              />
              <div className="relative flex items-center justify-between w-full">
                <span className="w-10 h-10 rounded-xl bg-[#F4F5F7] group-hover:bg-white group-hover:shadow-sm flex items-center justify-center transition-all duration-300 group-hover:-translate-y-0.5">
                  <ServiceIcon
                    name={service.iconName}
                    className="w-5 h-5 text-[#121314] group-hover:text-[#FF6A2B] transition-colors"
                  />
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#535A61] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#121314]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="relative font-display text-lg font-bold text-[#121314]">{service.title}</h3>
              <p className="relative text-sm text-[#535A61] leading-relaxed">{service.desc}</p>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Why RhinonLabs — 4-Column Pillar Strip */}
      <section id="why-us" className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="max-w-2xl mb-8 space-y-3">
          <span className="font-label text-xs uppercase tracking-[0.14em] text-[#FF6A2B]">
            Why RhinonLabs
          </span>
          <ScrollRevealText
            text="Engineering that ships in weeks, not quarters"
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#121314]"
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
              className="rounded-3xl p-7 bg-[#F4F5F7] border border-gray-200/60 hover:bg-white hover:shadow-[0_20px_50px_-30px_rgba(18,19,20,0.35)] transition-[background-color,box-shadow] duration-300"
            >
              <div className="w-11 h-11 rounded-2xl bg-white border border-gray-200/70 shadow-sm flex items-center justify-center mb-5">
                <ValueIcon name={item.iconName} />
              </div>
              <h3 className="font-display text-lg font-bold text-[#121314] mb-2">{item.title}</h3>
              <p className="text-[#535A61] text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dark AI Agents panel — rests as a narrow card, opens to full-bleed, and inside it the
          page scroll drives the solution tabs while the showcase stays pinned (ClickUp-style). */}
      <ScrollPanel id="solutions" tone="dark" className="grain mt-10 sm:mt-14">
        <Aurora />

        <div className={`${PANEL_CONTAINER} pt-24 sm:pt-36 lg:pt-48 flex flex-col items-center text-center`}>
          <span className="font-label text-xs uppercase tracking-[0.18em] text-[#FF6B35]">
            AI solutions, ready to deploy
          </span>
          <ScrollRevealText
            text={'Hand repetitive work to\nAI agents you can trust'}
            dimOpacity={0.22}
            className="mt-5 max-w-4xl font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-[1.02]"
          />
          <p className="mt-6 max-w-2xl text-gray-400 text-lg leading-relaxed">
            Custom AI automation built directly into your CRM, ERP, and clinical documents. A human
            approves every write, and you own the code, prompts, and data.
          </p>
          <div className="mt-6 flex items-center gap-3 font-label text-xs uppercase tracking-wider text-gray-500">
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
            <div className="mb-6 lg:mb-8 flex items-center justify-between gap-4 font-label text-xs uppercase tracking-[0.14em] text-gray-500">
              <span>Autonomous agent pipelines</span>
              <span className="tabular-nums">
                <span className="text-white">{pad2(solutionTabs.index + 1)}</span> /{' '}
                {pad2(AUTOMATION_SOLUTIONS.length)}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              <div className="lg:col-span-5">
                <ScrollTabList
                  items={AUTOMATION_SOLUTIONS.map((sol) => ({
                    key: sol.id,
                    label: sol.label,
                    note: sol.tagline,
                    icon: (
                      <SolutionIcon name={sol.iconName} className="w-4 h-4 shrink-0 text-[#9B87F5]" />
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

              <div className="lg:col-span-7 relative">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeSol.id}
                    initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -28, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: EASE_OUT }}
                    className="rounded-3xl bg-[#141518] border border-white/10 p-5 sm:p-6 flex flex-col gap-5"
                  >
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#121314]">
                      <motion.div
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.2, ease: EASE_OUT }}
                      >
                        <ResilientImage
                          src={activeSol.image}
                          alt={`${activeSol.label} 3D visual`}
                          className="w-full h-52 sm:h-60 object-cover"
                          fallbackTitle={activeSol.label}
                          fallbackSubtitle={activeSol.tagline}
                          darkFallback
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121314] via-[#121314]/40 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                        <div>
                          <span className="font-label text-xs uppercase tracking-wider text-[#FF6B35]">
                            Autonomous Agent Pipeline
                          </span>
                          <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                            {activeSol.label}
                          </h3>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#9B87F5] tabular-nums leading-none">
                            {activeSol.outcomeStat}
                          </p>
                          <p className="text-xs text-gray-300 mt-1">{activeSol.outcomeLabel}</p>
                        </div>
                      </div>
                    </div>

                    {/* On desktop the tagline already shows under the active tab. */}
                    <p className="lg:hidden text-base text-gray-300">{activeSol.tagline}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.12, ease: EASE_OUT }}
                        className="p-4 rounded-2xl bg-[#0E0F11] border border-white/10"
                      >
                        <span className="font-label text-[11px] uppercase tracking-wider text-gray-400">
                          01. Trigger
                        </span>
                        <p className="text-sm text-white mt-1">{activeSol.trigger}</p>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.22, ease: EASE_OUT }}
                        className="p-4 rounded-2xl bg-[#0E0F11] border border-[#9B87F5]/40"
                      >
                        <span className="font-label text-[11px] uppercase tracking-wider text-[#9B87F5]">
                          02. Agent Action
                        </span>
                        <p className="text-sm text-white mt-1">{activeSol.agentAction}</p>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.32, ease: EASE_OUT }}
                        className="p-4 rounded-2xl bg-[#0E0F11] border border-[#FF6B35]/40"
                      >
                        <span className="font-label text-[11px] uppercase tracking-wider text-[#FF6B35] flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          03. Human Gate
                        </span>
                        <p className="text-sm text-white mt-1">{activeSol.humanGate}</p>
                      </motion.div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <span className="text-sm text-gray-400">
                        Zero vendor lock-in · Deployed in your private cloud
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigateContact(
                            'AI or AI agents',
                            `Looking to deploy ${activeSol.label} inside our workflows.`
                          )
                        }
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#121314] hover:bg-gray-100 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Deploy {activeSol.label}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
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
            className="p-6 sm:p-8 rounded-3xl bg-[#1A1C1F] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="max-w-2xl space-y-2">
              <span className="font-label text-xs uppercase tracking-wider text-[#9B87F5]">
                AI AUTOMATION DISCOVERY
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Not sure where to start? Find your best use cases in weeks.
              </h3>
              <p className="text-base text-gray-400">
                30 to 70% less time and cost on automated work in year one. That is the target we
                plan against.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onNavigateContact(
                    'AI or AI agents',
                    'Requesting an AI Automation Discovery Call to identify highest-ROI agent workflows.'
                  )
                }
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white text-[#121314] hover:bg-gray-100 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Book A Discovery Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-gray-400">
                Free 30-minute call first. NDA before you share anything.
              </p>
            </div>
          </motion.div>
        </div>
      </ScrollPanel>
    </>
  );
}
