export type IndustryPageData = {
  slug: string;
  status: "draft" | "published";
  nav: string;
  seo: { metaTitle?: string; metaDesc?: string; ogImage?: string };
  hero: {
    title: string;
    intro: string;
    ctaLabel: string;
    auditNote?: string;
    image?: string;
    badges?: { value: string; label: string }[];
    pillars?: { title: string; text: string }[];
  };
  answers?: { title: string; text: string }[];
  overview?: { title: string; paragraphs: string[] };
  whoUsesIt?: {
    title: string;
    intro?: string;
    items: { step: string; role: string; title: string; text: string; humanNote?: string }[];
  };
  offerings?: {
    title: string;
    intro?: string;
    items: { title: string; text: string }[];
  };
  rulesAndStandards?: {
    title: string;
    intro?: string;
    rows: { rule: string; requirement: string; whatWeBuild: string }[];
  };
  pricing?: {
    title: string;
    range?: string;
    paragraphs: string[];
    factors?: { title: string; text: string }[];
  };
  faqs?: { q: string; a: string }[];
  finalCta?: { title: string; text?: string; bullets: string[] };
};
