import { Metadata } from "next";
import SchedulerCore from "@/components/CTA/SchedulerCore";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

export const metadata: Metadata = {
  title: "Schedule a Discovery Call",
  description:
    "Pick a time to see Rhinon Labs in action — a 30 minute discovery call over Google Meet to scope your MVP or AI build.",
  alternates: {
    canonical: `${SITE_URL}/schedule-call`,
  },
  openGraph: {
    title: "Schedule a Discovery Call | Rhinon Labs",
    description:
      "Book a 30-minute discovery call with Rhinon Labs to discuss your project requirements and technical scope.",
    url: `${SITE_URL}/schedule-call`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Schedule a Call with Rhinon Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Schedule a Discovery Call | Rhinon Labs",
    description:
      "Book a 30-minute discovery call with Rhinon Labs to discuss your project requirements and technical scope.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default function ScheduleCallPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden text-[#0B0F19] px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-20 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] -z-10"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 72% 0%, rgba(28,43,255,0.09) 0%, transparent 64%)",
        }}
      />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <div className="mb-4 flex justify-center">
            <EyebrowPill>30-MINUTE DISCOVERY CALL</EyebrowPill>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[1.06] text-[#0B0F19]">
            Pick your time.{" "}
            <span className="serif-accent text-[1.08em]">Talk directly with an architect.</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4A5670] max-w-2xl mx-auto leading-relaxed">
            Walk through your product goals, AI workflow, or timeline over Google Meet and leave with a clear scope and next step.
          </p>
        </div>

        <div className="flex justify-center">
          <SchedulerCore headingLevel="h2" />
        </div>
      </div>
    </main>
  );
}
