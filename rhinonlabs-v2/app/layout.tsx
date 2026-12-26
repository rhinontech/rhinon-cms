import type { Metadata } from "next";
import { Suspense } from "react";
import { GoogleAnalytics } from "@/components/Common/Analytics/GoogleAnalytics";
import { ContactClickTracker } from "@/components/Common/Analytics/ContactClickTracker";
import { PageviewTracker } from "@/components/Common/Analytics/PageviewTracker";
import { SiteShell } from "@/components/SiteShell";
import { getNavMenus } from "@/lib/navMenus";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rhinonlabs.com"),
  title: "Rhinon Labs — AI-Native Product Engineering Company",
  description:
    "AI software development company that designs, builds and runs AI agents, mobile apps and web platforms for startups and growing businesses in the US, UK, UAE and India.",
  openGraph: {
    title: "Rhinon Labs — AI-Native Product Engineering Company",
    description:
      "AI software development company that designs, builds and runs AI agents, mobile apps and web platforms for startups and growing businesses in the US, UK, UAE and India.",
    type: "website",
    siteName: "Rhinon Labs",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Rhinon Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const menus = await getNavMenus();

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Serif:ital@1&family=Plus+Jakarta+Sans:wght@600;700;800&family=Spline+Sans+Mono:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#0B0F19] font-body antialiased selection:bg-[#002C70] selection:text-white" suppressHydrationWarning>
        <SiteShell menus={menus}>{children}</SiteShell>
        <GoogleAnalytics />
        <ContactClickTracker />
        {/* useSearchParams needs a Suspense boundary on statically rendered pages. */}
        <Suspense fallback={null}>
          <PageviewTracker />
        </Suspense>
      </body>
    </html>
  );
}
