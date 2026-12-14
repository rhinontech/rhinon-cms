'use client';

import { useEffect, useState } from 'react';

interface HeaderScrollState {
  /** Page has scrolled past the hero top — header condenses into a floating pill. */
  scrolled: boolean;
  /** A [data-nav-theme="dark"] block sits under the header — header switches to its dark skin. */
  onDark: boolean;
  /** id of the section currently under the header, for the nav's active indicator. */
  activeId: string | null;
}

/** y (px from viewport top) sampled to decide what the header is floating over. */
const PROBE_Y = 36;
/** Sections further down than this line are not yet "current". */
const SPY_LINE = 140;

export function useHeaderScrollState(spyIds: string[]): HeaderScrollState {
  const [state, setState] = useState<HeaderScrollState>({
    scrolled: false,
    onDark: false,
    activeId: null,
  });
  const spyKey = spyIds.join('|');

  useEffect(() => {
    const ids = spyKey.split('|');
    let frame = 0;

    const measure = () => {
      frame = 0;
      const scrolled = window.scrollY > 16;

      let onDark = false;
      document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= PROBE_Y && r.bottom >= PROBE_Y) onDark = true;
      });

      let activeId: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= SPY_LINE && r.bottom > SPY_LINE) activeId = id;
      }

      setState((prev) =>
        prev.scrolled === scrolled && prev.onDark === onDark && prev.activeId === activeId
          ? prev
          : { scrolled, onDark, activeId }
      );
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [spyKey]);

  return state;
}
