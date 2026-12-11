import type { Response } from "express";

// Shared by the services / solutions / industries routers that back the
// Rhinon Labs marketing site.

/** Copy only whitelisted keys from a request body, so callers can't set id, timestamps, etc. */
export function pickFields(body: unknown, allowed: readonly string[]): Record<string, unknown> {
  const src = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const out: Record<string, unknown> = {};
  for (const key of allowed) {
    if (src[key] !== undefined) out[key] = src[key];
  }
  return out;
}

/** Log the real error server-side; send the client a fixed message with no internals. */
export function sendError(res: Response, status: number, message: string, err: unknown): void {
  console.error(`[content-pages] ${message}:`, err instanceof Error ? err.message : err);
  if (!res.headersSent) res.status(status).json({ error: message });
}

export const SERVICE_PAGE_FIELDS = [
  "slug", "category", "status", "nav", "menuGroup", "seo", "hero", "metrics", "answers", "overview",
  "workflow", "offerings", "edge", "pilot", "how", "process", "tech", "afterLaunch",
  "industries", "matrix", "pricing", "models", "faqs", "relatedSlugs",
] as const;

export const SERVICE_SETTINGS_FIELDS = [
  "founder", "trustBadges", "defaultHow", "defaultAfterLaunch", "offices", "contact",
] as const;

export const SERVICE_PROJECT_FIELDS = [
  "title", "category", "description", "image", "url", "live", "stats", "tags", "services",
] as const;

export const SERVICE_TESTIMONIAL_FIELDS = [
  "name", "role", "photo", "quote", "referenceUrl", "projectUrl", "videoUrl", "services",
] as const;

/** Used when no ServiceSettings row exists yet. Single source for all three routers. */
export const DEFAULT_SHARED_SETTINGS = {
  founder: {
    name: "Prabhat Patra",
    role: "Founder @ Rhinon Labs",
    photo: "/images/photos/founder.jfif",
    linkedin: "https://www.linkedin.com/in/prabhatpatra/",
    bio: "Founder & Product Builder at Rhinon Labs and Rhinon Tech.",
  },
  trustBadges: ["HIPAA Ready", "GDPR Compliant", "NDA First", "100% IP Ownership"],
  defaultHow: [
    { title: "Discovery & Scope", text: "We map your workflows, architecture, and fixed timeline in 48 hours." },
    { title: "Design & Prototype", text: "Interactive Figma flows and system architecture signed off before coding." },
    { title: "Sprint Delivery", text: "Weekly production demos with CI/CD, automated tests, and clean code." },
    { title: "Launch & Scale", text: "Zero-downtime deployment, monitoring, and dedicated post-launch support." },
  ],
  defaultAfterLaunch: {
    watch: ["99.9% uptime SLA monitoring", "Real-time error & latency alerts", "Security & dependency patching"],
    ship: ["Bi-weekly feature iterations", "Performance & query optimization", "New AI workflow integrations"],
  },
  offices: [
    { city: "Bengaluru", address: "HSR Layout, Sector 2, Bengaluru, India", phone: "+91 82492 91789", email: "hello@rhinonlabs.com" },
    { city: "Dover", address: "8 The Green, Dover, DE 19901, USA", phone: "+1 (415) 890-4210", email: "hello@rhinonlabs.com" },
  ],
  contact: {
    email: "hello@rhinonlabs.com",
    phone: "+91 82492 91789",
    whatsapp: "918249291789",
  },
};
