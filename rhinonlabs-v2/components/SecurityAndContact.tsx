'use client';

import { ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import {
  FAQS,
  PHOTOS,
  PRESS_COVERAGE,
  SECURITY_PILLARS,
} from '../data/rhinonData';
import { PANEL_CONTAINER, ScrollPanel } from './motion/ScrollPanel';
import { ScrollRevealText } from './motion/ScrollRevealText';
import { ResilientImage } from './ResilientImage';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

interface SecurityAndContactProps {
  presetTopic: string;
  presetRequest: string;
  onOpenSecurityModal: () => void;
  onOpenScheduler?: () => void;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

export function SecurityAndContact({
  onOpenSecurityModal,
  onOpenScheduler,
}: SecurityAndContactProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  return (
    <>
      <section id="security" className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <div className="flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col gap-5"
            >
              <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-[#F2F5FC]">
                <ResilientImage
                  src={PHOTOS.security}
                  alt="Cryptographic security shield 3D artwork"
                  className="w-full h-60 object-cover"
                  fallbackTitle="Security & Compliance"
                />
              </div>
              <ScrollRevealText
                text="Your data stays safe, and your code stays yours"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
              />
              <p className="text-base sm:text-lg text-[#1F2937] leading-relaxed">
                Every layer of our delivery pipeline is engineered around the compliance posture your
                product must satisfy, so you ship rapidly without security debt.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs font-label text-[#0B0F19]">
                <span>NDA first</span>
                <span aria-hidden="true" className="text-[#1F2937]">
                  ·
                </span>
                <span>Encryption and audit logs</span>
                <span aria-hidden="true" className="text-[#1F2937]">
                  ·
                </span>
                <span>Scope agreed in writing</span>
                <span aria-hidden="true" className="text-[#1F2937]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onOpenSecurityModal}
                  className="font-body text-sm font-semibold text-[#1C2BFF] hover:underline cursor-pointer"
                >
                  How we protect your data →
                </button>
              </div>
            </motion.div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SECURITY_PILLARS.map((pillar, idx) => (
                <motion.button
                  key={pillar.num}
                  type="button"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: (idx % 2) * 0.1 + Math.floor(idx / 2) * 0.06, ease: EASE_OUT }}
                  onClick={onOpenSecurityModal}
                  className="text-left p-6 rounded-3xl brand-card-glow border border-gray-200/80 hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.4)] transition-[border-color,box-shadow,translate] duration-300 flex flex-col gap-2 cursor-pointer"
                >
                  <span className="font-label text-xs font-semibold text-[#1C2BFF] tabular-nums">
                    {pillar.num}
                  </span>
                  <span className="font-display text-lg font-bold text-[#0B0F19]">
                    {pillar.title}
                  </span>
                  <span className="text-base text-[#1F2937] leading-relaxed">{pillar.detail}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="pt-10 border-t border-gray-100 flex flex-col gap-6 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1">
                <span className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">
                  Awards and recognition
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0F19]">
                  The promises we put in writing
                </h3>
              </div>
              <button
                type="button"
                onClick={onOpenSecurityModal}
                className="self-start sm:self-auto text-sm font-semibold text-[#0B0F19] hover:text-[#1C2BFF] cursor-pointer whitespace-nowrap"
              >
                All commitments →
              </button>
            </div>

            <div className="marquee-mask overflow-hidden py-2">
              <div className="marquee-track-slow">
                {[...PRESS_COVERAGE, ...PRESS_COVERAGE].map((item, idx) => (
                  <div
                    key={`${item.outlet}-${idx}`}
                    aria-hidden={idx >= PRESS_COVERAGE.length ? 'true' : undefined}
                    className="mr-4 p-5 rounded-3xl bg-[#F2F5FC] border border-gray-200/70 min-w-64 shrink-0"
                  >
                    <p className="font-display text-base font-bold text-[#0B0F19]">{item.outlet}</p>
                    <p className="text-base text-[#1F2937] mt-1">{item.headline}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature gradient conversion banner — expands to full-bleed as it scrolls in */}
      <ScrollPanel tone="gradient" className="mb-10 sm:mb-14">
        <div className={`${PANEL_CONTAINER} py-20 sm:py-28 grid lg:grid-cols-12 gap-8 items-center`}>
          <div className="lg:col-span-7 space-y-5">
            <span className="font-label text-xs uppercase tracking-[0.14em] font-semibold text-white/80">
              Start your build
            </span>
            <ScrollRevealText
              text={'Where your next\nAI product ships'}
              dimOpacity={0.25}
              className="font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-[1.02]"
            />
            <p className="text-base sm:text-lg text-white/85 max-w-xl">
              Speak directly with a senior engineering architect—not a salesperson—and leave with
              a fixed scope, timeline, and budget.
            </p>
            <div className="pt-2">
              <a
                href="#contact-form"
                className="bg-white hover:bg-[#E8EDFF] text-[#0B0F19] font-semibold px-8 py-4 rounded-full text-base inline-flex items-center gap-2 transition-colors shadow-[0_12px_30px_-10px_rgba(4,7,13,0.45)]"
              >
                <span>Start Project Discussion</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="lg:col-span-5 hidden sm:block"
          >
            <div className="float-y rounded-3xl overflow-hidden bg-white/85 backdrop-blur-sm p-2 shadow-2xl">
              <ResilientImage
                src={PHOTOS.cta}
                alt="RhinonLabs 3D AI velocity engineering visual"
                className="w-full h-64 lg:h-72 object-cover rounded-2xl"
                fallbackTitle="RhinonLabs Engineering"
              />
            </div>
          </motion.div>
        </div>
      </ScrollPanel>

      {/* Contact / Project Discussion Form */}
      <section id="contact" className="bg-[#F2F5FC] py-14 sm:py-20 border-t border-gray-200/70">
        <div
          id="contact-form"
          className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 flex flex-col gap-6">
            <ScrollRevealText
              text="Tell us what you are building"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
            />
            <p className="text-base sm:text-lg text-[#1F2937] leading-relaxed">
              One 30-minute call, then a technical plan with a fixed scope, an exact price, and a
              target date. If an off-the-shelf tool would serve you better than a custom build, we
              will tell you on that call.
            </p>
            <ul className="flex flex-col gap-3 text-base text-[#0B0F19]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1C2BFF] shrink-0" aria-hidden="true" />
                <span>NDA signed before we look at anything</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1C2BFF] shrink-0" aria-hidden="true" />
                <span>A senior engineer on the call, not a salesperson</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1C2BFF] shrink-0" aria-hidden="true" />
                <span>A written scope, price, and date after the call</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1C2BFF] shrink-0" aria-hidden="true" />
                <span>No obligation, and nothing to pay to find out</span>
              </li>
            </ul>
            <div className="flex flex-col items-center w-full sm:w-fit gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenScheduler?.()}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[320px] px-5 py-3 sm:px-10 sm:py-4 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-900/15 transition-all cursor-pointer"
              >
                Schedule 30-Min Call
              </button>
              <a
                href="mailto:info@rhinonlabs.com"
                className="sm:hidden text-sm font-medium text-[#1F2937] hover:text-[#1C2BFF] underline underline-offset-4 transition-colors"
              >
                info@rhinonlabs.com
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@rhinonlabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline text-sm font-medium text-[#1F2937] hover:text-[#1C2BFF] underline underline-offset-4 transition-colors"
              >
                info@rhinonlabs.com
              </a>
            </div>
          </div>
          <div className="hidden lg:flex lg:col-span-7 items-center justify-center">
            <svg
              viewBox="0 0 360 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="w-full max-w-md"
            >
              {/* Outer dashed orbit */}
              <rect x="24" y="24" width="312" height="192" rx="28" stroke="#C7D4FF" strokeWidth="1.5" strokeDasharray="6 6" />
              {/* Left chat / scope card */}
              <rect x="44" y="52" width="136" height="92" rx="16" stroke="#1C2BFF" strokeWidth="2" />
              <circle cx="66" cy="76" r="8" fill="#1C2BFF" fillOpacity="0.15" stroke="#1C2BFF" strokeWidth="1.8" />
              <path d="M84 72H154M84 82H132" stroke="#0B0F19" strokeWidth="2" strokeLinecap="round" />
              <path d="M60 106H160M60 120H136" stroke="#5B7BFF" strokeWidth="2" strokeLinecap="round" />
              {/* Right timeline / deliverable card */}
              <rect x="196" y="88" width="120" height="100" rx="16" stroke="#0B0F19" strokeWidth="2" />
              <circle cx="218" cy="114" r="6" fill="#2DD4BF" />
              <path d="M232 114H294" stroke="#0B0F19" strokeWidth="2" strokeLinecap="round" />
              <circle cx="218" cy="138" r="6" fill="#1C2BFF" />
              <path d="M232 138H286" stroke="#5B7BFF" strokeWidth="2" strokeLinecap="round" />
              <circle cx="218" cy="162" r="6" fill="#8FA6FF" />
              <path d="M232 162H276" stroke="#0B0F19" strokeWidth="2" strokeLinecap="round" />
              {/* Connecting squiggle */}
              <path d="M180 96C192 96 184 128 196 128" stroke="#2DD4BF" strokeWidth="2.5" strokeLinecap="round" />
              {/* Sparkle accents */}
              <path d="M294 48L298 58L308 62L298 66L294 76L290 66L280 62L290 58L294 48Z" fill="#1C2BFF" />
              <circle cx="68" cy="176" r="5" fill="#2DD4BF" />
              <circle cx="92" cy="186" r="3" fill="#5B7BFF" />
            </svg>
          </div>
        </div>
      </section>

      {/* FAQs Accordion Section at Bottom */}
      <section id="faqs" className="bg-transparent py-14 sm:py-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="text-center space-y-3">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">
              FAQs
            </span>
            <ScrollRevealText
              text="Questions engineering leaders ask"
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
            />
            <p className="text-base sm:text-lg text-[#1F2937] max-w-2xl mx-auto">
              Clear answers on IP ownership, fixed-price Velocity Pods, private VPC security, and
              human-in-the-loop governance.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <motion.div
                  key={item.q}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: Math.min(idx, 4) * 0.05, ease: EASE_OUT }}
                  className={`rounded-3xl border transition-colors ${
                    isOpen
                      ? 'bg-[#F2F5FC] border-[#0B0F19]/20'
                      : 'bg-white border-gray-200/80 hover:border-gray-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#0B0F19]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#0B0F19] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1C2BFF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-sm sm:text-base text-[#1F2937] leading-relaxed">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
