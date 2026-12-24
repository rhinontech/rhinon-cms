'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

const STATS_WITH_LOGOS = [
  {
    brand: 'FurrCircle',
    logo: '/images/photos/furrcircle-light.webp',
    value: '3',
    label: 'Platforms shipped',
  },
  {
    brand: 'Apexis Pro',
    logo: '/images/photos/apexispro.webp',
    value: '3 months',
    label: 'Web and mobile build',
  },
  {
    brand: 'SR Fitout',
    logo: '/images/photos/srfitout-black.webp',
    value: '4 weeks',
    label: 'From kick-off to launch',
  },
];

function StatCard({ stat }: { stat: (typeof STATS_WITH_LOGOS)[number] }) {
  return (
    <>
      <dt className="mb-3 pl-[15px] font-display text-xs font-bold uppercase tracking-[0.16em] text-[#254BFF] sm:pl-0 lg:mb-5 lg:text-sm">
        {stat.brand}
      </dt>
      <div className="flex items-center gap-8 sm:gap-3 lg:gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={stat.logo}
          alt={stat.brand}
          className="h-28 w-auto max-w-[260px] shrink-0 object-contain sm:h-24 sm:max-w-[160px] lg:h-32 lg:max-w-[260px]"
        />
        <div className="min-w-0">
          <dd className="font-display text-xl font-extrabold leading-tight tracking-[-0.02em] text-[#0B0F19] lg:text-3xl">
            {stat.value}
          </dd>
          <dd className="mt-1 text-sm text-[#4A5670] sm:text-xs lg:text-sm">{stat.label}</dd>
        </div>
      </div>
    </>
  );
}

/**
 * Stats strip with a swipeable carousel on mobile and a three-column layout on desktop.
 */
export function ServiceStats() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const showStat = (index: number) => {
    setActiveIndex((index + STATS_WITH_LOGOS.length) % STATS_WITH_LOGOS.length);
  };

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      if (window.matchMedia('(max-width: 639px)').matches) {
        setActiveIndex((index) => (index + 1) % STATS_WITH_LOGOS.length);
      }
    }, 3500);

    return () => window.clearInterval(interval);
  }, [shouldReduceMotion]);

  return (
    <section aria-label="Rhinon Labs in numbers" className="border-b border-[#E3E8F2] bg-white">
      <div className="mx-auto max-w-8xl box-content px-5 py-8 sm:px-4 sm:py-12 lg:px-8">
        <dl className="sm:grid sm:grid-cols-3 sm:divide-x sm:divide-[#E3E8F2]">
          <div className="sm:hidden">
            <div className="relative min-h-32 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={STATS_WITH_LOGOS[activeIndex].brand}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.15}
                  dragMomentum={false}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 50) showStat(activeIndex - 1);
                    if (info.offset.x < -50) showStat(activeIndex + 1);
                  }}
                  className="w-full"
                >
                  <StatCard stat={STATS_WITH_LOGOS[activeIndex]} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {STATS_WITH_LOGOS.map((stat) => (
            <div
              key={stat.brand}
              className="hidden min-h-40 flex-col justify-center sm:flex sm:px-4 sm:first:pl-0 sm:last:pr-0 lg:min-h-48 lg:px-8"
            >
              <StatCard stat={stat} />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
