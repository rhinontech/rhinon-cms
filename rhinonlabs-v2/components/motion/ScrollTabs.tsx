'use client';

import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { ReactNode, RefObject, useCallback, useEffect, useRef, useState } from 'react';

/**
 * ClickUp's "pinned showcase": a frame sticks under the header while the page keeps
 * scrolling, and that scroll distance drives which tab is active (≈ one tab per stepPx).
 *
 * Pinning is desktop-only (lg+) and done purely with CSS (lg:sticky + an lg-only spacer),
 * so there is no hydration jump. Below lg the spacer is hidden, the pinned distance is 0,
 * and tabs fall back to tap-to-switch.
 */
export function useScrollTabs(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const { scrollY } = useScroll();

  const pinnedDistance = useCallback(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    if (!track || !frame) return 0;
    return track.offsetHeight - frame.offsetHeight;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const frame = frameRef.current;
    const total = pinnedDistance();
    if (!track || !frame || total <= 1) return; // not pinned: tabs are tap-driven
    const stickyTop = parseFloat(getComputedStyle(frame).top) || 0;
    const p = Math.min(1, Math.max(0, (stickyTop - track.getBoundingClientRect().top) / total));
    progress.set(p);
    const next = Math.min(count - 1, Math.floor(p * count));
    setIndex((prev) => (prev === next ? prev : next));
  }, [count, pinnedDistance, progress]);

  useMotionValueEvent(scrollY, 'change', measure);
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  /** Tab click: when pinned, scroll to that tab's slice so scroll and state stay in sync. */
  const select = useCallback(
    (next: number) => {
      const track = trackRef.current;
      const frame = frameRef.current;
      const total = pinnedDistance();
      if (!track || !frame || total <= 1) {
        setIndex(next);
        return;
      }
      const stickyTop = parseFloat(getComputedStyle(frame).top) || 0;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: trackTop - stickyTop + ((next + 0.15) / count) * total,
        behavior: 'smooth',
      });
    },
    [count, pinnedDistance]
  );

  return { trackRef, frameRef, index, progress, select };
}

interface ScrollTabsTrackProps {
  trackRef: RefObject<HTMLDivElement | null>;
  frameRef: RefObject<HTMLDivElement | null>;
  count: number;
  /** Scroll distance (px) spent on each tab while pinned. */
  stepPx: number;
  className?: string;
  children: ReactNode;
}

export function ScrollTabsTrack({
  trackRef,
  frameRef,
  count,
  stepPx,
  className = '',
  children,
}: ScrollTabsTrackProps) {
  return (
    // Padding lives on the outer wrapper: the track must be exactly frame + spacer, so its
    // extra height (the pinned distance) is the spacer alone — and 0 below lg.
    <div className={className}>
      <div ref={trackRef} className="relative">
        <div ref={frameRef} className="showcase-sticky-frame lg:sticky lg:top-24">
          {children}
        </div>
        <div aria-hidden="true" className="hidden lg:block" style={{ height: count * stepPx }} />
      </div>
    </div>
  );
}

export interface ScrollTabItem {
  key: string;
  label: string;
  note: string;
  icon?: ReactNode;
}

interface ScrollTabListProps {
  items: ScrollTabItem[];
  index: number;
  progress: MotionValue<number>;
  onSelect: (index: number) => void;
  ariaLabel: string;
  prompt?: string;
  layoutId: string;
}

/**
 * Vertical tab list with a progress rail (desktop) — the active tab expands to show its note
 * and a soft surface slides behind it. Below lg it collapses into a scrollable pill row.
 */
export function ScrollTabList({
  items,
  index,
  progress,
  onSelect,
  ariaLabel,
  prompt,
  layoutId,
}: ScrollTabListProps) {
  return (
    <>
      {/* Desktop: vertical list + progress rail */}
      <div className="relative hidden lg:flex gap-6">
        <span aria-hidden="true" className="relative w-px shrink-0 rounded-full bg-white/10">
          <motion.span
            style={{ scaleY: progress }}
            className="absolute inset-0 origin-top bg-gradient-to-b from-[#002C70] via-[#002C70] to-[#38BDF8]"
          />
        </span>
        <div role="tablist" aria-label={ariaLabel} aria-orientation="vertical" className="flex-1 flex flex-col gap-1">
          {prompt && (
            <p className="px-5 pb-3 font-label text-sm uppercase tracking-[0.12em] text-[#B8C7DC]">
              {prompt}
            </p>
          )}
          {items.map((item, i) => {
            const active = i === index;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelect(i)}
                className="relative text-left rounded-2xl px-5 py-4 cursor-pointer group"
              >
                {active && (
                  <motion.span
                    layoutId={layoutId}
                    transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                    className="absolute inset-0 rounded-2xl bg-white/[0.07] border border-white/10"
                  />
                )}
                <span
                  className={`relative flex items-center gap-3 text-base xl:text-lg font-semibold transition-colors duration-300 ${
                    active ? 'text-white' : 'text-[#B8C7DC] group-hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </span>
                <AnimatePresence initial={false}>
                  {active && (
                    <motion.span
                      key="note"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="relative block overflow-hidden"
                    >
                      <span className="block pt-2 text-base leading-relaxed text-[#D4DFED]">{item.note}</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile / tablet: horizontal pill row */}
      <div role="tablist" aria-label={ariaLabel} className="lg:hidden -mx-1 flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {items.map((item, i) => {
          const active = i === index;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(i)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                active ? 'bg-white text-[#0B0F19]' : 'bg-white/5 border border-white/10 text-[#C5D3E8]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </>
  );
}

/** Thin vertical line that fills as it scrolls past — links a panel's intro to its showcase. */
export function ScrollConnector({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  return (
    <div ref={ref} aria-hidden="true" className={`relative mx-auto w-px bg-[#1A2140] ${className}`}>
      <motion.span
        style={{ scaleY: scrollYProgress }}
        className="absolute inset-0 origin-top bg-gradient-to-b from-white/0 via-white to-white"
      />
    </div>
  );
}
