"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play, Star } from "lucide-react";

/* ── Delivered work: tall split cards (screens on a pastel top, colour panel below) ── */

export type WorkCard = {
  kind: "live" | "concept";
  name: string;            // client / product name, shown as the wordmark chip
  headline: string;
  category: string;
  image?: string;
  href?: string;
  facts: { value: string; label: string }[];
  tags: string[];
};

const PANELS = ["#8C2152", "#2350D8", "#5A2BC2", "#241C5C", "#0E6655", "#A2401C", "#1D3F8F", "#6B2470"];
const TOPS = [
  "linear-gradient(135deg,#FFF6D8 0%,#F3E8FF 100%)", "linear-gradient(135deg,#FFE9E2 0%,#E7EEFF 100%)",
  "linear-gradient(135deg,#E9F7FF 0%,#F1E9FF 100%)", "linear-gradient(135deg,#FCE9F3 0%,#FFF3E3 100%)",
  "linear-gradient(135deg,#E5FAF3 0%,#EAF0FF 100%)", "linear-gradient(135deg,#FFF1E6 0%,#FDF8DA 100%)",
];

export function WorkCarousel({ cards }: { cards: WorkCard[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 340) + 24), behavior: "smooth" });
  };
  const onScroll = () => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (el && card) setIndex(Math.round(el.scrollLeft / (card.offsetWidth + 24)));
  };

  return (
    <div className="space-y-8">
      <div
        ref={track}
        onScroll={onScroll}
        className="mx-[calc(50%-50vw)] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pl-[calc(max(0px,(100vw-72rem)/2)+1.25rem)] pr-[calc(max(0px,(100vw-72rem)/2)+1.25rem)] scroll-pl-[calc(max(0px,(100vw-72rem)/2)+1.25rem)] sm:pl-[calc(max(0px,(100vw-72rem)/2)+2rem)] sm:pr-[calc(max(0px,(100vw-72rem)/2)+2rem)] sm:scroll-pl-[calc(max(0px,(100vw-72rem)/2)+2rem)]"
      >
        {cards.map((c, i) => {
          const body = (
            <>
              <div className="relative h-[230px] overflow-hidden" style={{ background: TOPS[i % TOPS.length] }}>
                <span className="absolute left-4 top-4 z-10 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-[#0B0F19] shadow-sm">{c.category}</span>
                <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1C2BFF] shadow-sm">
                  <span className={`h-1.5 w-1.5 rounded-full ${c.kind === "live" ? "bg-[#1C2BFF]" : "bg-[#F5B700]"}`} />
                  {c.kind === "live" ? "Live" : "Concept"}
                </span>
                {c.image &&
                  (c.kind === "live" ? (
                    <div className="absolute inset-x-6 bottom-0 top-14 overflow-hidden rounded-t-xl border border-black/10 bg-white shadow-[0_18px_40px_-20px_rgba(11,15,25,0.5)]">
                      <div className="flex h-5 items-center gap-1 border-b border-black/5 bg-[#F4F5F8] px-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" /><span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" /><span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
                      </div>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.image} alt={`${c.name} screenshot`} loading="lazy" className="h-full w-full object-cover object-top" />
                    </div>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.image} alt={`${c.name} concept screens`} loading="lazy" className="absolute inset-x-3 bottom-0 top-12 h-[calc(100%-3rem)] w-[calc(100%-1.5rem)] object-contain object-bottom" />
                  ))}
              </div>
              <div className="flex flex-1 flex-col p-6 text-white" style={{ background: PANELS[i % PANELS.length] }}>
                <span className="w-fit rounded-lg bg-white px-3 py-1.5 font-display text-base font-extrabold tracking-tight text-[#0B0F19]">{c.name}</span>
                <p className="mt-5 line-clamp-3 min-h-[5.25rem] text-[21px] leading-7 text-white">
                  {c.name === "SR Fitout" && c.headline === "Turnkey Studio, Online"
                    ? "Marketing site, client project-intake portal, and admin dashboard."
                    : c.headline}
                </p>
                {/* hardcoded data here for 1 case study named srfitout other data fetched from backend */}
                {(() => {
                  const facts =
                    c.facts.length > 0
                      ? c.facts
                      : c.name === "SR Fitout"
                        ? [
                            { value: "srfitout.com", label: "Live in production" },
                            { value: "4 Weeks", label: "From kick-off to launch" },
                          ]
                        : [];
                  return (
                    facts.length > 0 && (
                      <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/20 py-5">
                        {facts.slice(0, 2).map((f) => (
                      <div key={f.label}>
                        <p className="font-display text-[22px] font-extrabold leading-tight">{f.value}</p>
                        <p className="mt-1 text-xs leading-5 text-white/75">{f.label}</p>
                      </div>
                        ))}
                      </div>
                    )
                  );
                })()}
                <p className="mt-auto pt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">{c.tags.slice(0, 3).join("  •  ")}</p>
              </div>
            </>
          );
          const cls = "flex w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl shadow-[0_24px_50px_-32px_rgba(11,15,25,0.6)] transition-transform hover:-translate-y-1 sm:w-[340px]";
          return c.href ? (
            <Link key={c.name + i} href={c.href} data-card className={cls}>{body}</Link>
          ) : (
            <div key={c.name + i} data-card className={cls}>{body}</div>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-6">
        <button type="button" aria-label="Previous" onClick={() => step(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-[#D9DEEA] bg-white hover:border-[#1C2BFF] disabled:opacity-40" disabled={index === 0}>
          <ArrowLeft className="h-4 w-4" />
        </button>
        <span className="text-sm tabular-nums text-[#4A5670]">{Math.min(index + 1, cards.length)} / {cards.length}</span>
        <button type="button" aria-label="Next" onClick={() => step(1)} className="grid h-11 w-11 place-items-center rounded-full border border-[#D9DEEA] bg-white hover:border-[#1C2BFF] disabled:opacity-40" disabled={index >= cards.length - 1}>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/* ── Client references: logo column · person + quote · optional video story ── */

export type Reference = {
  name: string; role: string; quote: string; photo?: string; companyLogo?: string; company?: string;
  linkedinUrl?: string; referenceUrl?: string; projectUrl?: string; videoUrl?: string; videoThumb?: string; rating?: number;
};

function LinkedIn() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true"><rect width="24" height="24" rx="3" fill="#0A66C2" /><path fill="#fff" d="M7.1 9.5h2.6V18H7.1zM8.4 5.6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M11.3 9.5h2.5v1.2c.4-.7 1.2-1.4 2.6-1.4 2.7 0 3.2 1.8 3.2 4.1V18H17v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2V18h-2.6z" /></svg>
  );
}

export function ReferenceList({ items }: { items: Reference[] }) {
  const [shown, setShown] = useState(5);
  return (
    <div className="space-y-4">
      {items.slice(0, shown).map((t, i) => (
        <figure key={t.name + i} className="grid overflow-hidden rounded-2xl border border-[#E3E8F2] bg-white md:grid-cols-[170px_1fr_auto]">
          <div className="hidden items-center justify-center border-r border-[#E3E8F2] p-6 md:flex">
            {t.companyLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={t.companyLogo} alt={t.company || ""} className="max-h-12 max-w-[120px] object-contain" />
            ) : (
              <span className="text-center font-display text-lg font-extrabold text-[#0B0F19]">{t.company || t.role.split(/[,@]/).pop()?.trim()}</span>
            )}
          </div>
          <div className="flex flex-col gap-4 p-6">
            <div className="flex items-start justify-between gap-4">
              <figcaption className="flex items-center gap-3">
                {t.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.photo} alt={t.name} className="h-12 w-12 rounded-full object-cover" />
                ) : (
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[#E3E8FF] font-display font-bold">{t.name.match(/[A-Za-z]/)?.[0] ?? "•"}</span>
                )}
                <span>
                  <span className="flex items-center gap-1.5 font-display text-base font-bold">
                    {t.name}
                    {t.linkedinUrl && <a href={t.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.name} on LinkedIn`}><LinkedIn /></a>}
                  </span>
                  <span className="text-xs text-[#4A5670]">{t.role}</span>
                </span>
              </figcaption>
              {t.rating ? (
                <span className="flex gap-0.5 text-[#F5B700]" aria-label={`${t.rating} out of 5`}>
                  {Array.from({ length: Math.round(t.rating) }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
                </span>
              ) : null}
            </div>
            <blockquote className="text-[15px] leading-7 text-[#2A3450]">{t.quote}</blockquote>
            <div className="mt-auto flex justify-end gap-5 text-xs font-semibold text-[#1C2BFF]">
              {t.referenceUrl && <a href={t.referenceUrl} target="_blank" rel="noopener noreferrer">Read the reference</a>}
              {t.projectUrl && <a href={t.projectUrl}>See the project</a>}
            </div>
          </div>
          {t.videoUrl && (
            <a href={t.videoUrl} target="_blank" rel="noopener noreferrer" className="group relative block min-h-[200px] w-full overflow-hidden bg-[#0B0F19] md:w-[260px]">
              {t.videoThumb && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.videoThumb} alt="" className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform group-hover:scale-105" />
              )}
              <span className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-[#1C2BFF] text-white shadow-lg"><Play className="ml-0.5 h-5 w-5 fill-current" /></span>
              </span>
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-md bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">Watch story</span>
            </a>
          )}
        </figure>
      ))}
      {items.length > shown && (
        <div className="flex justify-center pt-2">
          <button type="button" onClick={() => setShown((n) => n + 5)} className="rounded-full border border-[#1C2BFF] px-5 py-2 text-sm font-semibold text-[#1C2BFF] hover:bg-[#1C2BFF] hover:text-white">Show more</button>
        </div>
      )}
    </div>
  );
}
