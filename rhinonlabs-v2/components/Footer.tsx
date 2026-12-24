'use client';

import Link from 'next/link';

import { MessageSquare } from 'lucide-react';
import { STITCH_IMAGES } from '../data/rhinonData';
import { ResilientImage } from './ResilientImage';
import type { MegaMenuConfig } from '@/data/navData';
import { LeadTrigger } from './lead/LeadTrigger';

const FOOTER_LINKS_PER_MENU = 6;
/** Desktop link-grid columns by column count (CMS menus + Company + Trust), so no empty column is left over. */
const LG_COLS: Record<number, string> = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
};

interface FooterProps {
  /** Header menus; the CMS-driven ones (services/solutions/industries) become footer columns. */
  menus?: MegaMenuConfig[];
}

export function Footer({ menus = [] }: FooterProps) {
  const cmsMenus = menus.filter((m) => m.id !== "company");
  return (
    <>
      <footer data-nav-theme="dark" className="relative z-10 bg-[#0B0F19] text-white pt-14 pb-10 border-t border-white/10">
        <div className="max-w-8xl box-content mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-4 flex flex-col gap-3">
              <ResilientImage
                src={STITCH_IMAGES.logoLight}
                alt="Rhinon Labs Logo"
                className="h-8 sm:h-9 w-auto object-contain self-start"
                fallbackTitle="Rhinon Labs"
                fallbackSubtitle=""
                darkFallback
              />
              <h3 className="font-display text-2xl font-bold text-white">Let&apos;s Connect!</h3>
              <div className="flex flex-col gap-1.5 text-sm text-[#A3B8CC]">
                {/* These jumped to #contact, which exists only on the homepage. */}
                <LeadTrigger form="project" cta="footer.idea" className="hover:text-white transition-colors">
                  Have an idea? Let&apos;s talk
                </LeadTrigger>
                <LeadTrigger
                  form="project"
                  cta="footer.workshop"
                  interest="Discovery workshop"
                  className="hover:text-white transition-colors"
                >
                  Validate your roadmap in a Discovery Workshop
                </LeadTrigger>
                <a
                  href="mailto:info@rhinonlabs.com"
                  className="sm:hidden text-[#5B7BFF] hover:underline font-medium"
                >
                  info@rhinonlabs.com
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@rhinonlabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline text-[#5B7BFF] hover:underline font-medium"
                >
                  info@rhinonlabs.com
                </a>
              </div>
            </div>

            <div className="md:col-span-4 md:col-start-9 md:justify-self-end flex flex-col gap-1.5">
              <span className="font-label text-xs uppercase tracking-wider text-[#7D8DA8]">
                Office
              </span>
              <p className="text-sm font-medium text-white">Bengaluru</p>
              <p className="text-sm text-[#A3B8CC]">HSR Layout, Sector 2, Bengaluru, India</p>
              <a href="tel:+918249291789" className="text-sm text-[#5B7BFF] hover:underline">
                +91 82492 91789
              </a>
            </div>
          </div>

          <div className={`grid grid-cols-2 sm:grid-cols-3 ${LG_COLS[cmsMenus.length + 2] ?? 'lg:grid-cols-6'} gap-6 text-sm text-[#A3B8CC]`}>
            {cmsMenus.map((menu) => {
              const links = menu.columns.flatMap((col) => col.items);
              return (
                <div key={menu.id} className="flex flex-col gap-2">
                  <span className="font-display text-sm font-bold text-white mb-1">{menu.label}</span>
                  {links.slice(0, FOOTER_LINKS_PER_MENU).map((item) => (
                    <Link key={item.href} href={item.href} className="hover:text-white">
                      {item.label}
                    </Link>
                  ))}
                  {links.length > FOOTER_LINKS_PER_MENU && (
                    <Link href={menu.viewAllHref} className="text-white hover:underline">
                      View all
                    </Link>
                  )}
                </div>
              );
            })}

            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">Company</span>
              <Link href="/about-us" className="hover:text-white">
                About Rhinon Labs
              </Link>
              <Link href="/company/careers" className="hover:text-white">
                Careers
              </Link>
              <Link href="/how-we-work" className="hover:text-white">
                How We Work
              </Link>
              <Link href="/how-we-work/fixed-scope-development" className="hover:text-white">
                Fixed-Scope Development
              </Link>
              <Link href="/case-studies" className="hover:text-white">
                Case Studies
              </Link>
              <Link href="/blogs" className="hover:text-white">
                Blogs &amp; Insights
              </Link>
              <Link href="/build" className="hover:text-white">
                Build Your MVP
              </Link>
              <Link href="/tools" className="hover:text-white">
                Tools &amp; Calculators
              </Link>
              <Link href="/contact-us" className="hover:text-white">
                Contact Us
              </Link>
              <Link href="/schedule-call" className="hover:text-white">
                Schedule a Call
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">Trust &amp; Compliance</span>
              <Link href="/security-and-compliance" className="hover:text-white">
                Security and Compliance
              </Link>
              <Link href="/hipaa-compliance" className="hover:text-white">
                HIPAA Engineering
              </Link>
              <Link href="/gdpr-compliance" className="hover:text-white">
                GDPR Engineering
              </Link>
              <Link href="/ip-protection" className="hover:text-white">
                IP Protection
              </Link>
              <Link href="/privacy-terms" className="hover:text-white">
                Privacy and Terms
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#7D8DA8]">
            <span>© 2026 Rhinon Labs. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/services" className="hover:text-white">
                All Services
              </Link>
              <Link href="/#faqs" className="hover:text-white">
                FAQs
              </Link>
              <Link href="/privacy-terms" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/privacy-terms" className="hover:text-white">
                Terms and Conditions
              </Link>
              <span>Bengaluru, India</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
