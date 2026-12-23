"use client";

import { PhoneCall } from "lucide-react";
import { useLeadCapture } from "@/components/lead/LeadCaptureProvider";

/** Floating "Get a Callback" tab on blog posts and case studies. It asks for a number, not a calendar slot. */
export default function StickyCallButton() {
  const { openLead } = useLeadCapture();

  return (
    <button
      type="button"
      onClick={() => openLead("callback", { cta: "sticky.callback", ctaLabel: "Get a Callback" })}
      className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-[#002C70] hover:bg-[#001F52] text-white font-bold tracking-wider text-[10px] sm:text-[11px] uppercase px-2 py-5 rounded-l-xl shadow-[0_10px_30px_rgba(0,44,112,0.3)] transition-all duration-300 hover:-translate-x-1 group flex justify-center items-center gap-1.5 border-l border-y border-white/20 select-none cursor-pointer"
      style={{
        writingMode: "vertical-rl",
        textOrientation: "mixed",
      }}
    >
      <span className="rotate-90 flex items-center justify-center group-hover:scale-110 transition-transform">
        <PhoneCall size={13} className="text-white" />
      </span>
      <span>Get a Callback</span>
    </button>
  );
}
