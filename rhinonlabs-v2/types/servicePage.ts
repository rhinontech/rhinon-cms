// ONE schema for every service / solution / industry / healthcare / ai-platform page.
// Admin saves one record of this shape. Any field left empty => that section is hidden.

export type ServiceCategory = "services" | "ai-ml";

export type Titled = { title: string; text: string };

export type ServicePageData = {
  slug: string;                       // e.g. "web-application-development"
  category: ServiceCategory;          // decides URL: /{category}/{slug} (ai-ml => /{slug})
  status: "draft" | "published";
  nav: string;                        // short name for breadcrumb + related links
  seo: { metaTitle: string; metaDesc: string; ogImage?: string };

  hero: {
    title: string;
    intro: string;
    ctaLabel: string;
    image?: string;                   // empty => built-in dashboard mockup
    images?: (string | { src: string; name?: string; caption?: string })[];  // 2+ => replace the concept collage, 1 => shown like image
    ndaNote?: string;
    badges?: { value: string; label: string }[];   // "4.9" "on Clutch"
    pillars?: Titled[];                                // exactly 3 recommended
  };

  metrics?: { project: string; value: string; label: string; logo?: string }[];   // 5 cards
  answers?: Titled[];                                                             // 6 blocks
  overview?: { title: string; paragraphs: string[] };
  workflow?: { title: string; steps: Titled[]; banner?: { text: string; cta: string } };
  offerings?: { title: string; items: Titled[] };                                 // 6 cards
  edge?: { title: string; items: Titled[] };                                      // 6 points
  pilot?: { title: string; columns: { heading: string; items: string[] }[]; cta: string };
  how?: Titled[];                                                                 // 4 steps (falls back to shared default)
  process?: { title: string; text: string; deliverable: string }[];               // 5 stages
  tech?: { name: string; icon?: string }[];
  afterLaunch?: { watch: string[]; ship: string[] };                              // falls back to shared default
  industries?: string[];
  matrix?: { title: string; columns: string[]; rows: string[][] };
  pricing?: { title: string; range?: string; intro?: string; factors: Titled[] };
  models?: { title: string; text: string; bestFor: string; featured?: boolean }[];
  faqs?: { q: string; a: string }[];
  relatedSlugs?: string[];                                                        // other services to cross-link
};

// Managed once in admin, reused on every page.
export type SharedData = {
  founder: { name: string; role: string; photo?: string; linkedin?: string; bio?: string };
  trustBadges: string[];
  defaultHow: Titled[];
  defaultAfterLaunch: { watch: string[]; ship: string[] };
  offices: { city: string; address: string; phone: string; email: string }[];
  contact: { email: string; phone: string; whatsapp: string };
  // Pre-filtered by the API for this service slug (project.services includes slug):
  projects: {
    title: string; category: string; description?: string; image?: string; url?: string; live?: boolean;
    client?: string; liveLink?: string; timeline?: string;
    stats: { value: string; label: string }[]; tags: string[];
  }[];
  testimonials: {
    name: string; role: string; photo?: string; quote: string;
    referenceUrl?: string; projectUrl?: string; videoUrl?: string;
    company?: string; companyLogo?: string; linkedinUrl?: string; videoThumb?: string; rating?: number;
  }[];
  related: { slug: string; href: string; title: string }[];
  /** Site-wide template blocks from admin: heroConcepts, heroBackgrounds, defaultModels. */
  blocks?: Record<string, unknown>;
};
