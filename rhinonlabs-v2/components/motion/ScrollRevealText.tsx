'use client';

import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Fragment, ReactNode, useRef } from 'react';

interface ScrollRevealTextProps {
  /** Heading text. Use "\n" for a forced line break. */
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  /** Opacity a word sits at before it is revealed. */
  dimOpacity?: number;
  /** Optional trailing node (e.g. a superscript) rendered after the last word. */
  suffix?: ReactNode;
  /** Render the final word in Rhinon Labs' italic serif blue-gradient accent. */
  accentLastWord?: boolean;
}

/**
 * Heading whose words fill from muted to full ink as it scrolls through the viewport,
 * scrubbed by scroll position rather than played once — ClickUp's signature heading treatment.
 * Words are plain inline spans so the heading still reads as one sentence to screen readers.
 */
export function ScrollRevealText({
  text,
  as: Tag = 'h2',
  className = '',
  dimOpacity = 0.16,
  suffix,
  accentLastWord = false,
}: ScrollRevealTextProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'start 0.42'] });

  const lines = text.split('\n').map((line) => line.trim().split(/\s+/));
  const total = lines.reduce((sum, words) => sum + words.length, 0);
  let index = 0;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((words, lineIdx) => (
        <Fragment key={lineIdx}>
          {lineIdx > 0 && <br />}
          {words.map((word, wordIdx) => {
            const i = index++;
            return (
              <Fragment key={`${lineIdx}-${wordIdx}`}>
                {wordIdx > 0 && ' '}
                {reduceMotion ? (
                  <span>{word}</span>
                ) : (
                  <RevealWord
                    progress={scrollYProgress}
                    range={[i / total, Math.min(1, (i + 1.6) / total)]}
                    dimOpacity={dimOpacity}
                  >
                    {word}
                  </RevealWord>
                )}
              </Fragment>
            );
          })}
        </Fragment>
      ))}
      {suffix}
    </Tag>
  );
}

function RevealWord({
  progress,
  range,
  dimOpacity,
  className,
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  dimOpacity: number;
  className?: string;
  children: string;
}) {
  const opacity = useTransform(progress, range, [dimOpacity, 1]);
  return <motion.span className={className} style={{ opacity }}>{children}</motion.span>;
}
