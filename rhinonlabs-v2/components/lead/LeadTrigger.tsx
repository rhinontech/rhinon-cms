'use client';

import type { MouseEvent, ReactNode } from 'react';
import type { LeadContext, LeadFormId } from '@/lib/leadForms';
import { useLeadCapture } from './LeadCaptureProvider';

type LeadTriggerProps = Omit<LeadContext, 'ctaLabel'> & {
  /** The form to open. Ignored when `schedule` is set. */
  form?: LeadFormId;
  /** Open the call scheduler instead of a form: for buttons that say "book a call". */
  schedule?: boolean;
  /** Where the link goes without JavaScript, or on a modifier-click. */
  href?: string;
  /** Defaults to the link's own text. */
  ctaLabel?: string;
  className?: string;
  children: ReactNode;
};

/**
 * A real link that opens a lead form (or the scheduler) on a plain click. Server-rendered pages
 * use it for their "talk to us" buttons: crawlers and no-JS visitors still get the full page,
 * and a cmd/ctrl-click still opens it in a new tab.
 */
export function LeadTrigger({ form = 'project', schedule, href, ctaLabel, className, children, ...context }: LeadTriggerProps) {
  const { openLead, openScheduler } = useLeadCapture();

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const label = ctaLabel ?? e.currentTarget.textContent?.replace(/\s+/g, ' ').trim() ?? undefined;
    const ctx: LeadContext = { ...context, ctaLabel: label };
    if (schedule) openScheduler(ctx);
    else openLead(form, ctx);
  };

  return (
    <a href={href ?? (schedule ? '/schedule-call' : '/contact-us')} onClick={onClick} className={className} data-lead-trigger="">
      {children}
    </a>
  );
}
