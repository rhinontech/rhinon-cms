'use client';

import { X } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { trackLeadFormOpen } from '@/lib/analytics-events';
import { LEAD_FORMS, leadFormTitle, type LeadContext, type LeadFormId } from '@/lib/leadForms';
import { LeadForm, type SchedulerPrefill } from './LeadForm';
import { useModalDialog } from './useModalDialog';

interface LeadModalProps {
  form: LeadFormId;
  context: LeadContext;
  page: string;
  onClose: () => void;
  onPickTime: (prefill: SchedulerPrefill) => void;
}

/** The shared lead modal. Mounted only while open, so it needs no open prop and no SSR guard. */
export default function LeadModal({ form, context, page, onClose, onPickTime }: LeadModalProps) {
  const config = LEAD_FORMS[form];
  const panelRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const introId = useId();

  useModalDialog(true, panelRef, onClose, nameRef);

  useEffect(() => {
    trackLeadFormOpen({ form, cta: context.cta });
  }, [form, context.cta]);

  const title = leadFormTitle(config, context);
  // The interest is shown once: in the title when the form puts it there, otherwise as a chip.
  const showInterest = Boolean(context.interest) && !title.includes(context.interest ?? '');

  return createPortal(
    <MotionConfig reducedMotion="user">
      <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6">
        <motion.div
          aria-hidden="true"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="absolute inset-0 bg-[#0B0F19]/60 backdrop-blur-md"
        />
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={introId}
          tabIndex={-1}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-gray-200/80 bg-white shadow-[0_28px_70px_-30px_rgba(11,15,25,0.45)] focus:outline-none sm:max-h-[90vh] sm:max-w-[600px] sm:rounded-3xl"
        >
          {/* Stays put while the form scrolls, so the close button is always in reach. */}
          <div className="relative shrink-0 border-b border-gray-100 px-5 pb-4 pt-5 sm:px-8 sm:pt-7">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#0B0F19] transition-colors hover:bg-[#F2F5FC] sm:right-5 sm:top-5 cursor-pointer"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#002C70]">{config.eyebrow}</p>
            <h2
              id={titleId}
              className="mt-1.5 pr-12 font-display text-[22px] font-extrabold leading-tight tracking-[-0.02em] text-[#0B0F19] sm:text-[28px]"
            >
              {title}
            </h2>
          </div>

          <div className="overflow-y-auto overscroll-contain px-5 pb-6 pt-4 sm:px-8 sm:pb-8 sm:pt-5">
            <p id={introId} className="text-sm leading-relaxed text-[#4A5670] sm:text-[15px]">
              {config.intro}
            </p>
            {showInterest && (
              <p className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full bg-[#EEF2FF] px-3 py-1.5 text-xs font-semibold text-[#002C70]">
                <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[#002C70]/70">About</span>
                <span className="truncate">{context.interest}</span>
              </p>
            )}
            <div className="mt-5">
              <LeadForm form={form} context={context} page={page} nameRef={nameRef} onPickTime={onPickTime} onDone={onClose} />
            </div>
          </div>
        </motion.div>
      </div>
    </MotionConfig>,
    document.body
  );
}
