// lib/analytics-events.ts
// GA4 Conversion & Event Tracking Helpers for Rhinon Labs (Audit H-08)

import { isLiveSite } from "@/lib/liveSite";
import { journeyParams } from "@/lib/visitJourney";

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
    /** Events fired before Google's tag was ready; GoogleAnalytics sends them once it is. */
    gaQueue?: [string, Record<string, unknown>][];
  }
}

/**
 * Send an event to GA4 via gtag, with the kind of page it happened on and what the visit has read. On the live site, events fired before gtag is ready wait for it.
 */
export function trackGAEvent(eventName: string, extra: Record<string, any> = {}) {
  if (typeof window === "undefined") return;
  const params = { ...journeyParams(), ...extra };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  } else if (isLiveSite()) {
    (window.gaQueue ??= []).push([eventName, params]);
  }
}

/**
 * Fires when an enquiry reaches the CRM (Primary Conversion Key Event). Uses the same cta_id and
 * form names as cta_click, so reports can follow a button through to an enquiry.
 */
export function trackGenerateLead(params: {
  lead_type: "call_booked" | "contact_submitted" | "idea_submitted" | "tool_lead" | "lead_form";
  form: string;
  cta?: string;
}) {
  trackGAEvent("generate_lead", {
    event_category: "Leads",
    event_label: params.lead_type,
    lead_type: params.lead_type,
    form: params.form,
    cta_id: params.cta,
    ...firstTouchParams(),
  });
}

/**
 * Fires when a visitor clicks any lead button: which button, which form it opens, on which page.
 * With generate_lead's `cta`, this shows which buttons actually turn into enquiries.
 */
export function trackCtaClick(params: { cta: string; label?: string; form: string; page: string }) {
  trackGAEvent("cta_click", {
    event_category: "Leads",
    event_label: params.cta,
    cta_id: params.cta,
    cta_label: params.label,
    form: params.form,
    page_path: params.page,
  });
}

/**
 * Fires when a lead form modal opens (KPI: opened vs submitted, per form).
 */
export function trackLeadFormOpen(params: { form: string; cta: string }) {
  trackGAEvent("lead_modal_open", {
    event_category: "Leads",
    event_label: params.form,
    form: params.form,
    cta_id: params.cta,
  });
}

/**
 * Fires when a visitor opens the booking form or modal (KPI: Open vs Completed conversion rate)
 */
export function trackBookCallOpen(location?: string) {
  trackGAEvent("book_call_open", {
    event_category: "Engagement",
    event_label: location || "modal",
  });
}

/**
 * Fires on every WhatsApp, phone and email link click (see ContactClickTracker)
 */
export function trackContactClick(method: "whatsapp" | "phone" | "email", location: string) {
  trackGAEvent("contact_click", {
    event_category: "Contact",
    contact_method: method,
    link_location: location,
  });
}

/**
 * Fires when one of the homepage's own pop-ups opens
 */
export function trackPopupOpen(popup: "estimator" | "case_study" | "testimonial" | "security", item?: string) {
  trackGAEvent("popup_open", { event_category: "Engagement", event_label: item, popup });
}

/**
 * Fires when a calculator shows a result. The numbers entered are not sent.
 */
export function trackCalculatorUse(tool: string) {
  trackGAEvent("calculator_use", { event_category: "Tools", tool });
}

/**
 * Fires when a user completes a free interactive tool
 */
export function trackToolComplete(toolName: string, extra?: Record<string, any>) {
  trackGAEvent("tool_complete", {
    event_category: "Tools",
    event_label: toolName,
    tool: toolName,
    ...extra,
  });
}

type Touch = Record<string, string | undefined>;
const FIRST_TOUCH_KEY = "rl_first_touch";

function currentTouch(): Touch {
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get("utm_source") || undefined,
    utmMedium: params.get("utm_medium") || undefined,
    utmCampaign: params.get("utm_campaign") || undefined,
    utmTerm: params.get("utm_term") || undefined,
    utmContent: params.get("utm_content") || undefined,
    referrer: document.referrer || undefined,
    landingPath: window.location.pathname,
  };
}

/**
 * How this visit began: campaign tags, referrer and first page. Kept for the tab's session, because
 * the address bar loses the tags as soon as the visitor opens a second page. A new campaign link
 * replaces it.
 */
export function getUtmParams(): Touch {
  if (typeof window === "undefined") return {};
  try {
    const now = currentTouch();
    try {
      const saved = window.sessionStorage.getItem(FIRST_TOUCH_KEY);
      if (saved && !now.utmSource) return JSON.parse(saved) as Touch;
      window.sessionStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(now));
    } catch {
      /* storage blocked: fall back to what this page knows */
    }
    return now;
  } catch {
    return {};
  }
}

/** The visit's origin for GA4. Campaign tags holding an email address are dropped. */
function firstTouchParams(): Record<string, string | undefined> {
  const touch = getUtmParams();
  const safe = (value?: string) => (value && !value.includes("@") ? value.slice(0, 100) : undefined);
  let site: string | undefined;
  try {
    const host = touch.referrer ? new URL(touch.referrer).hostname : "";
    if (host && host !== window.location.hostname) site = host;
  } catch {
    /* not a web address */
  }
  return {
    first_source: safe(touch.utmSource) ?? site ?? "direct",
    first_medium: safe(touch.utmMedium),
    first_campaign: safe(touch.utmCampaign),
    first_page: touch.landingPath,
  };
}
