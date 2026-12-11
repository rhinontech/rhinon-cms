'use client';

import { useState } from 'react';
import SchedulerModal from './CTA/SchedulerModal';
import { Footer } from './Footer';
import { Header } from './Header';
import { SpiderWebBackground } from './SpiderWebBackground';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [schedulerOpen, setSchedulerOpen] = useState(false);

  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-white text-[#0B0F19]">
      <SpiderWebBackground />
      <Header onOpenScheduler={() => setSchedulerOpen(true)} />
      <main className="relative z-10 flex-1">{children}</main>
      <Footer />
      <SchedulerModal
        isOpen={schedulerOpen}
        onClose={() => setSchedulerOpen(false)}
      />
    </div>
  );
}
