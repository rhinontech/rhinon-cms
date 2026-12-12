'use client';

import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import type { TocItem } from './blocks';

export function TableOfContents({
  items,
  variant = 'desktop',
}: {
  items: TocItem[];
  variant?: 'mobile' | 'desktop';
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (items.length < 2) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let currentActiveId: string | null = null;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el) {
          const headingTop = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= headingTop) {
            currentActiveId = item.id;
          }
        }
      }

      setActiveId(currentActiveId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [items]);

  if (items.length < 2) return null;

  const nav = (
    <nav aria-label="Table of contents">
      <ul className="space-y-3">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(item.id);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                    window.history.pushState(null, '', `#${item.id}`);
                  }
                }}
                className={`group flex items-start gap-2 text-sm leading-snug transition-colors ${
                  isActive
                    ? 'font-semibold text-[#1C2BFF]'
                    : 'text-[#4A5670] hover:text-[#0B0F19]'
                }`}
              >
                <ChevronRight
                  size={14}
                  className={`mt-0.5 shrink-0 transition-colors ${
                    isActive ? 'text-[#1C2BFF]' : 'text-[#6B7891] group-hover:text-[#0B0F19]'
                  }`}
                />
                <span>{item.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );

  if (variant === 'mobile') {
    return (
      <details className="mb-10 rounded-3xl border border-gray-200/80 bg-[#F2F5FC] p-5 lg:hidden">
        <summary className="cursor-pointer list-none font-display text-base font-bold tracking-tight text-[#0B0F19]">
          Table of contents
        </summary>
        <div className="mt-4">{nav}</div>
      </details>
    );
  }

  return (
    <div className="rounded-3xl border border-gray-200/80 bg-[#F8FAFF] p-5">
      <p className="mb-4 font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">
        On This Page
      </p>
      {nav}
    </div>
  );
}
