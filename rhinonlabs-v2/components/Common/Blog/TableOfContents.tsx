"use client";

import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import type { TocItem } from "./blocks";

export function TableOfContents({
  items,
  variant = "desktop",
}: {
  items: TocItem[];
  variant?: "mobile" | "desktop";
}) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (items.length < 2) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140; // 140px offset for header
      let currentActiveId: string | null = null;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el) {
          const headingTop = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= headingTop) {
            currentActiveId = item.id;
          }
        }
      }

      setActiveId(currentActiveId);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [items]);

  if (items.length < 2) return null;

  const nav = (
    <nav aria-label="Table of contents">
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(item.id);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                  window.history.pushState(null, "", `#${item.id}`);
                }
              }}
              className={`group flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 text-sm leading-snug transition-colors ${
                activeId === item.id
                  ? "bg-[#EEF3FF] font-semibold text-[#1C2BFF]"
                  : "text-[#1F2937] hover:bg-[#EEF3FF] hover:text-[#1C2BFF]"
              }`}
            >
              <ChevronRight
                size={14}
                className={`mt-0.5 shrink-0 transition-colors ${
                  activeId === item.id ? "text-[#1C2BFF]" : "text-[#4A5670]/70 group-hover:text-[#1C2BFF]"
                }`}
              />
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  if (variant === "mobile") {
    // Compact disclosure rendered above the article on small screens.
    return (
      <details className="mb-12 rounded-2xl border border-gray-200 bg-[#F2F5FC] p-5 lg:hidden">
        <summary className="cursor-pointer list-none text-lg font-[500] tracking-tight text-foreground">
          Table of contents
        </summary>
        <div className="mt-4">{nav}</div>
      </details>
    );
  }

  // Desktop rail — stickiness is applied by the page-level wrapper.
  return (
    <div>
      <p className="mb-6 text-xl font-[500] tracking-tight text-foreground">Table of contents</p>
      {nav}
    </div>
  );
}
