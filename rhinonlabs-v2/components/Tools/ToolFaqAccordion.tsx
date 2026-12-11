"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

export interface FAQItem {
  q: string;
  a: string;
}

export function ToolFaqAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-4">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="border relative overflow-hidden border-gray-200/90 bg-white/90 backdrop-blur-md shadow-[inset_0_2px_1px_rgba(207,231,255,0.2)] p-4 sm:p-5 rounded-[12px] transition-colors"
          >
            {/* Background Glow matching site theme */}
            <div
              className="absolute top-0 -left-100 pointer-events-none z-1"
              style={{
                width: "437px",
                height: "306px",
                background: "radial-gradient(circle, rgba(184, 199, 217, 0.5) 0%, rgba(184, 199, 217, 0) 100%)",
                opacity: 0.08,
                transform: "translate(50%, -50%)",
              }}
            />

            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between text-left group cursor-pointer"
              aria-expanded={isOpen}
            >
              <span className="text-base sm:text-lg font-[450] tracking-tight transition-colors pr-6 text-[#0B0F19] group-hover:text-[#1C2BFF]">
                {faq.q}
              </span>
              <div
                className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 ml-2 transition-colors ${
                  isOpen
                    ? "border-[#1C2BFF] bg-[#1C2BFF] text-white"
                    : "border-gray-200 text-[#6B7891] group-hover:bg-[#F2F5FC] group-hover:text-[#0B0F19]"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </div>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm sm:text-[15px] leading-relaxed pr-6 border-t border-gray-200/80 pt-3 text-[#4A5670]">
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
