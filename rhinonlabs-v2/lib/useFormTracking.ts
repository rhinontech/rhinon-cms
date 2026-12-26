"use client";

import { useEffect, useMemo, useRef } from "react";
import { trackGAEvent } from "@/lib/analytics-events";
import { pageType } from "@/lib/visitJourney";

/** Why a request failed, as a short code. Never the server's message, which could repeat what was typed. */
function failureType(err: unknown): string {
  const e = err as { code?: unknown; status?: unknown } | null;
  if (typeof e?.code === "string") return e.code.toLowerCase();
  if (typeof e?.status === "number") return `http_${e.status}`;
  return err instanceof TypeError ? "network" : "unknown";
}

/**
 * Reports how far visitors get in a form: started, stopped by an error, failed to send, or left
 * unfinished. Only field names are sent, never what was typed. A sent form is reported by
 * trackGenerateLead.
 */
export function useFormTracking(form: string, cta?: string) {
  const state = useRef({ started: false, left: false, last: "", invalid: false, page: "" });

  useEffect(() => {
    const s = state.current;
    const leave = () => {
      if (!s.started || s.left) return;
      s.left = true;
      trackGAEvent("lead_form_abandon", {
        form,
        cta_id: cta,
        last_field: s.last,
        // By now the address bar may already show the next page, so name the one the form was on.
        page_type: pageType(s.page),
        page_location: window.location.origin + s.page,
        transport_type: "beacon",
      });
    };
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [form, cta]);

  return useMemo(
    () => ({
      /** The visitor filled in or changed a field. The first one counts as the start. */
      use(field: string) {
        const s = state.current;
        s.last = field;
        if (s.started) return;
        s.started = true;
        s.page = window.location.pathname;
        trackGAEvent("lead_form_start", { form, cta_id: cta });
      },
      /** A field stopped the form. The browser reports every bad field at once; only the first counts. */
      invalid(field: string) {
        const s = state.current;
        if (s.invalid) return;
        s.invalid = true;
        window.setTimeout(() => (s.invalid = false), 0);
        trackGAEvent("lead_form_error", { form, cta_id: cta, error_field: field });
      },
      /** The request was refused or never arrived. */
      failed(err: unknown) {
        trackGAEvent("lead_form_failed", { form, cta_id: cta, error_type: failureType(err) });
      },
      /** Sent, so leaving now isn't giving up. */
      sent() {
        Object.assign(state.current, { started: false, left: false, last: "" });
      },
    }),
    [form, cta]
  );
}
