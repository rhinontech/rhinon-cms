'use client';

import { ArrowUpRight, ChevronDown, HelpCircle, MessageSquareMore } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { trackClickWhatsApp } from '@/lib/analytics-events';
import { faqs } from './faqs';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function FAQ({ items = faqs }: { items?: { question: string; answer: string }[] } = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? items : items.slice(0, 5);

  return (
    <section id="faqs" className="bg-white py-16 sm:py-24 border-t border-gray-100">
      <div className="max-w-8xl box-content mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="text-center space-y-3 mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2F5FC] border border-[#002C70]/15 text-[#002C70]">
            <MessageSquareMore className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-label text-[11px] uppercase tracking-[0.14em] font-semibold">
              FAQs
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B0F19]">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Still Have Questions Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="p-8 rounded-3xl bg-[#F2F5FC] border border-[#002C70]/15 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 text-[#002C70] flex items-center justify-center mx-auto shadow-sm">
                <HelpCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0B0F19]">
                Still Have Questions?
              </h3>
              <p className="text-sm sm:text-base text-[#4A5670] leading-relaxed">
                Still have questions? Feel free to get in touch with us today!
              </p>
              <div className="pt-2">
                <Link
                  href="https://wa.me/918249291789"
                  onClick={() => trackClickWhatsApp('faq_section')}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#002C70] hover:bg-[#001F52] text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Ask a Question</span>
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Accordion */}
          <div className="lg:col-span-8 flex flex-col gap-3">
            {visibleFaqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2), ease: EASE_OUT }}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#F2F5FC] border-[#002C70]/30'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#0B0F19]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-6 h-6 shrink-0 text-[#4A5670] transition-transform duration-200 ${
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
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-base text-[#4A5670] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

            {items.length > 5 && (
              <div className="pt-3 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-6 py-2.5 rounded-full border border-gray-200 bg-white hover:border-[#002C70] text-sm font-semibold text-[#0B0F19] hover:text-[#002C70] transition-colors cursor-pointer"
                >
                  {showAll ? 'Show Fewer Questions' : `View All ${items.length} Questions`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
