'use client';

import { ArrowUpRight, ChevronDown, HelpCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { trackClickWhatsApp } from '@/lib/analytics-events';
import { faqs } from './faqs';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function FAQ({
  items = faqs,
  eyebrow = "FAQ's",
  title = 'Frequently asked questions.',
}: {
  items?: { question: string; answer: string }[];
  eyebrow?: string;
  title?: string;
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? items : items.slice(0, 5);

  return (
    <section id="faqs" className="bg-[#F2F5FC]/70 py-20 sm:py-28 border-y border-gray-200/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-12 sm:mb-16">
          <EyebrowPill>{eyebrow}</EyebrowPill>
          <ScrollRevealText
            text={title}
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Sleek High-Contrast Dark Still Have Questions Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="p-8 rounded-3xl bg-[#0B0F19] border border-white/10 text-white space-y-4 shadow-[0_28px_60px_-34px_rgba(11,15,25,0.55)]">
              <div className="w-12 h-12 rounded-2xl bg-[#1C2BFF]/20 border border-[#1C2BFF]/40 text-[#8EA2FF] flex items-center justify-center">
                <HelpCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-white">
                Still Have Questions?
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Still have questions? Feel free to get in touch with us today!
              </p>
              <div className="pt-2">
                <Link
                  href="https://wa.me/918249291789"
                  onClick={() => trackClickWhatsApp('faq_section')}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors"
                >
                  <span>Ask a Question</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Accordion */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {visibleFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-3xl border transition-colors ${
                    isOpen
                      ? 'bg-white/95 backdrop-blur-sm border-[#1C2BFF]/35 shadow-[0_18px_40px_-28px_rgba(28,43,255,0.28)]'
                      : 'bg-white/95 backdrop-blur-sm border-gray-200/80 hover:border-gray-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-[#0B0F19]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1C2BFF]' : 'text-[#4A5670]'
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
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-[#4A5670] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {items.length > 5 && (
              <div className="pt-3 flex justify-start">
                <button
                  type="button"
                  onClick={() => {
                    if (showAll) {
                      setShowAll(false);
                      const faqsHeader = document.getElementById('faqs');
                      if (faqsHeader) {
                        faqsHeader.scrollIntoView({ behavior: 'smooth' });
                      }
                    } else {
                      setShowAll(true);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-gray-200/80 bg-white/95 backdrop-blur-sm hover:border-[#1C2BFF] text-sm font-semibold text-[#0B0F19] hover:text-[#1C2BFF] transition-colors cursor-pointer"
                >
                  <span>{showAll ? 'Show less' : 'See more questions'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
