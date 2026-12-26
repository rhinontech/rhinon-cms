// Rhinon Tech backend — the same Postgres-backed API the admin-panel writes to.
// Content (blogs, case studies) and lead capture all flow through here.
export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.rhinontech.in";

export type BlogBlock =
  | { id: string; type: "paragraph"; html: string }
  | { id: string; type: "image"; url: string; alt?: string; credit?: string }
  | { id: string; type: "video"; url: string; caption?: string }
  | { id: string; type: "youtube"; url: string; caption?: string };

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  contentBlocks?: BlogBlock[];
  faqs?: BlogFaq[];
  category?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  slug: string;
  authorName: string;
  authorRole: string;
  authorAvatar?: string | null;
  coverImage?: string | null;
  tags: string[];
  readTime: string;
  publishedAt: string;
  updatedAt?: string;
}

export interface CaseStudyStat {
  value: string;
  suffix?: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  content?: string | null;
  contentBlocks?: BlogBlock[];
  slug: string;
  client?: string | null;
  industry?: string | null;
  category?: string | null;
  timeline?: string | null;
  liveLink?: string | null;
  date?: string | null;
  result?: string | null;
  quote?: string | null;
  image?: string | null;
  images?: string[];
  stats: CaseStudyStat[];
  displayOrder: number;
  updatedAt?: string;
}

async function getJSON<T>(path: string, revalidate = 300): Promise<T | null> {
  const res = await fetch(`${API_BASE}${path}`, { next: { revalidate, tags: ["content"] },});
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`API request failed with status ${res.status}: ${res.statusText} (${path})`);
  }
  return (await res.json()) as T;
}

/**
 * Hardened blog unwrap:
 * Some older blog rows have contentBlocks stored double-encoded (a JSON string
 * inside the JSONB column), or an array containing stringified block lists
 * followed by appended link blocks.
 * Recursively parse string items until reaching pure block objects, ensuring
 * content is never dropped even if data has nested JSON encoding.
 */
function normalizeBlog<T extends { contentBlocks?: unknown }>(blog: T | null): T | null {
  if (!blog) return blog;

  const unwrapBlocks = (items: unknown): BlogBlock[] => {
    const result: BlogBlock[] = [];

    const processItem = (item: unknown) => {
      let val = item;
      while (typeof val === "string") {
        const trimmed = val.trim();
        try {
          const parsed = JSON.parse(trimmed);
          val = parsed;
        } catch {
          break;
        }
      }

      if (Array.isArray(val)) {
        val.forEach(processItem);
      } else if (val && typeof val === "object") {
        result.push(val as BlogBlock);
      }
    };

    if (Array.isArray(items)) {
      items.forEach(processItem);
    } else {
      processItem(items);
    }

    return result;
  };

  if (blog.contentBlocks != null) {
    const flattened = unwrapBlocks(blog.contentBlocks);
    blog.contentBlocks = flattened.length > 0 ? (flattened as any) : undefined;
  }

  return blog;
}

export interface PaginatedBlogsResponse {
  blogs: Blog[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasMore: boolean;
}

export async function getBlogs(): Promise<Blog[]> {
  const blogs = (await getJSON<Blog[]>("/public/blogs?domain=rhinonlabs")) ?? [];
  return blogs.map((b) => normalizeBlog(b) as Blog);
}

export async function getPaginatedBlogs(page = 1, limit = 9, category?: string): Promise<PaginatedBlogsResponse> {
  const params = new URLSearchParams({
    domain: "rhinonlabs",
    page: String(page),
    limit: String(limit),
  });
  if (category) {
    params.set("category", category);
  }
  const res = await getJSON<PaginatedBlogsResponse>(`/public/blogs?${params.toString()}`);
  if (!res) {
    return { blogs: [], total: 0, page: 1, limit, totalPages: 0, hasMore: false };
  }
  return {
    ...res,
    blogs: res.blogs.map((b) => normalizeBlog(b) as Blog),
  };
}

export async function getBlog(slug: string): Promise<Blog | null> {
  return normalizeBlog(await getJSON<Blog>(`/public/blogs/${encodeURIComponent(slug)}?domain=rhinonlabs`));
}

/** Apexis Pro is the flagship case study: it leads every list, whatever order the CMS returns. */
const FLAGSHIP_CASE_STUDY_SLUG = "apexispro";

/** Moves the flagship to the front. sort() is stable, so the rest keep their order (CMS: displayOrder, then newest first). */
export function flagshipFirst<T extends { slug: string }>(caseStudies: T[]): T[] {
  const isFlagship = (cs: T) => (cs.slug === FLAGSHIP_CASE_STUDY_SLUG ? 1 : 0);
  return [...caseStudies].sort((a, b) => isFlagship(b) - isFlagship(a));
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const caseStudies = (await getJSON<CaseStudy[]>("/public/case-studies", 60)) ?? [];
  return flagshipFirst(caseStudies.map((cs) => normalizeBlog(cs) as CaseStudy));
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  return normalizeBlog(await getJSON<CaseStudy>(`/public/case-studies/${encodeURIComponent(slug)}`));
}

export interface PlatformLeadPayload {
  name: string;
  email: string;
  phone: string;
  website?: string;
  buildTarget?: string;
  budgetRange?: string;
  idealStartDate?: string;
  institutionType?: string;
  annualLeadVolume?: string;
  teamSize?: string;
  message?: string;
  source?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  referrer?: string;
}

export async function createPlatformLead(payload: PlatformLeadPayload): Promise<void> {
  const res = await fetch(`${API_BASE}/public/platform-leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw Object.assign(new Error(errData.message || "Failed to submit lead"), { status: res.status });
  }
}

export interface AvailabilitySlot {
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface AvailabilityResponse {
  date: string;
  timezone: string;
  slots: AvailabilitySlot[];
}

/** Real availability off the shared Rhinon calendar — booked slots come back available:false. */
export async function getScheduleCallAvailability(dateStr: string): Promise<AvailabilityResponse> {
  const res = await fetch(`${API_BASE}/public/schedule-call/availability?date=${encodeURIComponent(dateStr)}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const err = new Error(errData.message || "Could not load available times") as Error & { code?: string };
    err.code = errData.code;
    throw err;
  }
  return res.json();
}

/** Where a lead came from on the site. Every field is optional; the backend ignores what it doesn't know. */
export interface LeadContextPayload {
  /** Form variant id, e.g. "demo". */
  form?: string;
  /** Stable id of the button that opened it, e.g. "home.products.demo". */
  cta?: string;
  ctaLabel?: string;
  /** Page path it was opened on. */
  page?: string;
  interest?: string;
  /** The form's own answers, keyed by their label. */
  details?: Record<string, string>;
}

export interface ScheduleCallPayload extends Omit<PlatformLeadPayload, "source">, LeadContextPayload {
  /** ISO start of the chosen slot. */
  startTime: string;
  timezone: string;
}

export interface ScheduleCallResult {
  ok: boolean;
  /** false when the calendar write failed — the enquiry is saved, but nothing is booked yet. */
  booked: boolean;
  inviteSent: boolean;
  booking: { startTime: string; endTime: string; meetLink: string | null };
}

export async function bookScheduleCall(payload: ScheduleCallPayload): Promise<ScheduleCallResult> {
  const res = await fetch(`${API_BASE}/public/schedule-call`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    const err = new Error(errData.message || "Could not book that time") as Error & { code?: string; status?: number };
    err.code = errData.code;
    err.status = res.status;
    throw err;
  }
  return res.json();
}



export interface LeadFormPayload extends LeadContextPayload {
  name: string;
  /** "+91 98765 43210". Required by the lead forms; the backend accepts phone or email. */
  phone: string;
  email?: string;
  company?: string;
  message?: string;
  /** CRM source, e.g. "Website · Demo request". */
  source: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  referrer?: string;
}

/** A lead-form enquiry. Saved before anything else happens, so closing the modal afterwards loses nothing. */
export async function submitLeadForm(payload: LeadFormPayload): Promise<void> {
  const res = await fetch(`${API_BASE}/public/web-leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw Object.assign(new Error(errData.message || "We couldn't send that. Please try again."), { status: res.status });
  }
}

export interface UnsubscribePayload {
  email: string;
  reason: string;
  /** Signature carried by the link in the email (?t=). Proves the address is the one we mailed. */
  t?: string;
}

export async function submitUnsubscribe(payload: UnsubscribePayload): Promise<{ success: boolean; message?: string }> {
  const res = await fetch(`${API_BASE}/public/unsubscribe`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Failed to unsubscribe. Please try again.");
  }
  return data;
}
