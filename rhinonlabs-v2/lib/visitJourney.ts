/**
 * What kind of page a path is, and what this visit has read so far. Lets reports compare blog,
 * case study, service and industry pages, and shows which article came before an enquiry.
 */

// First matching rule wins. Many service pages live at the root (/ai-consulting-services), so any
// address without a rule of its own is a service page. A new root page that isn't one needs a rule.
const PAGE_TYPES: [RegExp, string][] = [
  [/^\/$/, "home"],
  [/^\/blogs(\/|$)/, "blog"],
  [/^\/case-studies(\/|$)/, "case_study"],
  [/^\/solutions(\/|$)/, "solution"],
  [/^\/(industries|healthcare)(\/|$)/, "industry"],
  [/^\/(tools(\/|$)|ai-cost-calculator$)/, "tool"],
  [/^\/(hire-developers(\/|$)|hire-software-development-team$)/, "hire"],
  [/^\/(technologies|ai-platforms)(\/|$)/, "technology"],
  [/^\/(contact-us|get-a-proposal|schedule-call)$/, "contact"],
  [
    /^\/(about|company|how-we-work|faqs|resources|privacy-terms|gdpr-compliance|hipaa-compliance|ip-protection|security-and-compliance|unsubscribe)(\/|$)/,
    "company",
  ],
];

const ARTICLE = /^\/(blogs|case-studies)\/(?!category\/)[^/]+$/;
const KEY = "rl_journey";

interface Journey {
  /** Pages opened, counting a return to an earlier page. */
  pages: number;
  /** The page open now. */
  current?: string;
  /** Last blog post or case study opened, including the current page. */
  article?: string;
}

function read(): Journey {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(KEY) ?? "null") as Journey | null;
    if (saved && typeof saved.pages === "number") return saved;
  } catch {
    /* storage blocked */
  }
  return { pages: 0 };
}

export function pageType(path: string): string {
  const clean = path.replace(/\/+$/, "") || "/";
  return PAGE_TYPES.find(([pattern]) => pattern.test(clean))?.[1] ?? "service";
}

/** Call once per page opened. A reload doesn't count again. Only the path is kept. */
export function recordPage(path: string): void {
  const journey = read();
  if (journey.current === path) return;
  const next: Journey = { pages: journey.pages + 1, current: path, article: ARTICLE.test(path) ? path : journey.article };
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: events still carry the page type */
  }
}

/** Added to every Analytics event. */
export function journeyParams() {
  const { pages, article } = read();
  return { page_type: pageType(window.location.pathname), last_content: article, pages_viewed: pages || 1 };
}

/** The same, worded for the CRM. Not for call bookings: their details also go in the visitor's invite. */
export function journeyDetails(): Record<string, string> {
  const { pages, article } = read();
  return { "Pages viewed": String(pages || 1), ...(article ? { "Last read": article } : {}) };
}
