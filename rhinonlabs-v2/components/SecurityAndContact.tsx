'use client';

import { AlertCircle, ArrowUpRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import {
  COUNTRY_PHONE_CODES,
  FAQS,
  GENERATED_IMAGES,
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
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

const NEED_OPTIONS = [
  'New product or MVP',
  'AI or AI agents',
  'Mobile app',
  'Web app or platform',
  'Extend my team with developers',
  'Fix or modernise an existing system',
  'Something else',
];

export function SecurityAndContact({
  presetTopic,
  presetRequest,
  onOpenSecurityModal,
  nameInputRef,
}: SecurityAndContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('India');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [need, setNeed] = useState(NEED_OPTIONS[0]);
  const [requestText, setRequestText] = useState('');
  const [ndaFirst, setNdaFirst] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<{
    fullName: string;
    email: string;
    need: string;
    ndaFirst: boolean;
  } | null>(null);

  useEffect(() => {
    if (presetTopic && NEED_OPTIONS.includes(presetTopic)) {
      setNeed(presetTopic);
    }
  }, [presetTopic]);

  useEffect(() => {
    if (presetRequest) {
      setRequestText(presetRequest);
    }
  }, [presetRequest]);

  const phoneMeta = COUNTRY_PHONE_CODES[country] ?? COUNTRY_PHONE_CODES.India;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name so our architect knows who to address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please provide a valid work email address.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setErrorMsg('Please enter a valid contact phone number (at least 7 digits).');
      return;
    }

    if (requestText.trim().length < 8) {
      setErrorMsg('Please briefly describe what you are building (at least a few words).');
      return;
    }

    setSubmittedBrief({
      fullName: fullName.trim(),
      email: email.trim(),
      need,
      ndaFirst,
    });
  };

  const handleReset = () => {
    setSubmittedBrief(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setRequestText('');
    setNdaFirst(false);
    setErrorMsg(null);
  };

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
                  src={GENERATED_IMAGES.coralShield}
                  alt="Cryptographic security shield 3D artwork"
                  className="w-full h-60 object-cover"
                  fallbackTitle="Security & Compliance"
                />
              </div>
              <ScrollRevealText
                text="Security and compliance, built in from day one"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
              />
              <p className="text-base sm:text-lg text-[#4A5670] leading-relaxed">
                Every layer of our delivery pipeline is engineered around the compliance posture your
                product must satisfy, so you ship rapidly without security debt.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs font-label text-[#0B0F19]">
                <span>ISO 27001</span>
                <span aria-hidden="true" className="text-[#4A5670]">
                  ·
                </span>
                <span>HIPAA BAA</span>
                <span aria-hidden="true" className="text-[#4A5670]">
                  ·
                </span>
                <span>PCI DSS</span>
                <span aria-hidden="true" className="text-[#4A5670]">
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
                  <span className="text-sm text-[#4A5670] leading-relaxed">{pillar.detail}</span>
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
                  Recognized by the press and industry
                </h3>
              </div>
              <button
                type="button"
                onClick={onOpenSecurityModal}
                className="self-start sm:self-auto text-sm font-semibold text-[#0B0F19] hover:text-[#1C2BFF] cursor-pointer whitespace-nowrap"
              >
                All press coverage →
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
                    <p className="text-sm text-[#4A5670] mt-1">{item.headline}</p>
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
                src={GENERATED_IMAGES.mvpPods}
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
            <p className="text-base sm:text-lg text-[#4A5670] leading-relaxed">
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
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact-form"
                className="px-6 py-3 rounded-full bg-white border border-gray-200 text-sm font-semibold text-[#0B0F19] hover:bg-gray-50 transition-colors"
              >
                Schedule 30-Min Call
              </a>
              <a
                href="mailto:hello@rhinonlabs.com"
                className="text-sm font-semibold text-[#0B0F19] hover:text-[#1C2BFF] underline underline-offset-4"
              >
                hello@rhinonlabs.com
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-white border border-gray-200/80 shadow-sm"
          >
            {submittedBrief ? (
              <div className="py-6 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-[#1C2BFF]">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold text-[#0B0F19]">
                    Brief Received — Architect Assigned
                  </h3>
                </div>
                <p className="text-base text-[#4A5670]">
                  Thank you, <strong className="text-[#0B0F19]">{submittedBrief.fullName}</strong>.
                  A senior engineering architect will reply to{' '}
                  <strong className="text-[#0B0F19]">{submittedBrief.email}</strong> within 12 hours
                  regarding <strong className="text-[#0B0F19]">{submittedBrief.need}</strong>
                  {submittedBrief.ndaFirst ? ', with a mutual NDA attached first.' : '.'}
                </p>
                <div className="p-4 rounded-2xl bg-[#F2F5FC] border border-gray-200/70 text-sm text-[#4A5670] flex flex-col gap-1">
                  <span>Direct architecture desk: hello@rhinonlabs.com</span>
                  <span>Delivery Hubs: San Francisco · London · Bengaluru · Dubai</span>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="self-start px-6 py-3 rounded-full border border-gray-200 text-[#0B0F19] text-sm font-semibold hover:bg-[#F2F5FC] transition-colors cursor-pointer"
                >
                  Submit another brief
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold text-[#0B0F19]">
                  Start Your Project Discussion
                </h3>
                <p className="text-sm text-[#6B7891] mb-6">
                  Response guaranteed within 12 hours.
                </p>

                {errorMsg && (
                  <div
                    role="alert"
                    className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#0B0F19]">Full name</span>
                    <input
                      ref={nameInputRef}
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="David Chen"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0B0F19] text-sm focus:border-[#0B0F19] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#0B0F19]">Work email</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0B0F19] text-sm focus:border-[#0B0F19] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#0B0F19]">Country</span>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0B0F19] text-sm focus:border-[#0B0F19] focus:outline-none"
                    >
                      {Object.keys(COUNTRY_PHONE_CODES).map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#0B0F19]">
                      Phone ({phoneMeta.code})
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={phoneMeta.placeholder}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0B0F19] text-sm focus:border-[#0B0F19] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#0B0F19]">Company name</span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0B0F19] text-sm focus:border-[#0B0F19] focus:outline-none"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#0B0F19]">What do you need?</span>
                    <select
                      value={need}
                      onChange={(e) => setNeed(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0B0F19] text-sm focus:border-[#0B0F19] focus:outline-none"
                    >
                      {NEED_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="md:col-span-2 flex flex-col gap-1.5">
                    <span className="text-sm font-semibold text-[#0B0F19]">Your request</span>
                    <textarea
                      rows={3}
                      required
                      value={requestText}
                      onChange={(e) => setRequestText(e.target.value)}
                      placeholder="Briefly describe your request, idea, or challenge."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[#0B0F19] text-sm focus:border-[#0B0F19] focus:outline-none"
                    />
                  </label>

                  <label className="md:col-span-2 flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ndaFirst}
                      onChange={(e) => setNdaFirst(e.target.checked)}
                      className="rounded border-gray-300 text-[#0B0F19] focus:ring-[#0B0F19]"
                    />
                    <span className="text-sm text-[#4A5670]">Send me an NDA first</span>
                  </label>

                  <div className="md:col-span-2 pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#0B0F19] hover:bg-[#1A2238] text-white font-semibold text-base transition-colors cursor-pointer"
                    >
                      Send my brief
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* FAQs Accordion Section at Bottom */}
      <section id="faqs" className="bg-white py-14 sm:py-20 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="text-center space-y-3">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF]">
              FAQs
            </span>
            <ScrollRevealText
              text="Questions engineering leaders ask"
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
            />
            <p className="text-base sm:text-lg text-[#4A5670] max-w-2xl mx-auto">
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
                        <p className="px-6 pb-6 text-sm sm:text-base text-[#4A5670] leading-relaxed">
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
