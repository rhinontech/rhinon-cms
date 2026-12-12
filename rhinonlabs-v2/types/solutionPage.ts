/* eslint-disable @typescript-eslint/no-explicit-any */
export type SolutionCategory = "solutions" | "healthcare" | "ai-ml" | "ai-platforms" | "hire-developers" | "technologies" | "regional";

export type SolutionPageData = {
  slug: string;
  category: SolutionCategory;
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
  proof?: { name: string; value: string; label: string }[];
  answersTitle?: string;
  answers?: { title: string; text: string }[];
  overview?: { title: string; paragraphs: string[]; callout?: { text: string; cta: string } };
  tracks?: {
    title: string;
    intro?: string;
    items: { label: string; title: string; problem: string; bullets: string[]; success: string; cta?: string }[];
  };
  beforeAfter?: {
    title: string;
    intro?: string;
    withLabel?: string;
    rows: { step: string; today: string; withUs: string }[];
  };
  howItWorks?: { title: string; intro?: string; steps: { label: string; title: string; bullets: string[] }[] };
  workflows?: {
    title: string;
    intro?: string;
    items: { tag?: string; title: string; software: string; team: string; watch: string }[];
  };
  capabilities?: {
    title: string;
    intro?: string;
    items: { title: string; text: string; linkLabel?: string; linkHref?: string }[];
    banner?: { text: string; cta: string };
  };
  caseStudies?: { tag: string; title: string; problem: string; built: string; human: string; url?: string; image?: string }[];
  delivery?: { title: string; intro?: string; stages: { title: string; text: string; deliverable?: string }[] };
  compliance?: {
    title: string;
    intro?: string;
    cards: { title: string; text: string }[];
    wontDo?: { title?: string; items: string[] };
    cta?: string;
  };
  integrity?: { title: string; intro?: string; columns: { heading: string; bullets: string[] }[] };
  options?: {
    title: string;
    intro?: string;
    note?: string;
    items: { tag: string; title: string; when: string; adds: string; watch: string; best: string }[];
  };
  pricing?: {
    title: string;
    range?: string;
    paragraphs: string[];
    factors?: { title: string; text: string }[];
    cta?: { text: string; label: string };
  };
  integrations?: { title: string; intro?: string; items: { title: string; text: string }[] };
  models?: { title: string; text: string; bestFor: string; featured?: boolean }[];
  related?: { title: string; text: string; href: string }[];
  faqs?: { q: string; a: string }[];
  finalCta?: { title: string; text?: string; bullets: string[] };
};
