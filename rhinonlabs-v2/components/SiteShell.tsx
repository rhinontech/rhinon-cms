'use client';

import { Footer } from './Footer';
import { Header } from './Header';
import type { MegaMenuConfig } from '@/data/navData';
import { SpiderWebBackground } from './SpiderWebBackground';
import { LeadCaptureProvider } from './lead/LeadCaptureProvider';

export function SiteShell({ children, menus }: { children: React.ReactNode; menus?: MegaMenuConfig[] }) {
  // Every page's lead buttons open the shared lead form or the scheduler through this provider.
  return (
    <LeadCaptureProvider>
      <div id="top" className="relative min-h-screen flex flex-col bg-white text-[#0B0F19]">
        <SpiderWebBackground />
        <Header menus={menus} />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer menus={menus} />
      </div>
    </LeadCaptureProvider>
  );
}
