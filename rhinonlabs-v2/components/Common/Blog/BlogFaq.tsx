'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { BlogFaq as BlogFaqItem } from '@/lib/api';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function BlogFaq({ faqs }: { faqs: BlogFaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs.length) return null;

  return (
    <section className="mt-16 scroll-mt-32" id="faq">
      <p className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF] mb-2">
        Common Questions
      </p>
      <ScrollRevealText
        text="Frequently asked questions."
        className="mb-8 font-display text-2xl md:text-3xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
      />

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`rounded-3xl border transition-colors ${
                isOpen
                  ? 'border-[#1C2BFF]/35 bg-[#F2F5FC]'
                  : 'border-gray-200/80 bg-white hover:border-gray-300'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
              >
                <span className="font-display text-base md:text-lg font-bold tracking-[-0.015em] text-[#0B0F19]">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#1C2BFF]' : 'text-[#4A5670]'
                  }`}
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
                    <p className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-[#4A5670] whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
