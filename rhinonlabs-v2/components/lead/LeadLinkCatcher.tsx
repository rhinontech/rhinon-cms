'use client';

import type { MouseEvent, ReactNode } from 'react';
import type { LeadFormId } from '@/lib/leadForms';
import { useLeadCapture } from './LeadCaptureProvider';
import { leadRouteFor } from './LeadLink';

/**
 * Wraps text written in the CMS (a blog post's body). A plain click on a link in it to the
 * booking or contact page opens the scheduler or a lead form in place, tagged with the article.
 * The wrapper is `display: contents`, so it never changes the layout.
 */
export function LeadLinkCatcher({
  cta,
  interest,
  form = 'project',
  children,
}: {
  cta: string;
  interest?: string;
  form?: LeadFormId;
  children: ReactNode;
}) {
  const { openLead, openScheduler } = useLeadCapture();

  // Capture phase, so this runs before any handler on the link itself.
  const onClickCapture = (e: MouseEvent<HTMLDivElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
    if (!(link instanceof HTMLAnchorElement)) return;
    // Buttons that open a form themselves, new-tab links and downloads are left alone.
    if (link.hasAttribute('data-lead-trigger') || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
    const route = leadRouteFor(link.getAttribute('href') ?? '', window.location.origin);
    if (!route) return;
    e.preventDefault();
    const context = { cta, interest, ctaLabel: link.textContent?.replace(/\s+/g, ' ').trim() || undefined };
    if (route === 'schedule') openScheduler(context);
    else openLead(form, context);
  };

  return (
    <div className="contents" onClickCapture={onClickCapture}>
      {children}
    </div>
  );
}
