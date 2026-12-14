"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { StructuredPageEditor, type StructuredPageConfig } from "../PageEditor/StructuredPageEditor";

type Rec = Record<string, any>;

const E = (n: number, o: Rec) => Array.from({ length: n }, () => ({ ...o }));

const SKELETON: Rec = {
  "hero.badges": [{ value: "", label: "" }],
  "hero.pillars": E(3, { title: "", text: "" }),
  proof: E(5, { name: "", value: "", label: "" }),
  answersTitle: "",
  answers: E(6, { title: "", text: "" }),
  overview: { title: "", paragraphs: ["", ""], callout: { text: "", cta: "" } },
  tracks: { title: "", intro: "", items: E(2, { label: "Track 01", title: "", problem: "", bullets: ["", ""], success: "", cta: "" }) },
  beforeAfter: { title: "", intro: "", withLabel: "", rows: E(5, { step: "", today: "", withUs: "" }) },
  howItWorks: { title: "", intro: "", steps: E(4, { label: "Step 01", title: "", bullets: ["", ""] }) },
  workflows: { title: "", intro: "", items: [{ tag: "", title: "", software: "", team: "", watch: "" }] },
  capabilities: { title: "", intro: "", items: E(6, { title: "", text: "", linkLabel: "", linkHref: "" }), banner: { text: "", cta: "" } },
  caseStudies: [{ tag: "", title: "", problem: "", built: "", human: "", url: "", image: "" }],
  delivery: { title: "", intro: "", stages: E(5, { title: "", text: "", deliverable: "" }) },
  compliance: { title: "", intro: "", cards: E(4, { title: "", text: "" }), wontDo: { title: "What we will not do", items: ["", ""] }, cta: "" },
  integrity: { title: "", intro: "", columns: E(4, { heading: "", bullets: ["", "", "", ""] }) },
  options: { title: "", intro: "", note: "", items: E(3, { tag: "", title: "", when: "", adds: "", watch: "", best: "" }) },
  pricing: { title: "", range: "", paragraphs: [""], factors: E(3, { title: "", text: "" }), cta: { text: "", label: "" } },
  integrations: { title: "", intro: "", items: E(8, { title: "", text: "" }) },
  models: E(3, { title: "", text: "", bestFor: "", featured: false }),
  related: E(3, { title: "", text: "", href: "" }),
  faqs: E(12, { q: "", a: "" }),
  finalCta: { title: "", text: "", bullets: ["", "", "", ""] },
};

const GROUPS: [string, string[]][] = [
  ["Proof + Answers + Overview", ["proof", "answersTitle", "answers", "overview"]],
  ["Tracks + Before/After", ["tracks", "beforeAfter"]],
  ["How it works + Workflows", ["howItWorks", "workflows"]],
  ["Capabilities + Case studies", ["capabilities", "caseStudies"]],
  ["Delivery + Compliance + Safety", ["delivery", "compliance", "integrity"]],
  ["Options + Pricing + Integrations", ["options", "pricing", "integrations"]],
  ["Models + Related + FAQs + CTA", ["models", "related", "faqs", "finalCta"]],
];

const CONFIG: StructuredPageConfig = {
  resource: "solutions",
  label: "Solution",
  apiKey: "solution",
  categories: [
    { value: "solutions", label: "Solutions" },
    { value: "healthcare", label: "Healthcare" },
    { value: "ai-ml", label: "AI / ML" },
    { value: "ai-platforms", label: "AI Platforms" },
    { value: "hire-developers", label: "Hire Developers" },
    { value: "technologies", label: "Technologies" },
    { value: "regional", label: "Regional" },
  ],
  storage: "sections",
  menuGroups: ["Business Automation", "Product Types", "Healthcare & Regulated", "HR & Operations", "Healthcare"],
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
  slugPlaceholder: "ai-voice-agent",
  navPlaceholder: "AI Voice Agent",
};

export function SolutionPageEditor({ id }: { id?: string }) {
  return <StructuredPageEditor id={id} config={CONFIG} />;
}
