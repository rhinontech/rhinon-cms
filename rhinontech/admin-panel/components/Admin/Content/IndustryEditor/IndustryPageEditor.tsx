"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { StructuredPageEditor, type StructuredPageConfig } from "../PageEditor/StructuredPageEditor";

type Rec = Record<string, any>;

const E = (n: number, o: Rec) => Array.from({ length: n }, () => ({ ...o }));

const SKELETON: Rec = {
  "hero.badges": [{ value: "", label: "" }],
  "hero.pillars": E(3, { title: "", text: "" }),
  answers: E(6, { title: "", text: "" }),
  overview: { title: "", paragraphs: ["", ""] },
  whoUsesIt: { title: "", intro: "", items: E(3, { step: "01", role: "", title: "", text: "", humanNote: "" }) },
  offerings: { title: "", intro: "", items: E(6, { title: "", text: "" }) },
  rulesAndStandards: { title: "", intro: "", rows: E(3, { rule: "", requirement: "", whatWeBuild: "" }) },
  pricing: { title: "", range: "", paragraphs: [""], factors: E(3, { title: "", text: "" }) },
  faqs: E(6, { q: "", a: "" }),
  finalCta: { title: "", text: "", bullets: ["", "", "", ""] },
};

const GROUPS: [string, string[]][] = [
  ["Answers + Overview", ["answers", "overview"]],
  ["Who Uses It + Offerings", ["whoUsesIt", "offerings"]],
  ["Rules & Standards", ["rulesAndStandards"]],
  ["Pricing + FAQs + CTA", ["pricing", "faqs", "finalCta"]],
];

const CONFIG: StructuredPageConfig = {
  resource: "industries",
  label: "Industry",
  apiKey: "industry",
  storage: "sections",
  menuGroups: ["Healthcare", "Commerce & Operations", "Finance & Consumer"],
  heroText: [
    { key: "title", label: "Hero title", rows: 1, required: true },
    { key: "intro", label: "Hero intro", rows: 4, required: true },
    { key: "ctaLabel", label: "CTA button label", rows: 1 },
    { key: "auditNote", label: "Small note under the CTA", rows: 2 },
    { key: "image", label: "Hero image URL (optional)", rows: 1 },
  ],
  heroJson: ["badges", "pillars"],
  skeleton: SKELETON,
  groups: GROUPS,
  slugPlaceholder: "elearning-app-development",
  navPlaceholder: "eLearning App Development",
};

export function IndustryPageEditor({ id }: { id?: string }) {
  return <StructuredPageEditor id={id} config={CONFIG} />;
}
