import Script from "next/script";
import { LIVE_HOSTS } from "@/lib/liveSite";

/** The GA4 property the old rhinonlabs site reported to. */
const GA_ID = "G-HQ0812RTEQ";

/**
 * Google Analytics 4. Loads after hydration ("afterInteractive"), so short visits
 * and quick conversions are still counted. Events come from lib/analytics-events.ts,
 * which calls window.gtag once this has defined it.
 *
 * Vercel preview builds are production builds too, so the build mode alone would
 * send preview visits into the live site's numbers. The host check runs in the
 * browser, so the same build reports only where it is served on the real domain.
 */
export function GoogleAnalytics() {
  if (process.env.NODE_ENV !== "production") return null;

  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {`(function () {
  if (${JSON.stringify(LIVE_HOSTS)}.indexOf(window.location.hostname) === -1) return;
  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=${GA_ID}";
  document.head.appendChild(tag);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "${GA_ID}");
  (window.gaQueue || []).forEach(function (e) { window.gtag("event", e[0], e[1]); });
  window.gaQueue = [];
})();`}
    </Script>
  );
}
