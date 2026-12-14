"use client";

import { useEffect } from "react";

const INTERACTIONS = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
/** Upper bound on the wait for a visitor who reads without touching anything. */
const IDLE_FALLBACK_MS = 6000;

/**
 * Set once the widget has been requested, for the life of the page. Module scope on purpose: a
 * client-side navigation can remount this component, and the widget must start only once.
 */
let widgetRequested = false;

/*
 * Starts the Rhinon chat widget in the browser, once per page load, but only after the first
 * interaction or a few idle seconds. Loaded at hydration it competed with the hero for bandwidth
 * and the main thread (about 250 KB of script plus its API calls) on every page view.
 * Same approach as rhinontech-site/components/RhinonChat.tsx.
 */
export default function RhinonChatLoader() {
  useEffect(() => {
    if (widgetRequested || document.querySelector("chat-bot")) return;

    const cleanup = () => {
      INTERACTIONS.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
    };
    const start = () => {
      if (widgetRequested) return;
      widgetRequested = true;
      cleanup();
      // Imported here so it never runs during server rendering.
      import("@rhinon/chat")
        .then(({ default: RhinonChat }) => {
          RhinonChat({ app_id: "3TGBGW", api_url: "https://api.rhinontech.in/widget" });
        })
        .catch(() => {
          // Let a later mount try again if the chunk failed to load.
          widgetRequested = false;
        });
    };

    INTERACTIONS.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 2000 });
      else start();
    }, IDLE_FALLBACK_MS);

    return cleanup;
  }, []);

  return null;
}
