"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import SchedulerCore from "./SchedulerCore";
import { trackBookCallOpen } from "@/lib/analytics-events";
import type { LeadContext } from "@/lib/leadForms";
import type { SchedulerPrefill } from "@/components/lead/LeadForm";
import { useModalDialog } from "@/components/lead/useModalDialog";

interface SchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** The button that opened it and what the visitor was looking at; sent with the booking. */
  context?: LeadContext;
  /** Details the visitor already gave in a lead form. */
  prefill?: SchedulerPrefill;
  /** Page it was opened on. Defaults to the current path. */
  page?: string;
}

export default function SchedulerModal({ isOpen, onClose, context, prefill, page }: SchedulerModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Escape, focus trap, scroll lock and focus return (Audit H-08 tracks the open below).
  useModalDialog(isOpen, panelRef, onClose);

  useEffect(() => {
    if (isOpen) trackBookCallOpen(page ?? window.location.pathname);
  }, [isOpen, page]);

  // Never open during server rendering, so `document` is safe to touch here.
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 sm:p-6 pt-6 pb-8 bg-[#0B0F19]/60 backdrop-blur-md overflow-y-auto">
      {/* Backdrop click to close */}
      <div className="fixed inset-0 -z-10" onClick={onClose} aria-hidden="true" />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Schedule a 30-minute call"
        tabIndex={-1}
        className="relative w-full max-w-6xl my-auto focus:outline-none"
      >
        {/* Floating Close Button - Always visible regardless of inner card scroll/height */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close scheduler"
          className="absolute -top-3 -right-2 sm:-top-4 sm:-right-4 z-50 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center transition-all text-[#0B0F19] shadow-lg active:scale-95 cursor-pointer"
        >
          <X size={18} />
        </button>

        <SchedulerCore onClose={onClose} context={context} prefill={prefill} page={page} />
      </div>
    </div>,
    document.body
  );
}
