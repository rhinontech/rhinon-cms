'use client';

import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import SchedulerModal from '@/components/CTA/SchedulerModal';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

interface ElevateCTAProps {
  eyebrow?: string;
  title?: string;
  accent?: string;
  description?: string;
  primaryLabel?: string;
}

export function ElevateCTA({
  eyebrow = 'Work With Us',
  title = 'Need something else?',
  accent = 'Let’s Talk.',
  description = 'Ready to take the next step? Join us now and start transforming your vision into reality with expert support.',
  primaryLabel = 'Get a Custom System Built for Your Business',
}: ElevateCTAProps = {}) {
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#0B0F19] border border-white/10 p-8 sm:p-14 lg:p-16 text-center text-white shadow-[0_32px_90px_-42px_rgba(11,15,25,0.65)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[720px] rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(28,43,255,0.65) 0%, rgba(91,123,255,0.2) 50%, transparent 75%)',
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center space-y-6">
            <EyebrowPill tone="dark">{eyebrow}</EyebrowPill>

            <div className="space-y-1">
              <ScrollRevealText
                as="h2"
                text={title}
                dimOpacity={0.28}
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.06] text-white"
              />
              {accent && (
                <span className="serif-accent block text-3xl sm:text-5xl lg:text-6xl leading-[1.08]">
                  {accent}
                </span>
              )}
            </div>

            <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setIsSchedulerOpen(true)}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm sm:text-base font-semibold transition-all cursor-pointer shadow-[0_14px_34px_-12px_rgba(28,43,255,0.75)]"
              >
                <span>{primaryLabel}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <SchedulerModal
        isOpen={isSchedulerOpen}
        onClose={() => setIsSchedulerOpen(false)}
      />
    </section>
  );
}
