import type { Metadata } from "next";
import RhinonChatLoader from "@/components/RhinonChat";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rhinonlabs.com"),
  title: "RhinonLabs — AI-Native Product Engineering Company",
  description:
    "AI software development company that designs, builds and runs AI agents, mobile apps and web platforms for startups and enterprises across 22+ countries.",
  openGraph: {
    title: "RhinonLabs — AI-Native Product Engineering Company",
    description:
      "AI software development company that designs, builds and runs AI agents, mobile apps and web platforms for startups and enterprises across 22+ countries.",
    type: "website",
    siteName: "Rhinon Labs",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Rhinon Labs" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
      <body className="bg-white text-[#0B0F19] font-body antialiased selection:bg-[#1C2BFF] selection:text-white" suppressHydrationWarning>
        <SiteShell>{children}</SiteShell>
        <RhinonChatLoader />
      </body>
    </html>
  );
}
