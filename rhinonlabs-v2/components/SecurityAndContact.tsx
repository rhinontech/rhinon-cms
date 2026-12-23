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
      <section id="security" className="max-w-8xl box-content mx-auto px-5 sm:px-8 py-14 sm:py-20">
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
                  className="font-body text-sm font-semibold text-[#002C70] hover:underline cursor-pointer"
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
                  className="text-left p-6 rounded-3xl brand-card-glow border border-gray-200/80 hover:border-[#002C70]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.4)] transition-[border-color,box-shadow,translate] duration-300 flex flex-col gap-2 cursor-pointer"
                >
                  <span className="font-label text-xs font-semibold text-[#002C70] tabular-nums">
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
                <span className="font-label text-xs uppercase tracking-[0.14em] text-[#002C70]">
                  Awards and recognition
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B0F19]">
                  The promises we put in writing
                </h3>
              </div>
              <button
                type="button"
                onClick={onOpenSecurityModal}
                className="self-start sm:self-auto text-sm font-semibold text-[#0B0F19] hover:text-[#002C70] cursor-pointer whitespace-nowrap"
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
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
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
                alt="Rhinon Labs 3D AI velocity engineering visual"
                className="w-full h-64 lg:h-72 object-cover rounded-2xl"
                fallbackTitle="Rhinon Labs Engineering"
              />
            </div>
          </motion.div>
        </div>
      </ScrollPanel>

      {/* Contact / Project Discussion Form */}
      <section id="contact" className="bg-[#F2F5FC] py-14 sm:py-20 border-t border-gray-200/70">
        <div
          id="contact-form"
          className="max-w-8xl box-content mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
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
                <CheckCircle2 className="w-6 h-6 text-[#002C70] shrink-0" aria-hidden="true" />
                <span>NDA signed before we look at anything</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-[#002C70] shrink-0" aria-hidden="true" />
                <span>A senior engineer on the call, not a salesperson</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-[#002C70] shrink-0" aria-hidden="true" />
                <span>A written scope, price, and date after the call</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-[#002C70] shrink-0" aria-hidden="true" />
                <span>No obligation, and nothing to pay to find out</span>
              </li>
            </ul>
            <div className="flex flex-col items-center w-full sm:w-fit gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenScheduler?.()}
                className="inline-flex items-center justify-center w-full sm:w-auto sm:min-w-[320px] px-5 py-3 sm:px-10 sm:py-4 rounded-full bg-[#002C70] hover:bg-[#001F52] text-sm sm:text-base font-semibold text-white shadow-lg shadow-blue-900/15 transition-all cursor-pointer"
              >
                Let’s map out your next move
              </button>
              <a
                href="mailto:info@rhinonlabs.com"
                className="sm:hidden text-sm font-medium text-[#1F2937] hover:text-[#002C70] underline underline-offset-4 transition-colors"
              >
                info@rhinonlabs.com
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@rhinonlabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline text-sm font-medium text-[#1F2937] hover:text-[#002C70] underline underline-offset-4 transition-colors"
              >
                info@rhinonlabs.com
              </a>
            </div>
          </div>
          <div className="hidden lg:flex lg:col-span-7 items-center justify-center">
            <svg
              viewBox="0 0 560 460"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="w-full max-w-xl"
            >
              <defs>
                <linearGradient id="contact-doodle-panel" x1="84" y1="62" x2="382" y2="373" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F5F7FF" />
                  <stop offset="1" stopColor="#DCE5FF" />
                </linearGradient>
                <pattern id="contact-doodle-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.5" fill="#6579D8" fillOpacity=".2" />
                </pattern>
              </defs>
              <rect x="55" y="64" width="360" height="290" rx="23" transform="rotate(-3 55 64)" fill="url(#contact-doodle-panel)" stroke="#AAB8E8" strokeWidth="3" />
              <rect x="70" y="78" width="326" height="258" rx="16" transform="rotate(-3 70 78)" fill="url(#contact-doodle-dots)" />
              <rect x="92" y="113" width="100" height="99" rx="13" fill="#FFFFFF" fillOpacity=".55" stroke="#526BFF" strokeWidth="2.5" strokeDasharray="7 6" />
              <circle cx="116" cy="139" r="10" stroke="#526BFF" strokeWidth="3" />
              <path d="M135 134H174M135 146H167" stroke="#526BFF" strokeWidth="3" strokeLinecap="round" />
              <rect x="105" y="162" width="75" height="35" rx="8" stroke="#526BFF" strokeWidth="2.5" />
              <path d="M108 166L177 193M177 166L108 193" stroke="#8998D0" strokeWidth="1.5" />
              <rect x="214" y="108" width="152" height="102" rx="13" fill="#FFFFFF" fillOpacity=".45" stroke="#526BFF" strokeWidth="2.5" strokeDasharray="7 6" />
              <path d="M230 185H348M239 182V165M262 182V150M285 182V169M308 182V140M331 182V157" stroke="#8FA6FF" strokeWidth="5" strokeLinecap="round" />
              <path d="M230 151C254 129 267 153 287 131C307 109 322 136 348 119" stroke="#FF7668" strokeWidth="3.5" strokeLinecap="round" />
              <rect x="96" y="231" width="116" height="91" rx="14" fill="#FFFFFF" fillOpacity=".45" stroke="#526BFF" strokeWidth="2.5" strokeDasharray="7 6" />
              <rect x="111" y="247" width="59" height="19" rx="9.5" stroke="#526BFF" strokeWidth="2.5" />
              <rect x="137" y="278" width="59" height="19" rx="9.5" fill="#DCE5FF" stroke="#5974FF" strokeWidth="2.5" />
              <path d="M299 224C292 254 316 258 329 270C342 283 317 304 306 291C293 276 319 259 332 276L351 302" stroke="#FFB800" strokeWidth="3" strokeLinecap="round" />
              <path d="M342 293L351 302L356 289" stroke="#FFB800" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <g transform="rotate(8 405 275)">
                <rect x="365" y="215" width="112" height="195" rx="27" fill="#5974FF" />
                <rect x="357" y="207" width="112" height="195" rx="27" fill="#0A0C13" stroke="#E5E7EB" strokeWidth="3" />
                <rect x="369" y="220" width="88" height="169" rx="21" fill="#171923" />
                <rect x="399" y="229" width="29" height="5" rx="2.5" fill="#747781" />
                <rect x="380" y="244" width="50" height="18" rx="9" stroke="#10B9A9" strokeWidth="2" />
                <circle cx="390" cy="253" r="3.5" fill="#10B9A9" />
                <path d="M400 253H419" stroke="#10B9A9" strokeWidth="2" strokeLinecap="round" />
                <circle cx="405" cy="291" r="6" fill="#FF7668" />
                <circle cx="423" cy="291" r="6" fill="#FF7668" />
                <circle cx="389" cy="304" r="6" fill="#FF7668" />
                <circle cx="439" cy="304" r="6" fill="#FF7668" />
                <ellipse cx="414" cy="322" rx="17" ry="12" fill="#FF7668" />
                <path d="M386 350H439M394 362H431" stroke="#777B85" strokeWidth="4" strokeLinecap="round" />
                <rect x="384" y="374" width="60" height="17" rx="8.5" fill="#5974FF" />
              </g>
              <g transform="rotate(-32 111 354)">
                <rect x="76" y="343" width="135" height="20" rx="5" fill="#F6B900" stroke="#F9FAFB" strokeWidth="2" />
                <path d="M87 353H193" stroke="#C78600" strokeWidth="2" />
                <path d="M211 343L232 353L211 363V343Z" fill="#F5D7A0" stroke="#F9FAFB" strokeWidth="2" />
                <path d="M232 353L221 353" stroke="#0B0F19" strokeWidth="2" />
                <rect x="64" y="343" width="13" height="20" rx="4" fill="#FF7668" stroke="#F9FAFB" strokeWidth="2" />
              </g>
              <g transform="rotate(8 401 76)">
                <rect x="363" y="48" width="78" height="70" rx="7" fill="#F1B800" />
                <path d="M378 68H425M378 80H420M378 92H412" stroke="#8A6300" strokeWidth="3" strokeLinecap="round" />
              </g>
              <path d="M54 156L58 165L67 169L58 173L54 182L50 173L41 169L50 165L54 156Z" fill="#FF7668" />
              <path d="M482 170L487 182L499 187L487 192L482 204L477 192L465 187L477 182L482 170Z" stroke="#10B9A9" strokeWidth="2.5" />
              <circle cx="48" cy="279" r="4" fill="#F6B900" />
              <circle cx="464" cy="239" r="4" fill="#5974FF" />
              <circle cx="348" cy="421" r="3.5" fill="#10B9A9" />
            </svg>
          </div>
        </div>
      </section>

      {/* FAQs Accordion Section at Bottom */}
      <section id="faqs" className="bg-transparent py-14 sm:py-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="text-center space-y-3">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-[#002C70]">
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
                      className={`w-6 h-6 shrink-0 text-[#0B0F19] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#002C70]' : ''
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
