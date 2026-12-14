'use client';

import { useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

interface BackgroundVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Muted, looping decorative video (AI-generated with Veo on Vertex AI, see public/videos).
 * The file is only requested once the element nears the viewport, it pauses when scrolled
 * away, and reduced-motion users get the static poster instead.
 */
export function BackgroundVideo({ src, poster, className = '' }: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  // once: stays true after first approach, so the src is never dropped again.
  const armed = useInView(ref, { margin: '400px 0px', once: true });
  const visible = useInView(ref, { amount: 0.05 });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !armed || reduceMotion) return;
    if (visible) el.play().catch(() => {});
    else el.pause();
  }, [visible, armed, reduceMotion]);

  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      src={armed && !reduceMotion ? src : undefined}
      className={`pointer-events-none ${className}`}
    />
  );
}
