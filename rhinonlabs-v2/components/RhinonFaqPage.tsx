"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { LeadTrigger } from "@/components/lead/LeadTrigger";
import { ArrowUpRight, Minus, Plus, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { FaqCategory } from "@/data/rhinon-faqs";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { PANEL_CONTAINER, ScrollPanel } from "@/components/motion/ScrollPanel";

interface RhinonFaqPageProps {
  categories: FaqCategory[];
  brief: { label: string; value: string }[];
}

export function RhinonFaqPage({ categories, brief }: RhinonFaqPageProps) {
  const [query, setQuery] = useState("");
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id ?? "");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return categories;
    return categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.lead.toLowerCase().includes(normalizedQuery) ||
            item.details.some((d) => d.toLowerCase().includes(normalizedQuery))
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [categories, normalizedQuery]);

  const totalQuestions = useMemo(
    () => categories.reduce((sum, cat) => sum + cat.items.length, 0),
    [categories]
  );

  const allVisibleIds = useMemo(
    () => filteredCategories.flatMap((cat) => cat.items.map((item) => item.id)),
    [filteredCategories]
  );

  const allExpanded =
    allVisibleIds.length > 0 && allVisibleIds.every((id) => Boolean(openIds[id]));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpandAll = () => {
    if (allExpanded) {
      setOpenIds({});
      return;
    }
    const next: Record<string, boolean> = {};
    for (const id of allVisibleIds) next[id] = true;
    setOpenIds(next);
  };

  return (
    <>
    <main className="mx-auto max-w-8xl box-content px-5 py-12 sm:px-8 sm:py-16">
      {/* Hero */}
      <header className="rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-10 lg:p-12">
        <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
          <Link href="/" className="hover:text-[#002C70] transition-colors">
            Home
          </Link>{" "}
          / FAQs
        </p>

        <div className="mt-5">
          <EyebrowPill>Client questions, answered</EyebrowPill>
        </div>

        <ScrollRevealText
          as="h1"
          text="Rhinon Labs FAQs: Straight Answers Before You Build"
          accentLastWord
          className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
        />

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
          Practical answers on architecture, AI systems, delivery cadence, security, and
          engagement terms.
        </p>

        {/* Stats strip */}
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          <div className="rounded-2xl bg-[#0B0F19] p-3.5 text-white sm:p-4">
            <div className="font-display text-lg font-extrabold tabular-nums sm:text-2xl">
              {totalQuestions}
            </div>
            <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
              questions answered
            </div>
          </div>
          <div className="rounded-2xl bg-[#0B0F19] p-3.5 text-white sm:p-4">
            <div className="font-display text-lg font-extrabold tabular-nums sm:text-2xl">
              {categories.length}
            </div>
            <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
              topics
            </div>
          </div>
          <div className="rounded-2xl bg-[#0B0F19] p-3.5 text-white sm:p-4">
            <div className="font-display text-lg font-extrabold sm:text-2xl">Full-Stack</div>
            <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
              web &amp; AI delivery
            </div>
          </div>
          <div className="rounded-2xl bg-[#0B0F19] p-3.5 text-white sm:p-4">
            <div className="font-display text-lg font-extrabold sm:text-2xl">NDA</div>
            <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
              signed before discovery
            </div>
          </div>
          <div className="rounded-2xl bg-[#0B0F19] p-3.5 text-white last:col-span-2 sm:p-4 sm:last:col-span-1">
            <div className="font-display text-lg font-extrabold sm:text-2xl">&lt;12h</div>
            <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
              response SLA
            </div>
          </div>
        </div>

        {/* Search + Expand all */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search the FAQs</span>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B7891]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try RAG, SEO, NDA or sprints"
              className="w-full rounded-full border border-[#E3E8F2] bg-white py-3 pl-11 pr-5 text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:border-[#002C70] focus:outline-none transition-colors"
            />
          </label>
          <button
            type="button"
            onClick={toggleExpandAll}
            className="whitespace-nowrap rounded-full border border-[#002C70] px-6 py-3 text-sm font-semibold text-[#002C70] transition-colors hover:bg-[#EEF3FF] cursor-pointer"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </header>

      {/* In Brief */}
      <section aria-labelledby="in-brief-heading" className="border-b border-[#E3E8F2] py-8 sm:py-10">
        <ScrollRevealText
          as="h2"
          text="Rhinon Labs in Brief"
          className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
        />
        <p className="mt-1.5 text-sm text-[#4A5670]">
          The short version for founders, CTOs, and procurement teams.
        </p>
        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brief.map((row) => (
            <div
              key={row.label}
              className="rounded-2xl border border-[#E3E8F2] bg-white p-5 transition-all hover:border-[#002C70]/40 hover:shadow-md"
            >
              <dt className="font-label text-[11px] font-semibold uppercase tracking-[0.12em] text-[#002C70]">
                {row.label}
              </dt>
              <dd className="mt-1.5 text-sm font-semibold leading-snug text-[#0B0F19]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Main 2-column layout */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 xl:col-span-4">
          <div className="space-y-6 lg:sticky lg:top-28">
            <nav
              aria-label="FAQ topics"
              className="rounded-2xl border border-[#E3E8F2] bg-white p-3.5"
            >
              <div className="px-3 pb-2 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7891]">
                Topics
              </div>
              <ul className="space-y-1">
                {categories.map((cat) => {
                  const isActive = activeCategoryId === cat.id;
                  return (
                    <li key={cat.id}>
                      <a
                        href={`#${cat.id}`}
                        onClick={() => setActiveCategoryId(cat.id)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
                          isActive
                            ? "border-l-2 border-[#002C70] bg-[#EEF3FF] font-semibold text-[#002C70]"
                            : "text-[#1F2937] hover:bg-[#F5F7FC] hover:text-[#002C70]"
                        }`}
                      >
                        <span>{cat.title}</span>
                        <span
                          className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                            isActive
                              ? "bg-[#002C70]/10 text-[#002C70]"
                              : "bg-[#F2F5FC] text-[#4A5670]"
                          }`}
                        >
                          {cat.items.length}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Blue Support Card */}
            <div className="rounded-2xl bg-[#002C70] p-8 text-white shadow-lg shadow-[#002C70]/20">
              <h2 className="font-display text-xl font-bold">Need a quick answer?</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                Our engineering team replies within 12 business hours.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <LeadTrigger
                  schedule cta="faqs.quick-answer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-center text-sm font-semibold text-[#002C70] transition-all hover:bg-[#EEF1FF]"
                >
                  <span>Book a 30 minute call</span>
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </LeadTrigger>
                <a
                  href="mailto:info@rhinonlabs.com"
                  className="sm:hidden pt-1 text-center text-sm font-semibold text-white underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  info@rhinonlabs.com
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@rhinonlabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-block pt-1 text-center text-sm font-semibold text-white underline underline-offset-4 transition-opacity hover:opacity-80"
                >
                  info@rhinonlabs.com
                </a>
              </div>
            </div>
          </div>
        </aside>

        {/* Accordions */}
        <div className="space-y-12 lg:col-span-8 xl:col-span-8">
          {filteredCategories.length === 0 ? (
            <div className="rounded-2xl border border-[#E3E8F2] bg-[#F5F7FC] p-10 text-center">
              <p className="text-base text-[#1F2937]">
                No FAQs matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-3 text-sm font-semibold text-[#002C70] underline underline-offset-4 cursor-pointer"
              >
                Reset search
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                onMouseEnter={() => setActiveCategoryId(category.id)}
                className="scroll-mt-28"
              >
                <div className="flex items-baseline justify-between border-b border-[#E3E8F2] pb-3">
                  <ScrollRevealText
                    as="h2"
                    text={category.title}
                    className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
                  />
                  <span className="font-label text-xs text-[#4A5670]">
                    {category.items.length} questions
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {category.items.map((item) => {
                    const isOpen = Boolean(openIds[item.id]);
                    return (
                      <div
                        key={item.id}
                        id={item.id}
                        className={`scroll-mt-28 rounded-2xl border bg-white p-5 sm:p-6 transition-all ${
                          isOpen
                            ? "border-[#002C70]/40 shadow-md"
                            : "border-[#E3E8F2] hover:border-[#002C70]/40 hover:shadow-md"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleItem(item.id)}
                          className="flex w-full items-start justify-between gap-4 text-left cursor-pointer"
                        >
                          <span className="font-display text-base font-bold text-[#0B0F19] sm:text-lg">
                            {item.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                              isOpen
                                ? "bg-[#002C70] text-white"
                                : "bg-[#EEF3FF] text-[#002C70]"
                            }`}
                          >
                            {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-4 space-y-2.5 border-t border-[#E3E8F2] pt-4 text-sm leading-relaxed text-[#1F2937] sm:text-base">
                                <p className="font-semibold text-[#0B0F19]">{item.lead}</p>
                                {item.details.map((para, idx) => (
                                  <p key={idx} className="text-[#4A5670]">
                                    {para}
                                  </p>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </main>

    <ScrollPanel tone="gradient" className="mt-16 py-16 sm:py-20">
      <div className={`${PANEL_CONTAINER} text-center text-white space-y-5`}>
        <ScrollRevealText
          as="h2"
          text="Still Have a Question?"
          className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl"
        />
        <p className="mx-auto max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          Ask a senior engineer directly. The first discovery call is free, with no obligation.
        </p>
        <div className="pt-2">
          <LeadTrigger
            form="question" cta="faqs.final"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-[#0B0F19] shadow-lg transition-all hover:bg-[#EEF1FF] hover:-translate-y-0.5"
          >
            <span>Talk to Our Experts</span>
            <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
          </LeadTrigger>
        </div>
      </div>
    </ScrollPanel>
    </>
  );
}
