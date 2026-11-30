import { motion, useMotionTemplate, useScroll, useSpring, useTransform } from 'motion/react';
import { MouseEvent, useRef, useState } from 'react';

interface RhinonBrainSectionProps {
  onNavigateContact: (presetTopic?: string, presetRequest?: string) => void;
}

const MODELS = ['RhinonOS²', 'GPT', 'Claude Opus', 'Gemini'];

const TOP_STRIP = [
  {
    label: 'CONTEXT',
    desc: 'Sees your tasks, docs, and repos in real time—no briefing required.',
    items: ['Sprint Specs', 'Pull Requests', 'Live Telemetry'],
  },
  {
    label: 'INTELLIGENCE',
    desc: 'Routes every job to the best frontier model with full workspace context.',
    items: MODELS,
  },
  {
    label: 'PERSONALITY',
    desc: 'Adapts to your engineering tone, shorthand, and review standards.',
    items: ['tone: "direct, zero fluff"', 'prefers: "tables over bullets"', 'compliance: "SOC 2 / VPC"'],
  },
];

const BENTO_CARDS = [
  {
    label: 'MEMORY & PREFERENCES',
    desc: 'Learns how your team ships and sharpens every output automatically.',
    chips: ['Memory Updated', 'Values clarity'],
  },
  {
    label: 'EVERY AI, UNLIMITED',
    desc: 'GPT, Claude, and Gemini running grounded in your live codebase.',
    chips: ['Gemini', 'Claude', 'ChatGPT'],
  },
  {
    label: 'MULTIPLAYER AI',
    desc: 'Shared team context compounds so every pod moves faster.',
    chips: ['Visual Designer', 'Developer', 'Strategist'],
  },
  {
    label: 'CONNECTED APPS & MCP',
    desc: 'Taps GitHub, Drive, Figma, and Salesforce via live MCP.',
    chips: ['GitHub', 'Figma', 'Slack', 'MCP ONLINE'],
  },
  {
    label: 'AMBIENT INTELLIGENCE',
    desc: 'Surfaces blockers, related tasks, and nudges before you ask.',
    chips: ['Gathering Data...', 'Improve Billing Errors', 'Optimize Load Time'],
  },
  {
    label: 'DEEP SEARCH',
    desc: 'Queries your workspace, apps, and live telemetry in one pass.',
    chips: ['Velocity: 4.2x', 'Reports build in progress...'],
  },
];

export function RhinonBrainSection({ onNavigateContact }: RhinonBrainSectionProps) {
  const [selectedModel, setSelectedModel] = useState('RhinonOS²');
  const expandRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: enterProgress } = useScroll({
    target: expandRef,
    offset: ['start 58%', 'start 22%'],
  });
  const { scrollYProgress: exitProgress } = useScroll({
    target: expandRef,
    offset: ['end 88%', 'end 46%'],
  });

  const openness = useTransform([enterProgress, exitProgress], ([enter, exit]: number[]) =>
    Math.max(0, Math.min(enter, 1 - exit))
  );
  const smoothOpen = useSpring(openness, { stiffness: 240, damping: 32, mass: 0.45 });
  const inv = useTransform(smoothOpen, (v) => 1 - v);
  const clipInsetX = useTransform(inv, (v) => v * 6);
  const clipRadius = useTransform(inv, (v) => v * 28);
  const clipPath = useMotionTemplate`inset(0px calc(${clipInsetX} * 1vw) 0px calc(${clipInsetX} * 1vw) round ${clipRadius}px)`;

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="rhinonos-architecture"
      ref={expandRef}
      className="bg-gradient-to-b from-[#F4F5F7] via-[#F4F5F7] to-white pt-6 sm:pt-10 pb-8 sm:pb-12 overflow-x-clip"
    >
      <motion.div
        style={{ clipPath }}
        className="relative bg-black text-white overflow-hidden will-change-[clip-path]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[130px] left-1/2 -translate-x-1/2 w-[880px] h-[300px] rounded-full opacity-55 blur-[110px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(236,72,153,0.4) 0%, rgba(168,85,247,0.32) 40%, rgba(249,115,22,0.16) 65%, transparent 78%)',
          }}
        />

        <div className="relative z-10 max-w-[1140px] mx-auto px-8 sm:px-12 pt-16 sm:pt-24 pb-20 sm:pb-24">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="font-display text-2xl sm:text-[28px] font-bold tracking-tight">
              RhinonOS<sup className="text-sm ml-0.5 text-white/90">2</sup>
            </div>
            <h2 className="font-display text-4xl sm:text-[54px] font-bold tracking-[-0.035em] leading-[1.06]">
              The best AI is <em className="italic">your</em> AI
            </h2>
            <p className="text-sm sm:text-base text-[#a1a1aa]">
              Already plugged into your team, your tools, and your tasks.
            </p>
            <div className="pt-1 font-label text-[10px] uppercase tracking-[0.14em] text-[#71717a]">
              AVAILABLE EVERYWHERE · MACOS · IOS · WINDOWS · ANDROID
            </div>
          </div>

          {/* Top 3-Column Strip */}
          <div className="brain2-grid grid grid-cols-1 lg:grid-cols-3 rounded-2xl overflow-hidden bg-[#060608] mb-16 sm:mb-20">
            {TOP_STRIP.map((col) => (
              <div
                key={col.label}
                onMouseMove={handleMouseMove}
                className="brain2-panel relative p-6 sm:p-7 flex flex-col justify-between gap-5 min-h-[240px]"
              >
                <div className="relative z-10 space-y-1.5">
                  <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[#8e8e98] font-semibold block">
                    {col.label}
                  </span>
                  <p className="text-[13px] leading-relaxed text-[#d4d4dc]">{col.desc}</p>
                </div>
                <div className="relative z-10 space-y-1.5">
                  {col.items.map((item) => (
                    <div
                      key={item}
                      className="px-3 py-1.5 rounded-lg bg-[#0e0e13] border border-white/10 text-xs text-[#d4d4dc] truncate"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mb-10 space-y-2">
            <h2 className="font-display text-3xl sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.12]">
              Nothing comes close to RhinonOS²
            </h2>
            <p className="text-sm sm:text-base text-[#8e8e98]">
              We rebuilt enterprise AI from the ground up.
            </p>
          </div>

          {/* 3x2 Simple Text Cards Grid */}
          <div className="brain2-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden bg-[#060608]">
            {BENTO_CARDS.map((card) => (
              <article
                key={card.label}
                onMouseMove={handleMouseMove}
                className="brain2-panel relative p-6 sm:p-7 min-h-[240px] flex flex-col justify-between gap-5"
              >
                <div className="relative z-[2] space-y-1.5">
                  <span className="block font-label text-[10px] font-semibold tracking-[0.12em] uppercase text-[#8e8e98]">
                    {card.label}
                  </span>
                  <p className="text-[13px] leading-relaxed text-[#d4d4dc]">{card.desc}</p>
                </div>
                <div className="relative z-[2] flex flex-wrap gap-1.5">
                  {card.chips.map((chip) => {
                    const isSelectable = card.label === 'EVERY AI, UNLIMITED';
                    const isActive = isSelectable && selectedModel === chip;
                    return isSelectable ? (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => setSelectedModel(chip)}
                        className={`px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-white/15 border-white/30 text-white'
                            : 'bg-[#0e0e13] border-white/10 text-[#a1a1aa] hover:text-white'
                        }`}
                      >
                        {chip}
                      </button>
                    ) : (
                      <span
                        key={chip}
                        className="px-3 py-1.5 rounded-lg bg-[#0e0e13] border border-white/10 text-xs text-[#e4e4ec]"
                      >
                        {chip}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>

          <div className="relative mt-16 sm:mt-20 pt-8 text-center space-y-5">
            <h3 className="font-display text-3xl sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] max-w-md mx-auto">
              The only AI that actually knows your work
            </h3>
            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigateContact(
                    'AI or AI agents',
                    'Interested in deploying RhinonOS² multi-model AI & MCP connectors.'
                  )
                }
                className="px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-black bg-white hover:bg-gray-100 shadow-[0_0_32px_rgba(255,255,255,0.22)] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                Get Started with RhinonOS
              </button>
              <a href="#labs" className="text-[11px] font-medium text-[#a1a1aa] hover:text-white">
                Learn more
              </a>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-64 left-1/2 -translate-x-1/2 w-[150%] h-[380px] rounded-[100%] border-t border-white/15 opacity-75"
          style={{
            background:
              'radial-gradient(ellipse at top, rgba(168,85,247,0.34) 0%, rgba(236,72,153,0.2) 34%, rgba(15,10,20,0.92) 70%)',
          }}
        />
      </motion.div>
    </section>
  );
}
