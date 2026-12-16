"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import SchedulerCore from "./SchedulerCore";
import { trackBookCallOpen } from "@/lib/analytics-events";

interface SchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SchedulerModal({ isOpen, onClose }: SchedulerModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll behind the modal while it's open & track open event (Audit H-08)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      trackBookCallOpen(typeof window !== "undefined" ? window.location.pathname : "modal");
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-4 sm:p-6 pt-6 pb-8 bg-[#0B0F19]/60 backdrop-blur-md overflow-y-auto">
      {/* Backdrop click to close */}
      <div className="fixed inset-0 -z-10" onClick={onClose} />

      <div className="relative w-full max-w-6xl my-auto">
        {/* Floating Close Button - Always visible regardless of inner card scroll/height */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close scheduler"
          className="absolute -top-3 -right-2 sm:-top-4 sm:-right-4 z-50 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-gray-100 border border-gray-200 flex items-center justify-center transition-all text-[#0B0F19] shadow-lg active:scale-95 cursor-pointer"
        >
          <X size={18} />
        </button>

        <SchedulerCore onClose={onClose} />
      </div>
    </div>,
    document.body
  );
}
