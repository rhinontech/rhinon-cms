'use client';

import { MotionValue, useMotionValue, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface AutoCycle {
  index: number;
  /** Jump to a tab; restarts the timer so the user gets a full interval on their pick. */
  select: (index: number) => void;
  /** 0 → 1 progress of the current interval, for a progress bar. */
  progress: MotionValue<number>;
}

/**
 * Auto-advancing tab index (ClickUp's 5s tab cycle with a progress ring).
 * Time only accrues while `active` is true (in view, not hovered) and never under
 * reduced motion, so the content never changes under a reader's cursor.
 */
export function useAutoCycle(count: number, intervalMs: number, active: boolean, start = 0): AutoCycle {
  const [index, setIndex] = useState(start);
  const progress = useMotionValue(0);
  const elapsed = useRef(0);
  const reduceMotion = useReducedMotion();
  const running = active && !reduceMotion && count > 1;

  const select = useCallback(
    (next: number) => {
      elapsed.current = 0;
      progress.set(0);
      setIndex(next);
    },
    [progress]
  );

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      if (elapsed.current >= intervalMs) {
        elapsed.current = 0;
        setIndex((i) => (i + 1) % count);
      }
      progress.set(elapsed.current / intervalMs);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, intervalMs, count, progress]);

  return { index, select, progress };
}
