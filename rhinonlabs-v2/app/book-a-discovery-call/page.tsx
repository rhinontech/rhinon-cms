import keywordPages from "@/data/keywordPages.json";
import { KeywordGuide, keywordMetadata } from "@/components/KeywordPage";
import { Metadata } from "next";
import SchedulerCore from "@/components/CTA/SchedulerCore";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

export const metadata: Metadata = {
  ...keywordMetadata("/book-a-discovery-call"),
  description:
    "Pick a time to see Rhinon Labs in action — a 30 minute discovery call over Google Meet to scope your MVP or AI build.",
  alternates: {
    canonical: `${SITE_URL}/book-a-discovery-call`,
  },
  openGraph: {
    title: "Schedule a Discovery Call | Rhinon Labs",
    description:
      "Book a 30-minute discovery call with Rhinon Labs to discuss your project requirements and technical scope.",
    url: `${SITE_URL}/book-a-discovery-call`,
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
    <>
    <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-6 md:p-8 pt-28 md:pt-32 pb-16 bg-[#0B0F19]">
      <SchedulerCore headingLevel="h1" heading={keywordPages["/book-a-discovery-call"].heading} />
    </div>
    <KeywordGuide path="/book-a-discovery-call" />
    </>
  );
}
