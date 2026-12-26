import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a second dev/build run beside a running dev server without clobbering .next.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Service/solution/industry pages are read from these JSON files at request time (lib/labsPages.ts),
  // so ship them with every server route.
  outputFileTracingIncludes: {
    "/**": ["./data/labsPages/**/*.json"],
  },
  // Blog / case-study covers live in the public S3 bucket (content/ prefix).
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    remotePatterns: [
      { protocol: "https", hostname: "rhinontech-assets.s3.ap-south-1.amazonaws.com", pathname: "/content/**" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "github.com" },
    ],
  },
  // Permanent redirects for renamed URLs, so links and Google's index carry over.
  async redirects() {
    return [
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/build", destination: "/services/mvp-development", permanent: true },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "rhinonlabs.com",
          },
        ],
        destination: "https://www.rhinonlabs.com/:path*",
        permanent: true,
      },
      {
        source: "/blogs/ai-agents-vs-traditional-automatio",
        destination: "/blogs/ai-agents-vs-traditional-automation",
        permanent: true,
      },
      // Addresses from earlier builds of this site that no longer have a page.
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/book-a-discovery-call", destination: "/schedule-call", permanent: true },
      { source: "/resources/calculators", destination: "/tools", permanent: true },
      {
        source: "/startup",
        destination: "/services/mvp-development",
        permanent: true,
      },
      {
        source: "/blogs/mvp-development-cost-india-2026-guide",
        destination: "/blogs/mvp-development-cost-india-2027-guide",
        permanent: true,
      },
      {
        source: "/blogs/mobile-app-development-cost-startups-india",
        destination: "/blogs/mobile-app-development-cost-india-2027",
        permanent: true,
      },
      {
        source: "/blogs/a-founder-s-guide-to-automating-onboarding-invoicing-and-client-reporting",
        destination: "/blogs/automating-onboarding",
        permanent: true,
      },
    ];
  },
  // Security headers for browser protection, clickjacking defense, and MIME-sniffing prevention
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            // microphone=(self): the Rhinon chat widget needs the mic to accept agent voice
            // calls; "()" blocked it outright, overriding the visitor's browser permission.
            value: "camera=(), microphone=(self), geolocation=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
