'use client';

import React from 'react';
import Link from 'next/link';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import type { LeadContext, LeadFormId } from '@/lib/leadForms';
import { HelpCircle } from 'lucide-react';
import type { PlatformItem } from '@/data/ai-platforms';

function BrandLogo({ id }: { id: string }) {
  switch (id) {
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#0B0F19" aria-hidden="true">
          <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.493zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08-4.778 2.758a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
        </svg>
      );
    case 'claude':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="#D97757" aria-hidden="true">
          <path d="M12 2l1.6 6.2L19 4.5l-3.2 5.4L22 11.5l-6.2 1.6L19 19.5l-5.4-3.2L12 22l-1.6-5.7L5 19.5l3.2-6.4L2 11.5l6.2-1.6L5 4.5l5.4 3.7L12 2z" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <defs>
            <linearGradient id="gemini-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1C7DF7" />
              <stop offset="50%" stopColor="#7B61FF" />
              <stop offset="100%" stopColor="#E65D88" />
            </linearGradient>
          </defs>
          <path fill="url(#gemini-grad)" d="M12 2C12 7.5 16.5 12 22 12C16.5 12 12 16.5 12 22C12 16.5 7.5 12 2 12C7.5 12 12 7.5 12 2Z" />
        </svg>
      );
    case 'azure-openai':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path fill="#0078D4" d="M13.05 4.24L6.56 18.05 2 18l5.09-8.76 5.96-5z" />
          <path fill="#0050A0" d="M13.91 5.53l-2.46 6.84 4.74 5.79-8.65 1.49L22 20 13.91 5.53z" />
        </svg>
      );
    case 'bedrock':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M12 3L4 7.5v9L12 21l8-4.5v-9L12 3z" stroke="#FF9900" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M4 7.5L12 12l8-4.5M12 12v9" stroke="#232F3E" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill="#FF9900" />
        </svg>
      );
    case 'open-source-llms':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#0668E1" strokeWidth="1.8" />
          <path d="M8.5 12c0-2 1.2-3.5 2.3-3.5 1.2 0 2.1 1.6 3.2 3.5 1.1 1.9 2 3.5 3.1 3.5 1.1 0 2.2-1.5 2.2-3.5s-1.1-3.5-2.2-3.5c-1.1 0-2 1.6-3.1 3.5-1.1 1.9-2 3.5-3.2 3.5-1.1 0-2.3-1.5-2.3-3.5z" stroke="#0668E1" strokeWidth="1.7" />
        </svg>
      );
    case 'deepseek':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path d="M4 13c2-5 7-7 12-5 2.5 1 4 3 4 5-1.5-.5-2.5-.2-3.5.8C15 15.5 12.5 17 9 17c-2.5 0-4.2-1.4-5-4z" fill="#4D6BFE" />
          <circle cx="14.5" cy="11.2" r="1.1" fill="#fff" />
        </svg>
      );
    case 'hugging-face':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FFD21E" />
          <circle cx="9" cy="10.2" r="1.2" fill="#1F2937" />
          <circle cx="15" cy="10.2" r="1.2" fill="#1F2937" />
          <path d="M8.5 14.2c1 1.8 2.2 2.4 3.5 2.4s2.5-.6 3.5-2.4" stroke="#1F2937" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'snowflake':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#29B5E8" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
          <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
          <path d="M9.5 5.5L12 8l2.5-2.5M9.5 18.5L12 16l2.5 2.5" />
        </svg>
      );
    case 'databricks':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#FF3621" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" fill="#FF3621" fillOpacity="0.18" />
          <path d="M4 12l8 4.5 8-4.5" />
          <path d="M4 16.5L12 21l8-4.5" />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path fill="#3ECF8E" d="M13.5 21.3c-.5.6-1.5.2-1.5-.6V13H4.7c-.8 0-1.2-1-.6-1.6L11.7 2.7c.5-.6 1.5-.2 1.5.6V11h6.1c.8 0 1.2 1 .6 1.6l-6.4 8.7z" />
        </svg>
      );
    case 'vector-databases':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" fill="#6C5CE7" fillOpacity="0.2" stroke="#6C5CE7" strokeWidth="1.7" />
          <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" stroke="#6C5CE7" strokeWidth="1.7" />
          <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke="#6C5CE7" strokeWidth="1.7" />
        </svg>
      );
    case 'data-integration':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#002C70" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.2" fill="#002C70" />
          <circle cx="18" cy="6" r="2.2" fill="#002C70" />
          <circle cx="12" cy="18" r="2.2" fill="#002C70" />
          <path d="M6 8.2V11c0 1.7 1.3 3 3 3h6c1.7 0 3-1.3 3-3V8.2M12 14v1.8" />
        </svg>
      );
    case 'workflow-automation':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.3" fill="#EA4B71" />
          <circle cx="12" cy="7.5" r="2.3" fill="#EA4B71" />
          <circle cx="12" cy="16.5" r="2.3" fill="#EA4B71" />
          <circle cx="18.5" cy="12" r="2.3" fill="#EA4B71" />
          <path d="M7.8 11l2.1-1.8M7.8 13l2.1 1.8M14.1 9.2l2.1 1.8M14.1 14.8l2.1-1.8" stroke="#EA4B71" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'llmops':
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#1C3C3C" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 13h4l2.5-6 4 11 2.5-5H21" />
        </svg>
      );
    default:
      return (
        <span className="font-display text-xs font-bold text-[#002C70]">AI</span>
      );
  }
}

export function PlatformCard({ item }: { item: PlatformItem }) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E3E8F2] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#002C70]/40 hover:shadow-lg">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E3E8F2] bg-white p-1.5 shadow-xs transition-transform group-hover:scale-105 [&_svg]:h-full [&_svg]:w-full">
            <BrandLogo id={item.id} />
          </div>
          <span className="rounded-full bg-[#F2F5FC] px-3 py-1 font-label text-[11px] font-semibold text-[#002C70]">
            {item.serviceTitle}
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-[#0B0F19] transition-colors group-hover:text-[#002C70]">
          {item.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">{item.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {item.subItems.map((sub) => (
            <span
              key={sub}
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-2.5 py-1 text-xs font-medium text-[#1F2937]"
            >
              {sub}
            </span>
          ))}
        </div>
      </div>

      <Link
        href={item.href}
        className="mt-6 inline-flex items-center text-sm font-semibold text-[#002C70] hover:underline"
      >
        Explore {item.name} →
      </Link>
    </article>
  );
}

export function NeedAHandCard({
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
