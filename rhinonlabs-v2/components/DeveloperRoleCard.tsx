'use client';

import React from 'react';
import Link from 'next/link';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import type { LeadContext, LeadFormId } from '@/lib/leadForms';
import {
  Bot,
  Cloud,
  Code2,
  Cpu,
  Database,
  HelpCircle,
  Layers,
  Smartphone,
  Workflow,
} from 'lucide-react';
import type { DeveloperRoleItem } from '@/data/hire-developers';

function RoleIcon({ id }: { id: string }) {
  switch (id) {
    case 'ai-engineer':
      return <Bot className="h-6 w-6 text-[#002C70]" aria-hidden="true" />;
    case 'rag-engineer':
      return <Database className="h-6 w-6 text-[#6C5CE7]" aria-hidden="true" />;
    case 'automation-engineer':
      return <Workflow className="h-6 w-6 text-[#EA4B71]" aria-hidden="true" />;
    case 'nextjs-dev':
      return <Code2 className="h-6 w-6 text-[#0B0F19]" aria-hidden="true" />;
    case 'fullstack-dev':
      return <Layers className="h-6 w-6 text-[#002C70]" aria-hidden="true" />;
    case 'mobile-dev':
      return <Smartphone className="h-6 w-6 text-[#0F766E]" aria-hidden="true" />;
    case 'backend-dev':
      return <Cpu className="h-6 w-6 text-[#D97706]" aria-hidden="true" />;
    case 'cloud-devops':
      return <Cloud className="h-6 w-6 text-[#0284C7]" aria-hidden="true" />;
    default:
      return <Code2 className="h-6 w-6 text-[#002C70]" aria-hidden="true" />;
  }
}

export function TechLogo({ name }: { name: string }) {
  const n = name.toLowerCase();

  if (n.includes('java') && !n.includes('javascript')) {
    // Java coffee mug
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path d="M11 4c0 1.5-2 2-2 3.5M14.5 3.5c0 1.5-2 2-2 3.5" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M6 10h10v5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-5z" fill="#EA2D2E" fillOpacity="0.14" stroke="#EA2D2E" strokeWidth="1.7" />
        <path d="M16 11h1.5a2 2 0 0 1 0 4H16" stroke="#EA2D2E" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M5 21h12" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (n.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#3776AB" d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5V7h3.2v1H7S4.5 7.7 4.5 11.2s2.2 3.4 2.2 3.4H8v-1.8s-.1-2.2 2.2-2.2h3.1s2.1 0 2.1-2V5.1S15.7 3 11.9 3zm-1.4 1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" />
        <path fill="#FFD43B" d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5V17H12v-1h5s2.5.3 2.5-3.2-2.2-3.4-2.2-3.4H16v1.8s.1 2.2-2.2 2.2h-3.1s-2.1 0-2.1 2v3.5s-.3 2.1 3.5 2.1zm1.4-1.6a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z" />
      </svg>
    );
  }
  if (n.includes('react') || n.includes('native')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="1.9" fill="#00B4D8" />
        <ellipse cx="12" cy="12" rx="9" ry="3.4" stroke="#00B4D8" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="9" ry="3.4" stroke="#00B4D8" strokeWidth="1.4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.4" stroke="#00B4D8" strokeWidth="1.4" transform="rotate(120 12 12)" />
      </svg>
    );
  }
  if (n.includes('next')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#0B0F19" />
        <path d="M8.5 16.5V7.5l8 10.5M15.5 7.5v5.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (n.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" fill="#339933" fillOpacity="0.14" stroke="#339933" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9.5 15V9l5 6V9" stroke="#339933" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (n.includes('flutter')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#54C5F8" d="M14.3 2L4.5 11.8l3 3L20.3 2h-6z" />
        <path fill="#01579B" d="M14.3 11.2L9.2 16.3l3 3 2.1-2.1L19 22h-6l-2.3-2.3 3.6-3.6 5.9-5.9h-5.9z" />
      </svg>
    );
  }
  if (n.includes('swift')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path
          fill="#F05138"
          d="M20.2 14.8c-1.7 3.8-5.9 6.2-10.3 5.5-2.7-.4-5.1-1.9-6.6-4.1 2.2 1.2 4.8 1.5 7.2.6-2.8-1.4-5.2-3.9-6.5-6.9 1.7 1.4 3.6 2.5 5.6 3.2-1.8-1.8-3.3-3.9-4.3-6.2 2.4 2.2 5.2 4 8.2 5.2-.6-2.1-1.7-4.1-3.3-5.7 3.8 2.1 6.7 5.7 7.6 9.9.9-.6 1.7-1.4 2.4-2.3.1.9.1 1.9 0 2.8z"
        />
      </svg>
    );
  }
  if (n.includes('vue')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#41B883" d="M2 4h4l6 10.5L18 4h4L12 21 2 4z" />
        <path fill="#35495E" d="M6 4h3.5L12 8.5 14.5 4H18l-6 10.5L6 4z" />
      </svg>
    );
  }
  if (n.includes('shopify')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#95BF47" d="M18.2 7.2L17 6.8l-.6-.1c-.1-.7-.5-2.2-2.2-2.7-.2-.1-.4-.1-.6-.1-.4-.5-.9-.8-1.5-.8-2.2 0-3.2 2.7-3.5 4.1l-2.6.8-.4 12.6L16.5 22l3.7-.8L18.2 7.2z" />
        <path fill="#5E8E3E" d="M16.5 22l3.7-.8L18.2 7.2l-1.7-.4V22z" />
        <path fill="#fff" d="M12.9 10.7c-.7-.3-1.4-.5-1.4-1 0-.4.3-.7.9-.7.5 0 1 .2 1.3.4l.4-1.2c-.4-.2-.9-.4-1.6-.4-1.5 0-2.5.8-2.5 2 0 .7.4 1.3 1.4 1.7.7.3 1 .6 1 1.1 0 .5-.4.8-1 .8-.7 0-1.3-.3-1.7-.6l-.4 1.2c.5.3 1.2.6 2 .6 1.6 0 2.7-.8 2.7-2.1 0-.8-.4-1.4-1.1-1.8z" />
      </svg>
    );
  }
  if (n.includes('angular')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#DD0031" d="M12 2L3 5.2l1.4 12L12 22l7.6-4.8 1.4-12L12 2z" />
        <path fill="#fff" d="M12 5.3L7.2 16h1.8l1-2.4h4l1 2.4h1.8L12 5.3zm1.3 6.8h-2.6L12 8.8l1.3 3.3z" />
      </svg>
    );
  }
  if (n.includes('php') || n.includes('laravel')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="6" fill={n.includes('laravel') ? '#FF2D20' : '#777BB4'} />
        <text x="12" y="14.2" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">
          {n.includes('laravel') ? 'LV' : 'PHP'}
        </text>
      </svg>
    );
  }
  if (n.includes('wordpress')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#21759B" />
        <text x="12" y="15.2" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700" fontFamily="serif">
          W
        </text>
      </svg>
    );
  }
  if (n.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#3178C6" />
        <text x="12.5" y="16.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="sans-serif">
          TS
        </text>
      </svg>
    );
  }
  if (n.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
        <text x="12.5" y="16.5" textAnchor="middle" fill="#0B0F19" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
          JS
        </text>
      </svg>
    );
  }
  if (n.includes('kotlin')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#7F52FF" d="M3 3h18l-9 9 9 9H3V3z" />
      </svg>
    );
  }
  if (n.includes('dotnet') || n.includes('.net') || n.includes('c#')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#512BD4" />
        <text x="12" y="15.2" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="700" fontFamily="sans-serif">
          .NET
        </text>
      </svg>
    );
  }
  if (n.includes('ruby')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#CC342D" d="M6 5h12l3 5-9 10L3 10l3-5z" />
      </svg>
    );
  }
  if (n.includes('golang') || /\bgo\b/.test(n)) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="6" width="18" height="12" rx="4" fill="#00ADD8" />
        <text x="12" y="14.6" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800" fontFamily="sans-serif">
          GO
        </text>
      </svg>
    );
  }
  if (n.includes('aws') || n.includes('cloud') || n.includes('devops')) {
    return <Cloud className="h-6 w-6 text-[#FF9900]" aria-hidden="true" />;
  }
  if (n.includes('android') || n.includes('ios') || n.includes('mobile')) {
    return <Smartphone className="h-6 w-6 text-[#3DDC84]" aria-hidden="true" />;
  }
  if (n.includes('ai') || n.includes('ml') || n.includes('llm') || n.includes('gpt') || n.includes('gen')) {
    return <Bot className="h-6 w-6 text-[#002C70]" aria-hidden="true" />;
  }
  if (n.includes('data') || n.includes('sql') || n.includes('rag')) {
    return <Database className="h-6 w-6 text-[#6C5CE7]" aria-hidden="true" />;
  }
  if (n.includes('automation') || n.includes('n8n')) {
    return <Workflow className="h-6 w-6 text-[#EA4B71]" aria-hidden="true" />;
  }
  if (n.includes('rust')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#0B0F19" />
        <text x="12" y="15.5" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">
          RS
        </text>
      </svg>
    );
  }
  if (n.includes('django')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#092E20" />
        <text x="12" y="15.5" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800" fontFamily="sans-serif">
          dj
        </text>
      </svg>
    );
  }
  if (n.includes('spring')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#6DB33F" />
        <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
          SP
        </text>
      </svg>
    );
  }
  if (n.includes('mern') || n.includes('mean')) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#002C70" />
        <text x="12" y="14.8" textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="800" fontFamily="sans-serif">
          {n.includes('mern') ? 'MERN' : 'MEAN'}
        </text>
      </svg>
    );
  }
  const initials = name
    .replace(/hire|developers?|engineers?/gi, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('') || 'DEV';
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="#002C70" />
      <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
        {initials}
      </text>
    </svg>
  );
}

export function DeveloperRoleCard({ item }: { item: DeveloperRoleItem }) {
  return (
    <Link
      href={item.href}
      className="group flex h-full flex-col justify-between rounded-2xl border border-[#E3E8F2] bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#002C70]/40 hover:shadow-lg active:scale-[0.99] sm:p-6"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E3E8F2] bg-[#F5F7FC] transition-transform group-hover:scale-105 [&_svg]:h-7 [&_svg]:w-7">
            <RoleIcon id={item.id} />
          </div>
          <span className="rounded-full bg-[#F2F5FC] px-3 py-1 font-label text-[11px] font-semibold text-[#002C70]">
            {item.badgeLabel}
          </span>
        </div>

        <h3 className="mt-5 font-display text-lg font-bold text-[#0B0F19] transition-colors group-hover:text-[#002C70] sm:text-xl">
          {item.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">{item.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {item.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-2.5 py-1 text-xs font-medium text-[#1F2937]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#002C70] group-hover:underline">
        Hire {item.name} →
      </span>
    </Link>
  );
}

export function NeedARoleCard({
  title,
  description,
  ctaLabel,
  ctaHref,
  lead,
}: {
  title: string;
  description: string;
  ctaLabel: string;
  /** Where the button goes without JavaScript, or on a cmd/ctrl-click. */
  ctaHref: string;
  /** What a plain click opens instead: a lead form, or the scheduler. */
  lead: Omit<LeadContext, 'ctaLabel'> & { form?: LeadFormId; schedule?: boolean };
}) {
  return (
    <aside className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-[#002C70]/40 bg-[#EEF3FF]/60 p-6 transition-all hover:border-[#002C70]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#002C70] text-white">
            <HelpCircle className="h-7 w-7" aria-hidden="true" />
          </div>
          <span className="rounded-full bg-white px-3 py-1 font-label text-[11px] font-semibold text-[#002C70] ring-1 ring-[#DDE4FF]">
            Need a hand?
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-[#0B0F19]">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">{description}</p>
      </div>

      <LeadTrigger
        href={ctaHref}
        {...lead}
        className="mt-6 inline-flex w-fit items-center rounded-full bg-[#002C70] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#001F52]"
      >
        {ctaLabel} →
      </LeadTrigger>
    </aside>
  );
}
