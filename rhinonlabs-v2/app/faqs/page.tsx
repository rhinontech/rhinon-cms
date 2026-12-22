import { RhinonFaqPage } from "@/components/RhinonFaqPage";
import { RHINON_BRIEF, RHINON_FAQ_CATEGORIES } from "@/data/rhinon-faqs";

export const metadata = {
  title: "Rhinon Labs FAQs | AI Engineering, Delivery & Pricing",
  description:
    "Answers to common questions about Rhinon Labs engineering capabilities, AI systems, delivery process, and engagement terms.",
};

export default function FaqsPage() {
  return <RhinonFaqPage categories={RHINON_FAQ_CATEGORIES} brief={RHINON_BRIEF} />;
}
