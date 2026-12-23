'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ReactNode, useRef } from 'react';

type PanelTone = 'dark' | 'gradient';

interface ScrollPanelProps {
  id?: string;
  tone?: PanelTone;
  className?: string;
  children: ReactNode;
}

const TONE_CLASS: Record<PanelTone, string> = {
  dark: 'bg-[#0B0F19] text-white',
  gradient: 'brand-gradient text-white',
};

/**
 * Width of the panel while it rests as a card. Percentages resolve against the panel itself
 * (both inside clip-path and for PANEL_CONTAINER's width), so the two always line up.
 * Desktop rests at ~82% of the viewport — the narrow card ClickUp shows on wide screens.
 */
const PANEL_VARS =
  '[--panel-w:calc(100%_-_20px)] [--panel-radius:24px] sm:[--panel-w:calc(100%_-_40px)] sm:[--panel-radius:32px] lg:[--panel-w:92%] lg:[--panel-radius:40px] xl:[--panel-w:min(92%,1680px)]';

/** Content wrapper for a ScrollPanel: matches the resting card width so nothing is clipped. */
export const PANEL_CONTAINER = 'relative mx-auto w-[var(--panel-w)] max-w-[calc(87.5rem+2.5rem)] px-5 sm:max-w-[calc(87.5rem+4rem)] sm:px-8 lg:max-w-[calc(87.5rem+5rem)] lg:px-10';

/**
 * A section that rests as an inset rounded card and grows to full-bleed as its top edge
 * reaches the header, then shrinks back to a card as its bottom edge leaves — the same
 * clip-path choreography ClickUp uses on its dark panels. Clipping (rather than resizing)
 * keeps layout stable, so nothing below the panel shifts while it animates.
 *
 * Uses overflow-x: clip (not hidden) so position: sticky still works for pinned frames inside.
 * Dark panels set data-nav-theme="dark" so the floating header can flip to its dark skin.
 */
export function ScrollPanel({ id, tone = 'dark', className = '', children }: ScrollPanelProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Ranges and easing measured off clickup.com at 1440×900: the panel starts opening when its
  // top is ~60% down the viewport and is full-bleed just under the header; it closes while
  // its bottom edge travels from ~60% to ~25% of the viewport.
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start 0.6', 'start 0.12'] });
  const { scrollYProgress: exit } = useScroll({ target: ref, offset: ['end 0.6', 'end 0.25'] });

  // 0 = resting card, 1 = full-bleed. Opening and closing are independent ranges, so a tall
  // panel stays fully open for the whole middle stretch of its scroll.
  const open = useTransform<number, number>([enter, exit], ([a, b]) =>
    Math.min(1, Math.max(0, easeInOutCubic(a) - easeInOutCubic(b)))
  );
  const clipPath = useTransform(open, (p) => clipFor(1 - p));

  return (
    <motion.section
      ref={ref}
      id={id}
      data-nav-theme={tone === 'dark' ? 'dark' : undefined}
      style={{ clipPath: reduceMotion ? clipFor(1) : clipPath }}
      className={`relative isolate overflow-x-clip ${PANEL_VARS} ${TONE_CLASS[tone]} ${className}`}
    >
      {children}
    </motion.section>
  );
}

/** rest = 1 → resting card, rest = 0 → full-bleed. */
function clipFor(rest: number): string {
  const r = rest.toFixed(4);
  return `inset(0px calc((100% - var(--panel-w)) / 2 * ${r}) round calc(var(--panel-radius) * ${r}))`;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
