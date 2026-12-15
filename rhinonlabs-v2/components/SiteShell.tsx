'use client';

import { useEffect, useState } from 'react';
import SchedulerModal from './CTA/SchedulerModal';
import { Footer } from './Footer';
import { Header } from './Header';
import type { MegaMenuConfig } from '@/data/navData';
import { SpiderWebBackground } from './SpiderWebBackground';

// /schedule-call is a permanent redirect to /book-a-discovery-call (next.config.ts)
const BOOKING_PATHS = new Set(['/schedule-call', '/book-a-discovery-call']);

/** The booking-page link a plain left-click landed on, or null for any other click. */
function bookingLinkFrom(e: MouseEvent): HTMLAnchorElement | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const anchor = e.target instanceof Element ? e.target.closest('a[href]') : null;
  if (!(anchor instanceof HTMLAnchorElement)) return null;
  if ((anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return null;
  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  return BOOKING_PATHS.has(url.pathname.replace(/\/+$/, '')) ? anchor : null;
}

export function SiteShell({ children, menus }: { children: React.ReactNode; menus?: MegaMenuConfig[] }) {
  const [schedulerOpen, setSchedulerOpen] = useState(false);

  // Every "book a call" link on the site opens the scheduler in place instead of
  // navigating away. The links keep their href, so crawlers, no-JS visitors and
  // ctrl/cmd/middle-click (new tab) still reach the booking page. next/link skips
  // navigation when the click is already defaultPrevented, and the link's own
  // onClick handlers still run.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!bookingLinkFrom(e)) return;
      e.preventDefault();
      setSchedulerOpen(true);
    };
    window.addEventListener('click', onClick, true);
    return () => window.removeEventListener('click', onClick, true);
  }, []);

  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-white text-[#0B0F19]">
      <SpiderWebBackground />
      <Header menus={menus} onOpenScheduler={() => setSchedulerOpen(true)} />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer menus={menus} />
      <SchedulerModal
        isOpen={schedulerOpen}
        onClose={() => setSchedulerOpen(false)}
      />
    </div>
  );
}
