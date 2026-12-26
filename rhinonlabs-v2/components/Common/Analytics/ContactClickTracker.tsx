"use client";

import { useEffect } from "react";
import { trackContactClick } from "@/lib/analytics-events";

const METHODS: [RegExp, "whatsapp" | "phone" | "email"][] = [
  [/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i, "whatsapp"],
  [/^tel:/i, "phone"],
  [/^mailto:/i, "email"],
];

/** Counts clicks on every WhatsApp, phone and email link, so new links need no code of their own. */
export function ContactClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      const method = link && METHODS.find(([pattern]) => pattern.test(link.href))?.[1];
      if (!method) return;
      const area = link.closest('[role="dialog"], header, footer, form');
      trackContactClick(method, area ? area.getAttribute("role") ?? area.tagName.toLowerCase() : "page");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
