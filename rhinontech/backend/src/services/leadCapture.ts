import { Op, col, fn, where } from "sequelize";
import { Lead } from "../models";
import { normalizeEmail } from "../utils/email";

export function str(v: unknown, max = 500): string | null {
  const s = (v ?? "").toString().trim();
  return s === "" ? null : s.slice(0, max);
}

/** Digits only, so "+91 98765-43210" and "919876543210" compare equal. Null when too short to be a number. */
export function phoneDigits(v: string | null | undefined): string | null {
  const digits = (v ?? "").replace(/\D/g, "");
  return digits.length >= 7 ? digits : null;
}

/** A phone number a person could plausibly have given: 7–15 digits, the E.164 range. */
export function isPlausiblePhone(v: string | null | undefined): boolean {
  const digits = (v ?? "").replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

/**
 * The lead a public enquiry belongs to. Email first, since it is unique per workspace. Website
 * forms also take phone-only enquiries, so failing that, the phone number: compared on its last
 * ten digits, which matches the same number written with or without a country code.
 */
export async function findLeadByContact(email: string | null, phone: string | null): Promise<Lead | null> {
  if (email) {
    const byEmail = await Lead.findOne({ where: { email } });
    if (byEmail) return byEmail;
  }
  const digits = phoneDigits(phone);
  if (!digits) return null;
  const lastTen = digits.slice(-10);
  return Lead.findOne({
    where: {
      [Op.and]: [
        where(fn("right", fn("regexp_replace", col("phone"), "[^0-9]", "", "g"), 10), lastTen),
        // With an address in hand, only an email-less lead can be this person: anyone else
        // with the number already has an address of their own.
        ...(email ? [{ email: { [Op.is]: null } }] : []),
      ],
    } as any,
    order: [["createdAt", "ASC"]],
  });
}

/**
 * What a lead form says about where it was opened. The site sends this with every enquiry so
 * the team can see which button, on which page, about which product, without asking.
 * Clients that predate it send none of it, and every field is optional.
 */
export interface LeadFormContext {
  /** Which form variant: "demo", "nda", "estimate"… */
  form: string | null;
  /** The button's stable id, e.g. "home.products.demo". */
  cta: string | null;
  /** The button's visible label. */
  ctaLabel: string | null;
  /** The page path it was clicked on. */
  page: string | null;
  /** The product, service or solution the visitor was looking at. */
  interest: string | null;
  /** The form's own answers (team size, budget, best time to call…), by label. */
  details: Record<string, string> | null;
}

export function parseLeadFormContext(b: Record<string, unknown>): LeadFormContext {
  return {
    form: str(b.form, 40),
    cta: str(b.cta, 120),
    ctaLabel: str(b.ctaLabel, 160),
    page: str(b.page, 300),
    interest: str(b.interest, 200),
    details: cleanDetails(b.details),
  };
}

/** At most 12 string answers; anything nested or empty is dropped. */
function cleanDetails(v: unknown): Record<string, string> | null {
  if (!v || typeof v !== "object" || Array.isArray(v)) return null;
  const out: Record<string, string> = {};
  for (const [k, val] of Object.entries(v as Record<string, unknown>).slice(0, 12)) {
    if (val !== null && typeof val === "object") continue;
    const key = str(k, 60);
    const value = str(val, 1000);
    if (key && value) out[key] = value;
  }
  return Object.keys(out).length ? out : null;
}

export function hasLeadFormContext(c: LeadFormContext): boolean {
  return Boolean(c.form || c.cta || c.ctaLabel || c.page || c.interest || c.details);
}

/**
 * One line for notes: `Interest: X · Team size: Y · From "Book a demo" on /`. Pass
 * `{ origin: false }` for text the visitor sees too (a calendar invite), which has no
 * business naming our buttons and pages.
 */
export function describeLeadFormContext(c: LeadFormContext, opts: { origin?: boolean } = {}): string {
  const parts = [
    c.interest && `Interest: ${c.interest}`,
    ...Object.entries(c.details || {}).map(([k, v]) => `${k}: ${v}`),
  ];
  const origin = [c.ctaLabel && `"${c.ctaLabel}"`, c.page && `on ${c.page}`].filter(Boolean).join(" ");
  if (origin && opts.origin !== false) parts.push(`From ${origin}`);
  return parts.filter(Boolean).join(" · ");
}

/** Rows for the team's new-lead email. */
export function leadFormContextRows(c: LeadFormContext): Array<[string, string | null]> {
  if (!hasLeadFormContext(c)) return [];
  return [
    ["Form", c.form],
    ["Interest", c.interest],
    ["Button", c.ctaLabel ? `${c.ctaLabel}${c.cta ? ` (${c.cta})` : ""}` : c.cta],
    ["Page", c.page],
    ...Object.entries(c.details || {}),
  ];
}

export interface LeadCaptureInput {
  name: string;
  /** Null for a phone-only enquiry. */
  email: string | null;
  company?: string | null;
  phone?: string | null;
  website?: string | null;
  industry?: string | null;
  source: string;
  summary?: string | null;
  raw?: Record<string, unknown> | null;
  /** The brand whose form captured it; unset leaves the row unbranded. */
  siteId?: string | null;
}

/**
 * Mirrors the dedupe rules in POST /public/platform-leads: `Lead.email` is unique, so a repeat
 * enquiry appends to notes and merges only the fields actually supplied, instead of failing the
 * insert or wiping earlier data.
 */
export async function findOrMergeLead(input: LeadCaptureInput): Promise<Lead> {
  // Website forms are the other way addresses get into `leads`, so they get the
  // same hygiene as CSV imports — a stray trailing dot or space here would only
  // surface much later, as an undeliverable address mid-campaign.
  const email = input.email ? normalizeEmail(input.email) ?? input.email.toLowerCase() : null;
  const existing = await findLeadByContact(email, input.phone ?? null);

  if (existing) {
    const stamp = new Date().toISOString().slice(0, 16).replace("T", " ");
    const notes = [existing.notes, `[${stamp}] ${input.source} enquiry: ${input.summary || "(no details)"}`]
      .filter(Boolean)
      .join("\n");
    const rawProvided = Object.fromEntries(Object.entries(input.raw || {}).filter(([, v]) => v != null));
    await existing.update({
      notes,
      // A lead first captured from a phone-only form picks up the address once they give one.
      email: existing.email || email || undefined,
      phone: existing.phone || input.phone || undefined,
      website: existing.website || input.website || undefined,
      raw: { ...(existing.raw || {}), ...rawProvided },
    });
    return existing;
  }

  return Lead.create({
    name: input.name,
    email,
    company: input.company || "Platform Lead",
    phone: input.phone,
    website: input.website,
    industry: input.industry,
    notes: input.summary || null,
    source: input.source,
    status: "New",
    raw: input.raw,
    ...(input.siteId ? { siteId: input.siteId } : {}),
  } as any);
}
