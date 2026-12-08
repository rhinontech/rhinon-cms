"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export interface MetricCardProps {
  logo: string;
  logoAlt: string;
  logoClassName?: string;
  value: string;
  label: string;
  index?: number;
}

const BEAM_CSS = `
@property --mc-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
@keyframes mc-orbit {
  to { --mc-angle: 360deg; }
}
.mc-beam {
  background: conic-gradient(
    from var(--mc-angle, 0deg),
    rgba(255, 255, 255, 0.06) 0deg,
    rgba(91, 123, 255, 0.65) 45deg,
    rgba(45, 212, 191, 0.55) 90deg,
    rgba(255, 255, 255, 0.06) 140deg,
    rgba(255, 255, 255, 0.06) 360deg
  );
  animation: mc-orbit 5s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .mc-beam { animation: none; }
}
`;

export function MetricCard({
  logo,
  logoAlt,
  logoClassName = "h-7",
  value,
  label,
  index = 0,
}: MetricCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="mc-beam relative rounded-2xl p-[1px]"
      style={{ animationDelay: `${index * -1.4}s` }}
    >
      <div className="relative flex items-center justify-between gap-4 overflow-hidden rounded-[15px] bg-[#070a14] px-5 py-4 backdrop-blur-md">
        <div className="relative z-10 min-w-0">
          <p className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B0F19] leading-none">
            {value}
          </p>
          <p className="mt-1.5 text-xs text-[#0B0F19]/75 leading-snug">{label}</p>
        </div>

        <div className="relative z-10 shrink-0">
          <Image
            src={logo}
            alt={logoAlt}
            width={120}
            height={40}
            className={`w-auto max-w-[100px] object-contain ${logoClassName}`}
          />
        </div>
      </div>
    </motion.article>
  );
}

export default function MetricCards() {
  return (
    <section className="relative z-10 px-6 py-4">
      <style dangerouslySetInnerHTML={{ __html: BEAM_CSS }} />
      <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          index={0}
          logo="/assets/home/sr-fitout-white.png"
          logoAlt="SR Fitout"
          value="240+"
          label="Projects Delivered"
        />
        <MetricCard
          index={1}
          logo="/assets/home/apexispro.png"
          logoAlt="APEXISpro"
          logoClassName="h-8"
          value="4.9★"
          label="100+ Downloads"
        />
        <MetricCard
          index={2}
          logo="/assets/home/furrcircle-light.png"
          logoAlt="FurrCircle"
          value="10+"
          label="Downloads on Google Play"
        />
      </div>
    </section>
  );
}
