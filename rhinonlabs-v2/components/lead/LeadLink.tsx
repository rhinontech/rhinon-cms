import Link from 'next/link';
import type { ReactNode } from 'react';
import type { LeadContext, LeadFormId } from '@/lib/leadForms';
import { LeadTrigger } from './LeadTrigger';

const OWN_HOST = /(^|\.)rhinonlabs\.com$/i;

/**
 * What a link to one of our own pages stands for: the booking page means the scheduler, the
 * contact page means a lead form, and anything else is just a link (null). Relative links count
 * as ours; so do absolute ones to rhinonlabs.com or to `origin` (the current site, in the browser).
 */
export function leadRouteFor(href: string, origin?: string): 'schedule' | 'contact' | null {
  let url: URL;
  try {
    url = new URL(href, origin ?? 'https://www.rhinonlabs.com');
  } catch {
    return null;
  }
  if (!OWN_HOST.test(url.hostname) && url.origin !== origin) return null;
  const path = url.pathname.replace(/\/+$/, '') || '/';
  if (path === '/schedule-call' || path === '/book-a-discovery-call') return 'schedule';
  if (path === '/contact-us') return 'contact';
  return null;
}

type LeadLinkProps = Omit<LeadContext, 'ctaLabel'> & {
  href: string;
  /** The form a contact link opens. Booking links always open the scheduler. */
  form?: LeadFormId;
  ctaLabel?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Drop-in for next/link where the href comes from data: a link to the booking page opens the
 * scheduler, a link to the contact page opens a lead form, and any other link stays a link.
 */
export function LeadLink({ href, form = 'project', className, children, ...context }: LeadLinkProps) {
  const route = leadRouteFor(href);
  if (!route) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <LeadTrigger schedule={route === 'schedule'} form={form} href={href} className={className} {...context}>
      {children}
    </LeadTrigger>
  );
}
