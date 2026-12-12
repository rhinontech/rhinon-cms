'use client';

import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * Light-mode landing-aligned card with a subtle brand-blue cursor glow.
 */
export function SpotlightCard({
  children,
  className,
  radius = 320,
  color = 'rgba(28, 43, 255, 0.08)',
}: {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  color?: string;
}) {
  const x = useMotionValue(-radius);
  const y = useMotionValue(-radius);
  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, ${color}, transparent 80%)`;

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-radius);
        y.set(-radius);
      }}
      className={cn(
        'group/spotlight relative overflow-hidden rounded-3xl bg-white border border-gray-200/80 shadow-[0_12px_36px_-28px_rgba(11,15,25,0.22)] hover:border-[#1C2BFF]/50 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)] transition-all duration-300',
        className,
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
