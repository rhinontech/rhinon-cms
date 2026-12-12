import type { ReactNode } from 'react';

interface EyebrowPillProps {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}

export function EyebrowPill({
  children,
  tone = 'light',
  className = '',
}: EyebrowPillProps) {
  if (tone === 'dark') {
    return (
      <div
        className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-sm ${className}`}
      >
        <span
          className="w-2 h-2 rounded-full bg-[#5B7BFF] shrink-0"
          aria-hidden="true"
        />
        <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-white/95">
          {children}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gray-200/90 bg-white/85 backdrop-blur-sm shadow-[0_2px_12px_-4px_rgba(28,43,255,0.12)] ${className}`}
    >
      <span
        className="w-2 h-2 rounded-full bg-[#1C2BFF] shrink-0"
        aria-hidden="true"
      />
      <span className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF]">
        {children}
      </span>
    </div>
  );
}
