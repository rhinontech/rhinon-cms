'use client';

import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export interface FAQItem {
  q: string;
  a: string;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function ToolFaqAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-3xl border transition-colors ${
              isOpen
                ? 'bg-[#F2F5FC] border-[#1C2BFF]/30'
                : 'bg-white border-gray-200/80 hover:border-gray-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-[#0B0F19]">
                {faq.q}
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
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
