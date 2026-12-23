'use client';

import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Wrapper for hand-drawn SVG doodles. Once it scrolls into view it sets
 * data-drawn="true" on itself, and the CSS in globals.css draws every [data-draw]
 * stroke, pops every [data-pop] shape and fades in every [data-fill] shape.
 * The flag is written straight to the DOM (no state, no re-render).
 * Reduced-motion users get the finished drawing with no animation.
 */
export function DrawIn({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const draw = () => {
      el.dataset.drawn = 'true';
    };
    if (!('IntersectionObserver' in window)) {
      draw();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          draw();
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" data-drawn="false" className={`draw-in ${className}`}>
      {children}
    </div>
  );
}
