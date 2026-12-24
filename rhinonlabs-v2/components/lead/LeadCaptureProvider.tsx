'use client';

import dynamic from 'next/dynamic';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { trackCtaClick } from '@/lib/analytics-events';
import type { LeadContext, LeadFormId } from '@/lib/leadForms';
import type { SchedulerPrefill } from './LeadForm';

// Loaded on demand (and prefetched when the page is idle): no page needs either one to render.
const LeadModal = dynamic(() => import('./LeadModal'), { ssr: false });
const SchedulerModal = dynamic(() => import('@/components/CTA/SchedulerModal'), { ssr: false });

export interface LeadCaptureApi {
  /** Opens a lead form, tagged with the button that opened it. */
  openLead: (form: LeadFormId, context: LeadContext) => void;
  /** Opens the call scheduler. For buttons that literally book a call. */
  openScheduler: (context?: LeadContext, prefill?: SchedulerPrefill) => void;
}

const LeadCaptureContext = createContext<LeadCaptureApi | null>(null);

// SiteShell wraps every page in the provider. Should a button ever render outside it, send the
// visitor to the full pages rather than doing nothing.
const FALLBACK: LeadCaptureApi = {
  openLead: () => window.location.assign('/contact-us'),
  openScheduler: () => window.location.assign('/schedule-call'),
};

export function useLeadCapture(): LeadCaptureApi {
  return useContext(LeadCaptureContext) ?? FALLBACK;
}

type OpenState =
  | { kind: 'lead'; form: LeadFormId; context: LeadContext; page: string }
  | { kind: 'scheduler'; context?: LeadContext; prefill?: SchedulerPrefill; page: string }
  | null;

export function LeadCaptureProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<OpenState>(null);

  const openLead = useCallback((form: LeadFormId, context: LeadContext) => {
    const page = window.location.pathname;
    trackCtaClick({ cta: context.cta, label: context.ctaLabel, form, page });
    setOpen({ kind: 'lead', form, context, page });
  }, []);

  const openScheduler = useCallback((context?: LeadContext, prefill?: SchedulerPrefill) => {
    const page = window.location.pathname;
    if (context) trackCtaClick({ cta: context.cta, label: context.ctaLabel, form: 'scheduler', page });
    setOpen({ kind: 'scheduler', context, prefill, page });
  }, []);

  const close = useCallback(() => setOpen(null), []);

  // Fetch both modals once the page is idle, so the first click opens without a wait.
  useEffect(() => {
    const load = () => {
      void import('./LeadModal');
      void import('@/components/CTA/SchedulerModal');
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(load, { timeout: 6000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(load, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const api = useMemo<LeadCaptureApi>(() => ({ openLead, openScheduler }), [openLead, openScheduler]);

  return (
    <LeadCaptureContext.Provider value={api}>
      {children}
      {open?.kind === 'lead' && (
        <LeadModal
          form={open.form}
          context={open.context}
          page={open.page}
          onClose={close}
          onPickTime={(prefill) => setOpen({ kind: 'scheduler', context: open.context, prefill, page: open.page })}
        />
      )}
      {open?.kind === 'scheduler' && (
        <SchedulerModal isOpen onClose={close} context={open.context} prefill={open.prefill} page={open.page} />
      )}
    </LeadCaptureContext.Provider>
  );
}
