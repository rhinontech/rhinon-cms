'use client';

import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { MEGA_MENUS, type MegaMenuConfig } from "@/data/navData";
import { STITCH_IMAGES } from '@/data/rhinonData';
import { ResilientImage } from './ResilientImage';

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
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            aria-label="RhinonLabs Home"
            className="flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0F19] rounded-md"
          >
            <ResilientImage
              src={STITCH_IMAGES.logoDark}
              alt="RhinonLabs Logo"
              className="h-7 sm:h-15 w-auto object-contain"
              fallbackTitle="RhinonLabs"
              fallbackSubtitle=""
            />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-xs xl:text-sm font-medium text-[#0B0F19]"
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
                      ? 'bg-[#F2F5FC] text-[#1C2BFF] font-semibold'
                      : 'text-[#0B0F19] hover:text-[#1C2BFF] hover:bg-gray-50'
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1C2BFF]' : 'text-[#6B7891]'
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            <Link
              href="/ai-platforms"
              onMouseEnter={() => setActiveMenu(null)}
              className="px-3.5 py-2 rounded-lg text-[#0B0F19] hover:text-[#1C2BFF] hover:bg-gray-50 transition-colors whitespace-nowrap"
            >
              AI Platforms
            </Link>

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
                      ? 'bg-[#F2F5FC] text-[#1C2BFF] font-semibold'
                      : 'text-[#0B0F19] hover:text-[#1C2BFF] hover:bg-gray-50'
                  }`}
                >
                  <span>{menu.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#1C2BFF]' : 'text-[#6B7891]'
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
            className="text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            <span className="sm:hidden">Book Call</span>
            <span className="hidden sm:inline">Book A 30-Minute Call</span>
          </button>

          <button
            id="menu-toggle-btn"
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full border border-gray-200 text-[#0B0F19] hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
            <div className="max-w-7xl mx-auto px-8 py-8">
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
                  className="text-sm font-semibold text-[#1C2BFF] hover:underline"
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
                    <div key={`${col.title}-${i}`} className="space-y-3">
                      <h3 className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B7891]">
                        {col.href ? (
                          <Link href={col.href} onClick={() => setActiveMenu(null)} className="hover:text-[#1C2BFF] transition-colors">
                            {col.title}
                          </Link>
                        ) : (
                          col.title || "\u00A0"
                        )}
                      </h3>
                      <ul className="space-y-2">
                        {col.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setActiveMenu(null)}
                              className="text-sm text-[#0B0F19] hover:text-[#1C2BFF] transition-colors block py-0.5"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Right Promo Card */}
                <div className="col-span-3">
                  <div className="bg-[#F2F5FC] border border-gray-100 rounded-2xl p-5 flex flex-col justify-between h-full gap-4">
                    <div className="space-y-2.5">
                      <h4 className="font-display text-base font-bold text-[#0B0F19] leading-snug">
                        {currentMenu.promo.title}
                      </h4>
                      <p className="text-xs text-[#4A5670] leading-relaxed">
                        {currentMenu.promo.description}
                      </p>
                      <ul className="space-y-1.5 pt-1">
                        {currentMenu.promo.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs text-[#4A5670]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#1C2BFF] mt-1.5 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={currentMenu.promo.ctaHref}
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#1C2BFF]/30 bg-white hover:bg-[#1C2BFF] text-[#1C2BFF] hover:text-white text-xs font-semibold transition-colors text-center"
                    >
                      {currentMenu.promo.ctaLabel}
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
                      className={`w-4 h-4 text-[#6B7891] transition-transform ${
                        isExpanded ? 'rotate-180 text-[#1C2BFF]' : ''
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
                                className="text-sm text-[#4A5670] hover:text-[#1C2BFF] py-0.5"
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
                        className="inline-block text-xs font-semibold text-[#1C2BFF]"
                      >
                        View all {menu.label} →
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              href="/ai-platforms"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-semibold text-[#0B0F19]"
            >
              AI Platforms
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
