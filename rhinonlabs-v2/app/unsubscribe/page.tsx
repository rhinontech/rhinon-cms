import { Metadata } from "next";
import { Suspense } from "react";
import UnsubscribeForm from "./UnsubscribeForm";

export const metadata: Metadata = {
  title: "Unsubscribe | Rhinon Labs",
  description: "Manage your email preferences and unsubscribe from Rhinon Labs communications.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function UnsubscribePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center text-[#0B0F19] px-4">
          <div className="flex items-center gap-3 text-[#4A5670]">
            <div className="w-5 h-5 border-2 border-gray-200 border-t-[#1C2BFF] rounded-full animate-spin" />
            <span className="text-sm font-medium">Loading preferences…</span>
          </div>
        </div>
      }
    >
      <UnsubscribeForm />
    </Suspense>
  );
}
