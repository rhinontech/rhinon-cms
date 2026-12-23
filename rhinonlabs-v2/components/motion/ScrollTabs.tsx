'use client';

import {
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
  // Set while a tab click glides the page to that tab's slice: the clicked tab stays active
  // for the whole glide instead of the panel flashing through every tab in between.
  const heldRef = useRef<number | null>(null);
  const releaseTimer = useRef<number | undefined>(undefined);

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
    if (heldRef.current !== null) return;
    const next = Math.min(count - 1, Math.floor(p * count));
    setIndex((prev) => (prev === next ? prev : next));
  }, [count, pinnedDistance, progress]);

  /** Hands the active tab back to the scroll position: the glide ended, or the reader took over. */
  const release = useCallback(() => {
    if (heldRef.current === null) return;
    heldRef.current = null;
    window.clearTimeout(releaseTimer.current);
    measure();
  }, [measure]);

  useMotionValueEvent(scrollY, 'change', measure);
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    document.addEventListener('scrollend', release);
    // Wheel, touch or keys mid-glide cancel the browser's smooth scroll, so follow the reader.
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('keydown', release);
    return () => {
      window.removeEventListener('resize', measure);
      document.removeEventListener('scrollend', release);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('keydown', release);
      window.clearTimeout(releaseTimer.current);
    };
  }, [measure, release]);

  /**
   * Tab click: switch straight to that tab. When pinned, also glide the page to the tab's
   * slice so scroll and state agree, holding the tab until the glide ends.
   */
  const select = useCallback(
    (next: number) => {
      setIndex(next);
      const track = trackRef.current;
      const frame = frameRef.current;
      const total = pinnedDistance();
      if (!track || !frame || total <= 1) return;
      const stickyTop = parseFloat(getComputedStyle(frame).top) || 0;
      const trackTop = track.getBoundingClientRect().top + window.scrollY;
      // Middle of the slice, so a small scroll either way doesn't flip straight to a neighbour.
      const top = trackTop - stickyTop + ((next + 0.5) / count) * total;
      if (Math.abs(top - window.scrollY) < 2) return;
      heldRef.current = next;
      window.clearTimeout(releaseTimer.current);
      // Fallback for browsers without 'scrollend' (Safari before 26).
      releaseTimer.current = window.setTimeout(release, 1200);
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top, behavior: reduceMotion ? 'instant' : 'smooth' });
    },
    [count, pinnedDistance, release]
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
            <p className="showcase-tab-prompt px-5 pb-3 font-label text-sm uppercase tracking-[0.12em] text-[#B8C7DC]">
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
                className="showcase-tab relative text-left rounded-2xl px-5 py-4 cursor-pointer group"
              >
                {active && (
                  <motion.span
                    layoutId={layoutId}
                    transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                    className="absolute inset-0 rounded-2xl bg-white/[0.07] border border-white/10"
                  />
                )}
                <span
                  className={`showcase-tab-label relative flex items-center gap-3 text-base xl:text-lg font-semibold transition-colors duration-300 ${
                    active ? 'text-white' : 'text-[#B8C7DC] group-hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </span>
                {/* CSS grid-rows expand, not Motion's height:'auto': Motion measures 'auto' by
                    calling window.scrollTo, which cancelled the glide a tab click starts. */}
                <span
                  aria-hidden={!active}
                  className={`relative grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    active ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <span className="min-h-0 overflow-hidden">
                    <span className="showcase-tab-note block pt-2 text-base leading-relaxed text-[#D4DFED]">{item.note}</span>
                  </span>
                </span>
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
