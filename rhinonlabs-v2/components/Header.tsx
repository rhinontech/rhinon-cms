'use client';

import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { STITCH_IMAGES } from '../data/rhinonData';
import { useHeaderScrollState } from './motion/useHeaderScrollState';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  onNavigateContact: (presetTopic?: string) => void;
  onOpenSecurityModal: () => void;
  onOpenScheduler?: () => void;
}

const PRIMARY_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'solutions', label: 'AI Solutions' },
  { id: 'work', label: 'Case Studies' },
  { id: 'labs', label: 'Labs' },
  { id: 'industries', label: 'Industries' },
];
const SPY_IDS = PRIMARY_LINKS.map((l) => l.id);

const EASE = 'ease-[cubic-bezier(0.16,1,0.3,1)]';

export function Header({ onNavigateContact, onOpenSecurityModal, onOpenScheduler }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrolled, onDark, activeId } = useHeaderScrollState(SPY_IDS);
  const dark = onDark && !menuOpen;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const floating = scrolled || menuOpen;

  return (
    <>
      <header id="site-header" className="fixed inset-x-0 top-0 z-50 px-3 sm:px-4 pointer-events-none">
        <div
          className={`pointer-events-auto relative mx-auto border transition-[max-width,margin,background-color,border-color,box-shadow,border-radius,color] duration-500 ${EASE} ${
            floating
              ? 'mt-3 max-w-6xl rounded-[28px] backdrop-blur-xl shadow-[0_12px_40px_-12px_rgba(11,15,25,0.25)]'
              : 'mt-0 max-w-7xl rounded-none border-transparent bg-white/0 shadow-none'
          } ${
            floating
              ? dark
                ? 'bg-[#0F1424]/80 border-white/10 text-white'
                : 'bg-white/80 border-gray-200/80 text-[#0B0F19]'
              : 'text-[#0B0F19]'
          }`}
        >
          <div
            className={`flex items-center justify-between gap-6 transition-[height,padding] duration-500 ${EASE} ${
              floating ? 'h-16 px-3 sm:px-4' : 'h-20 px-2 sm:px-4'
            }`}
          >
            <div className="flex items-center gap-8 min-w-0">
              <a
                href="#top"
                aria-label="RhinonLabs Home"
                className={`flex items-center shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0F19] rounded-full bg-[#0B0F19] px-4 py-1 shadow-sm border transition-colors duration-300 ${
                  dark ? 'border-white/15' : 'border-white/10'
                }`}
              >
                <ResilientImage
                  src={STITCH_IMAGES.logoLight}
                  alt="RhinonLabs Logo"
                  className="h-7 sm:h-8 w-auto object-contain"
                  fallbackTitle="RhinonLabs"
                  fallbackSubtitle=""
                  darkFallback
                />
              </a>

              <nav
                aria-label="Primary Navigation"
                className="hidden lg:flex items-center gap-1 text-sm font-medium"
              >
                {PRIMARY_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative px-3.5 py-2 rounded-full whitespace-nowrap transition-colors duration-300 ${
                        isActive
                          ? dark
                            ? 'text-[#0B0F19]'
                            : 'text-white'
                          : dark
                            ? 'text-[#C5D3E8] hover:text-white'
                            : 'text-[#4A5670] hover:text-[#0B0F19]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="navActivePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                          className={`absolute inset-0 rounded-full ${dark ? 'bg-white' : 'bg-[#0B0F19]'}`}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => (onOpenScheduler ? onOpenScheduler() : onNavigateContact())}
                className={`text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                  dark
                    ? 'bg-white text-[#0B0F19] hover:bg-gray-100 focus-visible:ring-white focus-visible:ring-offset-[#0F1424]'
                    : 'bg-[#0B0F19] hover:bg-[#1A2238] text-white focus-visible:ring-[#0B0F19]'
                }`}
              >
                <span className="sm:hidden">Book Call</span>
                <span className="hidden sm:inline">Book A 30-Minute Call</span>
              </button>

              <button
                id="menu-toggle-btn"
                type="button"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                aria-controls="menu-drawer"
                onClick={() => setMenuOpen((prev) => !prev)}
                className={`p-2.5 rounded-full transition-colors duration-300 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                  dark
                    ? 'bg-white/10 hover:bg-white/20 text-white focus-visible:ring-white'
                    : 'bg-[#F2F5FC] hover:bg-gray-200/80 text-[#0B0F19] focus-visible:ring-[#0B0F19]'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={menuOpen ? 'close' : 'open'}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="block"
                  >
                    {menuOpen ? (
                      <X className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Menu className="w-5 h-5" aria-hidden="true" />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="menu-drawer"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="border-t border-gray-100 px-4 sm:px-6 py-6 max-h-[70vh] overflow-y-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="font-label text-xs uppercase tracking-wider text-[#6B7891]">
                        Engineering
                      </span>
                      <a
                        href="#why-us"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        Why RhinonLabs
                      </a>
                      <a
                        href="#services"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        Engineering Services
                      </a>
                      <a
                        href="#process"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        AI Velocity Pods
                      </a>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label text-xs uppercase tracking-wider text-[#6B7891]">
                        AI &amp; Labs
                      </span>
                      <a
                        href="#solutions"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        AI Automation Solutions
                      </a>
                      <a
                        href="#labs"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        RhinonLabs Labs Products
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenSecurityModal();
                        }}
                        className="text-left text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5 cursor-pointer"
                      >
                        Security &amp; Compliance
                      </button>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label text-xs uppercase tracking-wider text-[#6B7891]">
                        Proof
                      </span>
                      <a
                        href="#work"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        13 Case Studies
                      </a>
                      <a
                        href="#industries"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        Industries Served
                      </a>
                      <a
                        href="#voices"
                        onClick={handleLinkClick}
                        className="text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5"
                      >
                        Client Voices
                      </a>
                    </div>

                    <div className="flex flex-col gap-2">
                      <span className="font-label text-xs uppercase tracking-wider text-[#6B7891]">
                        Connect
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onNavigateContact();
                        }}
                        className="text-left text-sm font-medium text-[#0B0F19] hover:text-[#1C2BFF] py-0.5 cursor-pointer"
                      >
                        Start Project Discussion
                      </button>
                      <a
                        href="mailto:hello@rhinonlabs.com"
                        className="text-sm text-[#4A5670] hover:text-[#1C2BFF]"
                      >
                        hello@rhinonlabs.com
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
      {/* Spacer for the fixed header so the hero starts below it. */}
      <div aria-hidden="true" className="h-20" />
    </>
  );
}
