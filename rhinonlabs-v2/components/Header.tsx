'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MEGA_MENUS, type MegaMenuConfig } from "@/data/navData";
import { STITCH_IMAGES } from '@/data/rhinonData';
import { ResilientImage } from './ResilientImage';

const FEATURED_SERVICE_LINKS = new Set([
  'AI Agents',
  'Enterprise RAG Development',
  'Custom Software Development',
  'Mobile App Development',
  'Web Application Development',
  'OpenAI Consulting',
  'LangChain Development',
  'MCP Server Development',
  'Vector Database Services',
  'Operations Automation',
  'Document Intelligence',
  'AI Voice Agent',
  'AI Knowledge Assistant',
  'Healthcare AI Solutions',
  'AI Scribe Clinical Documentation',
  'Prior Authorization Automation',
  'Customer Support Automation',
  'Healthcare Software',
  'Healthcare Apps',
  'Retail and Ecommerce',
  'Logistics Software',
  'Construction Software',
  'Fintech Software',
  'Discovery Workshop',
  'Security and Compliance',
  'Case Studies',
  'Hire Developers',
  'AI Cost Calculator',
]);

const MENU_COLUMN_DESCRIPTIONS: Record<string, string> = {
  'AI DEVELOPMENT': 'Build, integrate, and scale AI solutions for real business impact.',
  'PRODUCT ENGINEERING': 'Design, build, and ship products and digital experiences.',
  'AI, INTERNAL SYSTEMS & SUPPORT': 'Connect systems, automate workflows, and improve daily operations.',
  'MODELS & PROVIDERS': 'Connect leading AI models to the products you are building.',
  'FRAMEWORKS & AGENTS': 'Build reliable AI workflows with modern frameworks and tools.',
  'DATA & OPERATIONS': 'Give AI products the data and infrastructure they need to run well.',
};

interface HeaderProps {
  /** Built server-side from published CMS pages; falls back to the static config. */
  menus?: MegaMenuConfig[];
  onNavigateContact?: (presetTopic?: string) => void;
  onOpenSecurityModal?: () => void;
  onOpenScheduler?: () => void;
}

export function Header({ menus = MEGA_MENUS, onNavigateContact, onOpenScheduler }: HeaderProps) {
  // Company always sits after the "AI Platforms" link; the CMS menus come before it.
  const leadingMenus = menus.filter((m) => m.id !== "company");
  const trailingMenus = menus.filter((m) => m.id === "company");
  const [activeMenu, setActiveMenu] = useState<MegaMenuConfig['id'] | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMouseEnter = (id: MegaMenuConfig['id']) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMenu(id);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  };

  const currentMenu = menus.find((m) => m.id === activeMenu) ?? null;

  return (
    <header
      id="site-header"
      onMouseLeave={handleMouseLeave}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled || activeMenu
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm'
          : 'bg-white/90 backdrop-blur-md border-b border-gray-100'
      }`}
    >
      <div className="max-w-8xl box-content mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            aria-label="Rhinon Labs Home"
            className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0F19] rounded-md"
          >
            <ResilientImage
              src={STITCH_IMAGES.logoDark}
              alt="Rhinon Labs Logo"
              className="h-7 sm:h-15 w-auto object-contain"
              fallbackTitle="Rhinon Labs"
              fallbackSubtitle=""
            />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-base xl:text-lg font-semibold text-[#0B0F19]"
          >
            {leadingMenus.map((menu) => {
              const isOpen = activeMenu === menu.id;
              return (
                <Link
                  key={menu.id}
                  href={menu.viewAllHref}
                  onMouseEnter={() => handleMouseEnter(menu.id)}
                  onClick={() => setActiveMenu(null)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isOpen
                      ? 'bg-[#F2F5FC] text-[#002C70] font-bold'
                      : 'text-[#0B0F19] hover:text-[#002C70] hover:bg-gray-50'
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#002C70]' : 'text-[#6B7891]'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            {trailingMenus.map((menu) => {
              const isOpen = activeMenu === menu.id;
              return (
                <button
                  key={menu.id}
                  type="button"
                  onMouseEnter={() => handleMouseEnter(menu.id)}
                  onClick={() => setActiveMenu(isOpen ? null : menu.id)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isOpen
                      ? 'bg-[#F2F5FC] text-[#002C70] font-bold'
                      : 'text-[#0B0F19] hover:text-[#002C70] hover:bg-gray-50'
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#002C70]' : 'text-[#6B7891]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => (onOpenScheduler ? onOpenScheduler() : onNavigateContact?.())}
            className="text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#002C70] hover:bg-[#001F52] text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <span className="sm:hidden">Let’s talk</span>
            <span className="hidden sm:inline">Talk through your project</span>
          </button>

          <button
            id="menu-toggle-btn"
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full border border-gray-200 text-[#0B0F19] hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Menu Dropdown */}
      <AnimatePresence>
        {currentMenu && (
          <motion.div
            key={currentMenu.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => handleMouseEnter(currentMenu.id)}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-2xl z-40"
          >
            <div className="max-w-8xl box-content mx-auto px-8 py-8">
              {/* Header Row */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-gray-100">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-bold text-[#0B0F19]">
                    {currentMenu.label}
                  </span>
                  <span className="text-sm text-[#6B7891]">{currentMenu.subtitle}</span>
                </div>
                <Link
                  href={currentMenu.viewAllHref}
                  onClick={() => setActiveMenu(null)}
                  className="text-sm font-semibold text-[#002C70] hover:underline"
                >
                  View all
                </Link>
              </div>

              {/* 3 Columns + Promo Card */}
              <div className="grid grid-cols-12 gap-8">
                <div
                  className="col-span-9 grid gap-8"
                  // Three columns normally; a fourth ("More") fits on the same row instead of wrapping.
                  style={{ gridTemplateColumns: `repeat(${Math.min(Math.max(currentMenu.columns.length, 3), 4)}, minmax(0, 1fr))` }}
                >
                  {currentMenu.columns.map((col, i) => (
                    <div key={`${col.title}-${i}`} className={`space-y-3 ${i < currentMenu.columns.length - 1 ? 'border-r border-[#E4E8F2] pr-5' : ''}`}>
                      <div className="mb-4 flex flex-col items-start gap-2.5">
                        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DCDFFF] bg-[#F0F1FF] text-[#002C70]">
                          {i === 0 ? (
                            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6"><rect x="5" y="7" width="14" height="12" rx="4" stroke="currentColor" strokeWidth="1.8"/><path d="M12 4v3M8.5 12h.01M15.5 12h.01M9 16h6M3 12h2M19 12h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                          ) : i === 1 ? (
                            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6"><path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg>
                          ) : (
                            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" stroke="currentColor" strokeWidth="1.8"/><path d="m19 13 2 1-2 3-2-1a7 7 0 0 1-2 1l-.3 2h-3.4L11 17a7 7 0 0 1-2-1l-2 1-2-3 2-1a7 7 0 0 1 0-2l-2-1 2-3 2 1a7 7 0 0 1 2-1l.3-2h3.4L15 7a7 7 0 0 1 2 1l2-1 2 3-2 1a7 7 0 0 1 0 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
                          )}
                        </span>
                        <div>
                          <h3 className="font-display text-sm font-bold leading-tight text-[#0B0F19]">
                            {col.href ? (
                              <Link href={col.href} onClick={() => setActiveMenu(null)} className="hover:text-[#002C70] transition-colors">
                                {col.title}
                              </Link>
                            ) : col.title || "\u00A0"}
                          </h3>
                          <p className="mt-1.5 max-w-[230px] text-[11px] leading-relaxed text-[#6B7891]">
                            {MENU_COLUMN_DESCRIPTIONS[col.title] ?? `Explore ${col.title.toLowerCase()} services and solutions.`}
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {col.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setActiveMenu(null)}
                              className={`group flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm transition-all duration-150 hover:bg-[#F0F1FF] hover:font-bold hover:text-[#002C70] ${FEATURED_SERVICE_LINKS.has(item.label) ? 'font-semibold text-[#002C70]' : 'font-normal text-[#0B0F19]'}`}
                            >
                              <span className="inline-flex items-center gap-2">
                                {FEATURED_SERVICE_LINKS.has(item.label) && (
                                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#002C70]" />
                                )}
                                {item.label}
                              </span>
                              <span aria-hidden="true" className="ml-2 text-[#9AA5C3] transition-transform group-hover:translate-x-0.5 group-hover:text-[#002C70]">›</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Right Promo Card */}
                <div className="col-span-3">
                  <div className="group relative isolate min-h-[430px] overflow-hidden rounded-2xl border border-[#29328C] bg-[#0B0D4A] p-5 text-white shadow-[0_20px_45px_-30px_rgba(11,13,74,0.8)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4D63FF] hover:bg-[#101466] hover:shadow-[0_24px_55px_-20px_rgba(28,43,255,0.55)] flex flex-col justify-between gap-3">
                    <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 -z-10 h-40 w-56 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(64,91,255,0.45),transparent_68%)]" />
                    <svg aria-hidden="true" viewBox="0 0 260 120" className="pointer-events-none absolute right-0 top-0 h-28 w-56 opacity-70">
                      <path d="M18 92C55 20 100 30 132 60S204 86 248 22M80 0C92 42 143 52 182 28S224 20 256 58" fill="none" stroke="#19C3E6" strokeWidth="1.4" />
                      <path d="M122 0C145 48 206 60 259 96" fill="none" stroke="#526BFF" strokeWidth="1.2" />
                      <circle cx="132" cy="60" r="4" fill="#35D6E8"/><circle cx="210" cy="43" r="5" fill="#A6A8FF"/><circle cx="248" cy="22" r="3" fill="#35D6E8"/>
                    </svg>
                    <div className="relative space-y-2.5">
                      <h4 className="font-display text-lg font-bold text-white leading-snug">
                        {currentMenu.promo.title}
                      </h4>
                      <p className="text-xs text-white/80 leading-relaxed">
                        {currentMenu.promo.description}
                      </p>
                      <ul className="space-y-1.5 pt-1">
                        {currentMenu.promo.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs text-white/90"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D8DEFF] text-[10px] font-bold text-[#002C70]">✓</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative flex justify-center py-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/photos/mascot.webp"
                        alt="Rhinon AI Mascot"
                        className="h-24 w-auto object-contain drop-shadow-[0_12px_24px_rgba(28,43,255,0.45)] transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <Link
                      href={currentMenu.promo.ctaHref}
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white bg-white hover:bg-[#E8EBFF] text-[#001F52] text-xs font-bold transition-colors text-center"
                    >
                      {currentMenu.promo.ctaLabel}
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 max-h-[80vh] overflow-y-auto px-5 py-4 space-y-2"
          >
            {menus.map((menu) => {
              const isExpanded = mobileExpanded === menu.id;
              return (
                <div key={menu.id} className="border-b border-gray-100 pb-2">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(isExpanded ? null : menu.id)}
                    className="w-full flex items-center justify-between py-2.5 text-sm font-semibold text-[#0B0F19]"
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6B7891] transition-transform ${
                        isExpanded ? 'rotate-180 text-[#002C70]' : ''
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="pl-3 pb-3 space-y-4">
                      {menu.columns.map((col, i) => (
                        <div key={`${col.title}-${i}`} className="space-y-1.5">
                          {col.title && (
                            <p className="font-label text-[10px] uppercase tracking-wider text-[#6B7891]">
                              {col.title}
                            </p>
                          )}
                          <div className="flex flex-col gap-1.5">
                            {col.items.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="text-sm text-[#4A5670] hover:text-[#002C70] py-0.5"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                      <Link
                        href={menu.viewAllHref}
                        onClick={() => setMobileOpen(false)}
                        className="inline-block text-xs font-semibold text-[#002C70]"
                      >
                        View all {menu.label} →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
