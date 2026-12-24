'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { Check, Linkedin } from 'lucide-react';

export interface TeamMemberProfile {
  name: string;
  badge: string;
  role: string;
  bio: string;
  image: string;
  linkedinUrl: string;
  highlights: { label: string; value?: string; checked?: boolean }[];
}

export function TeamProfileCard({ member, index }: { member: TeamMemberProfile; index: number }) {
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 20%', 'end 40%'],
  });

  // 1. Sticky hero card smoothly scales down & dims as the highlights card scrolls over it
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.75]);

  return (
    <section ref={stageRef} className="relative space-y-5 pb-8">
      {/* Sticky Hero Profile Card */}
      <motion.div
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="sticky top-24 z-10 flex flex-col-reverse items-start justify-between gap-8 overflow-hidden rounded-3xl border border-[#E3E8F2] bg-white p-6 shadow-sm will-change-transform transition-colors duration-300 hover:border-[#002C70]/40 sm:p-10 md:flex-row md:items-center"
      >
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <Link href="/" aria-label="Rhinon Labs Home" className="shrink-0 transition-opacity hover:opacity-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/photos/rhinon-labs-blue-logo.webp"
                alt="Rhinon Labs"
                className="h-6 w-auto object-contain"
              />
            </Link>
            <span className="inline-block rounded-lg bg-[#EEF3FF] px-3 py-1 font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#002C70]">
              {member.badge}
            </span>
          </div>
          <h3 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-4xl">
            {member.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#002C70]">{member.role}</p>
          <p className="mt-3 max-w-md text-base leading-relaxed text-[#1F2937]">{member.bio}</p>

          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B0F19] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#002C70] hover:shadow-lg hover:shadow-[#002C70]/25"
          >
            <Linkedin className="h-5 w-5" aria-hidden="true" />
            <span>Connect on LinkedIn</span>
          </a>
        </div>

        {/* Straight Static Image Frame */}
        <div className="w-full flex-none md:w-[280px]">
          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} on LinkedIn`}
            className="block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DDE4FF] bg-gradient-to-br from-[#002C70] to-[#5B7BFF] shadow-[0_18px_36px_rgba(28,43,255,0.18)] transition-transform hover:scale-[1.02] md:aspect-[16/11]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={member.image}
              alt={member.name}
              className="h-full w-full object-cover object-top"
            />
          </a>
        </div>
      </motion.div>

      {/* Stacking Highlights Card that slides over the sticky hero card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 rounded-3xl border border-[#E3E8F2] bg-white p-6 shadow-md transition-colors duration-300 hover:border-[#002C70]/40 sm:p-8"
      >
        <h4 className="font-display text-lg font-bold tracking-tight text-[#0B0F19]">
          Core Focus &amp; Highlights
        </h4>
        <div className="mt-4 divide-y divide-[#E3E8F2]">
          {member.highlights.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 py-3.5 text-sm sm:text-base"
            >
              <span className="font-medium text-[#0B0F19]">{item.label}</span>
              {item.checked ? (
                <span
                  aria-label="Yes"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#002C70]"
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.8]" aria-hidden="true" />
                </span>
              ) : (
                <span className="text-right font-medium text-[#4A5670]">{item.value}</span>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
