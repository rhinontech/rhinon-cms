"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { StructuredPageEditor, type StructuredPageConfig } from "../PageEditor/StructuredPageEditor";

type Rec = Record<string, any>;

const E = (n: number, o: Rec) => Array.from({ length: n }, () => ({ ...o }));

// Service blocks are top-level columns on service_pages (see backend
// models/ServicePage.ts); arrays default to [] there, objects to null.
const SKELETON: Rec = {
  "hero.badges": [{ value: "", label: "" }],
  "hero.pillars": E(3, { title: "", text: "" }),
  metrics: [{ project: "", value: "", label: "", logo: "" }],
  answers: E(6, { title: "", text: "" }),
  overview: { title: "", paragraphs: ["", ""] },
  workflow: { title: "", steps: E(4, { title: "", text: "" }), banner: { text: "", cta: "Schedule 30-Min Call" } },
  offerings: { title: "", items: E(6, { title: "", text: "" }) },
  edge: { title: "", items: E(4, { title: "", text: "" }) },
  pilot: { title: "", columns: [{ heading: "", items: ["", ""] }], cta: "Start a Pilot" },
  how: E(4, { title: "", text: "" }),
  process: E(5, { title: "", text: "", deliverable: "" }),
  tech: E(6, { name: "", icon: "" }),
  afterLaunch: { watch: ["", ""], ship: ["", ""] },
  industries: ["", ""],
  matrix: { title: "", columns: ["Feature", "MVP", "Enterprise"], rows: [["", "", ""]] },
  pricing: { title: "", range: "", intro: "", factors: E(3, { title: "", text: "" }) },
  models: E(3, { title: "", text: "", bestFor: "", featured: false }),
  faqs: E(6, { q: "", a: "" }),
  relatedSlugs: ["", ""],
};

const GROUPS: [string, string[]][] = [
  ["Metrics & answers", ["metrics", "answers"]],
  ["Overview & workflow", ["overview", "workflow"]],
  ["Offerings & edge", ["offerings", "edge"]],
  ["Discovery / pilot", ["pilot"]],
  ["Process & tech", ["how", "process", "tech", "afterLaunch"]],
  ["Industries & matrix", ["industries", "matrix"]],
  ["Pricing & models", ["pricing", "models"]],
  ["FAQs & related", ["faqs", "relatedSlugs"]],
];

const CONFIG: StructuredPageConfig = {
  resource: "services",
  label: "Service",
  apiKey: "service",
  categories: [{ value: "services", label: "Services" }, { value: "ai-ml", label: "AI / ML" }],
  storage: "root",
  menuGroups: ["Category Landing Pages", "AI Development", "Product Engineering", "AI, Internal Systems & Support"],
  heroText: [
    { key: "title", label: "Hero title", rows: 1, required: true },
    { key: "intro", label: "Hero intro", rows: 4, required: true },
    { key: "ctaLabel", label: "CTA button label", rows: 1 },
    { key: "ndaNote", label: "Small note under the CTA", rows: 2 },
    { key: "image", label: "Hero image URL (optional)", rows: 1 },
  ],
  heroJson: ["badges", "pillars"],
  skeleton: SKELETON,
  groups: GROUPS,
  slugPlaceholder: "web-application-development",
  navPlaceholder: "Web Application Development",
};

export function ServicePageEditor({ id }: { id?: string }) {
  return <StructuredPageEditor id={id} config={CONFIG} />;
}
