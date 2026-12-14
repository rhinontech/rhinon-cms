'use client';

import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

interface CountUpProps {
  value: string;
  className?: string;
  duration?: number;
}

// Prefix may only be symbols ("<", "+", "$") so labels like "FHIR R4" or "SOC 2" stay static.
const NUMERIC = /^([^\dA-Za-z]*)(\d[\d,]*(?:\.\d+)?)(.*)$/;

/**
 * Counts a stat like "4.2M+", "<120ms" or "1,900+" up from zero when it enters view.
 * Values that are not a plain number ("EU AI Act", "24/7", "FHIR R4", "SOC 2") render unchanged.
 * Server-rendered output is always the final value, so crawlers and no-JS readers see it.
 */
export function CountUp({ value, className = '', duration = 1.4 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  const match = value.match(NUMERIC);
  const animatable = !!match && !/\d/.test(match[3]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || !animatable || reduceMotion) return;
    const [, prefix, rawNumber, suffix] = match;
    const target = Number(rawNumber.replace(/,/g, ''));
    const decimals = rawNumber.includes('.') ? rawNumber.split('.')[1].length : 0;
    const grouped = rawNumber.includes(',');
    const format = (n: number) =>
      `${prefix}${n.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouped,
      })}${suffix}`;

    if (!inView) {
      el.textContent = format(0);
      return;
    }
    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.textContent = format(n);
      },
    });
    return () => controls.stop();
    // match is derived from value; depending on value keeps the effect stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, inView, animatable, reduceMotion, duration]);

  return (
    // key: a new value gets a fresh DOM node, so React never reconciles against text we wrote.
    <span key={value} ref={ref} className={className}>
      {value}
    </span>
  );
}
