'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SharedData } from '@/types/servicePage';

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * Splits a dynamic CMS hero title so the closing phrase receives the signature
 * landing-page `serif-accent` treatment (matching "AI-native engineering. Ship in weeks.").
 */
export function SplitHeroTitle({ title }: { title: string }) {
  const trimmed = title.trim();
  const punctMatch = trimmed.match(/^(.+?[.:\u2014Ã¢â‚¬â€œ-])\s+(.+)$/);
  if (punctMatch) {
    return (
      <>
        {punctMatch[1]}{' '}
        <span className="serif-accent text-[1.08em]">{punctMatch[2]}</span>
      </>
    );
  }
  const words = trimmed.split(/\s+/);
  if (words.length <= 2) {
    return <span className="serif-accent text-[1.08em]">{trimmed}</span>;
  }
  const accentCount = words.length >= 6 ? 3 : 2;
  const lead = words.slice(0, words.length - accentCount).join(' ');
  const tail = words.slice(words.length - accentCount).join(' ');
  return (
    <>
      {lead}{' '}
      <span className="serif-accent text-[1.08em]">{tail}</span>
    </>
  );
}

function TemplateProjectImage({
  src,
  title,
  dark = false,
}: {
  src?: string;
  title: string;
  dark?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
      />
    );
  }

  return (
    <div
      className={cn(
        'grid h-full w-full place-items-center px-5 text-center',
        dark
          ? 'bg-gradient-to-br from-[#131A2C] via-[#0F1525] to-[#1A2542]'
          : 'bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF2FC]',
      )}
    >
      <span
        className={cn(
          'font-display text-lg font-extrabold tracking-tight',
          dark ? 'text-white' : 'text-[#0B0F19]',
        )}
      >
        {title}
      </span>
    </div>
  );
}

export function TemplateProjectSlider({
  projects,
  dark = false,
  align = '7xl',
}: {
  projects: SharedData['projects'];
  dark?: boolean;
  align?: '6xl' | '7xl';
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastStartIndex, setLastStartIndex] = useState(0);
  const [hasOverflow, setHasOverflow] = useState(false);
  const cardBasis = 'basis-[78%] sm:basis-[44%] lg:basis-[28%] 2xl:basis-[21%]';

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.children.item(Math.min(index, lastStartIndex)) as HTMLElement | null;
    if (!track || !card) return;
    const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    track.scrollTo({ left, behavior: 'smooth' });
    setActiveIndex(Math.min(index, lastStartIndex));
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const checkOverflow = () => {
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      setHasOverflow(maxScrollLeft > 2);
      const children = Array.from(track.children) as HTMLElement[];
      const lastIndex = children.reduce((last, card, index) => {
        const contentLeft = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
        return contentLeft <= maxScrollLeft + 2 ? index : last;
      }, 0);
      setLastStartIndex(lastIndex);
      setActiveIndex((current) => Math.min(current, lastIndex));
    };
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [projects.length, cardBasis]);

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) {
      setActiveIndex(lastStartIndex);
      return;
    }
    const children = Array.from(track.children) as HTMLElement[];
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    children.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - track.getBoundingClientRect().left);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    setActiveIndex(nearestIndex);
  };

  if (projects.length === 0) return null;

  return (
    <div className="relative left-1/2 w-[100dvw] max-w-[100vw] min-w-0 -translate-x-1/2">
      <div
        ref={trackRef}
        onScroll={updateActive}
        className="no-scrollbar flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-smooth pb-3 pr-5 sm:pr-8"
        style={{
          paddingLeft:
            align === '6xl'
              ? 'max(1.25rem, calc((100vw - 72rem) / 2 + 1.25rem))'
              : 'max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))',
          scrollPaddingLeft:
            align === '6xl'
              ? 'max(1.25rem, calc((100vw - 72rem) / 2 + 1.25rem))'
              : 'max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))',
        }}
        aria-label="Project examples"
      >
        {projects.map((project, index) => {
          const panelColors = ['bg-[#0D4F4B]', 'bg-[#3730A3]', 'bg-[#1E293B]', 'bg-[#1C2BFF]', 'bg-[#0F766E]', 'bg-[#5B21B6]'];
          const panelBg = panelColors[index % panelColors.length];
          const card = (
            <div className={cn('flex h-full min-h-[500px] flex-col overflow-hidden rounded-2xl border border-white/15 shadow-sm transition hover:-translate-y-1 hover:shadow-xl lg:min-h-[570px]', panelBg)}>
              <div className="group/image relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-[#F2F5FC]">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <TemplateProjectImage src={project.image} title={project.title} />
                </div>
                <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3 sm:inset-x-6">
                  <span className="max-w-[75%] rounded-md bg-white px-3.5 py-2 text-sm font-semibold text-[#18213A] shadow-sm">
                    {project.category}
                  </span>
                  {project.live && (
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#0B0F19] shadow-sm">
                      <span className="h-2 w-2 rounded-full bg-[#1C2BFF]" /> Live
                    </span>
                  )}
                </div>
              </div>
              <div className="flex min-h-[300px] flex-1 flex-col p-4 text-white sm:p-5 lg:min-h-[330px] lg:p-5">
                <div className="min-h-0 flex-1">
                  <div className="mb-5 inline-flex max-w-full items-center rounded-lg bg-white px-4 py-2.5 text-[#101727] shadow-sm">
                    <span className="truncate font-display text-xl font-bold tracking-tight">{project.client || project.title}</span>
                  </div>
                  <h3 className="line-clamp-4 font-display text-2xl font-medium leading-[1.2] tracking-tight text-white sm:text-[28px]">
                    {project.description || project.title}
                  </h3>
                </div>
                {project.stats.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 border-y border-white/25 py-4 tabular-nums">
                    {project.stats.slice(0, 2).map((stat) => (
                      <div key={stat.label} className="min-w-0">
                        <div className="font-display text-3xl font-bold leading-none sm:text-4xl">{stat.value}</div>
                        <div className="mt-2 line-clamp-2 text-sm leading-snug text-white/85">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}
                {project.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-bold uppercase tracking-wide text-white/85">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tag} className="inline-flex items-center gap-3">
                        {tagIndex > 0 && <span className="text-white/55">•</span>}
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );

          return project.url ? (
            <Link key={project.url || `${project.title}-${index}`} href={project.url} className={cn('group block h-auto shrink-0 snap-start', cardBasis)}>
              {card}
            </Link>
          ) : (
            <article key={project.url || `${project.title}-${index}`} className={cn('group block h-auto shrink-0 snap-start', cardBasis)}>
              {card}
            </article>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous project"
          disabled={lastStartIndex === 0 || activeIndex === 0}
          onClick={() => goTo(Math.max(0, activeIndex - 1))}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#DCE2EF] bg-white text-[#0B0F19] transition hover:border-[#AAB8FF] hover:text-[#1C2BFF] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft size={16} />
        </button>
        <span className={cn('min-w-12 text-center text-xs font-medium tabular-nums', dark ? 'text-[#C5D3E8]' : 'text-[#4A5670]')} aria-live="polite">
          {activeIndex + 1} / {projects.length}
        </span>
        <button
          type="button"
          aria-label="Next project"
          disabled={lastStartIndex === 0 || activeIndex >= lastStartIndex}
          onClick={() => goTo(Math.min(lastStartIndex, activeIndex + 1))}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#DCE2EF] bg-white text-[#0B0F19] transition hover:border-[#AAB8FF] hover:text-[#1C2BFF] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export function TemplateTestimonialSlider({
  testimonials,
  dark = false,
}: {
  testimonials: SharedData['testimonials'];
  dark?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastStartIndex, setLastStartIndex] = useState(0);
  const panelColors = ['bg-[#0D4F4B]', 'bg-[#3730A3]', 'bg-[#1E293B]', 'bg-[#1C2BFF]', 'bg-[#0F766E]', 'bg-[#5B21B6]'];

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.children.item(Math.min(index, lastStartIndex)) as HTMLElement | null;
    if (!track || !card) return;
    const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    track.scrollTo({ left, behavior: 'smooth' });
    setActiveIndex(Math.min(index, lastStartIndex));
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const checkOverflow = () => {
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      const children = Array.from(track.children) as HTMLElement[];
      const lastIndex = maxScrollLeft > 2 ? Math.max(0, children.length - 1) : 0;
      setLastStartIndex(lastIndex);
      setActiveIndex((current) => Math.min(current, lastIndex));
    };
    checkOverflow();
    window.addEventListener('resize', checkOverflow);
    return () => window.removeEventListener('resize', checkOverflow);
  }, [testimonials.length]);

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) {
      setActiveIndex(lastStartIndex);
      return;
    }
    const children = Array.from(track.children) as HTMLElement[];
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    children.forEach((card, index) => {
      const distance = Math.abs(card.getBoundingClientRect().left - track.getBoundingClientRect().left);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    setActiveIndex(nearestIndex);
  };

  if (!testimonials.length) return null;

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateActive}
        className="no-scrollbar flex snap-x snap-mandatory flex-row items-stretch gap-4 overflow-x-auto scroll-smooth pb-2"
        aria-label="Client testimonials"
      >
        {testimonials.map((testimonial, index) => (
          <article key={testimonial.name + testimonial.role} className="flex min-h-[260px] w-full shrink-0 snap-start self-stretch">
            <div className={cn('flex h-full min-h-[260px] w-full flex-1 overflow-hidden rounded-xl border border-white/15 shadow-sm', panelColors[index % panelColors.length])}>
              <div className="grid w-24 shrink-0 place-items-center border-r border-white/15 bg-white p-3 sm:w-44 sm:p-6">
                {testimonial.companyLogo ? (
                  <img src={testimonial.companyLogo} alt={`${testimonial.role || testimonial.name} logo`} loading="lazy" referrerPolicy="no-referrer" className="max-h-24 max-w-full object-contain sm:max-h-32" />
                ) : (
                  <span className="break-words text-center text-xs font-semibold text-[#56627A]">{testimonial.role || "Client"}</span>
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-6 p-5 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-4">
                    <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white/35 bg-white/15 text-sm font-bold text-white shadow-sm sm:h-16 sm:w-16">
                      {testimonial.photo ? (
                        <img src={testimonial.photo} alt={testimonial.name} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                      ) : testimonial.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                    </span>
                    <div className="min-w-0 pt-1">
                      <div className="break-words text-base font-bold leading-snug text-white sm:text-lg">{testimonial.name}</div>
                      <div className="mt-1 break-words text-xs leading-relaxed text-white/75 sm:text-sm">{testimonial.role}</div>
                    </div>
                  </div>
                    <Quote aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 fill-white/15 text-white/45 sm:h-10 sm:w-10" />
                  </div>
                  <div className="mt-6 h-px w-14 bg-white/35" />
                  <blockquote className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-white/90 sm:text-base sm:leading-8">&ldquo;{testimonial.quote}&rdquo;</blockquote>
                </div>
                {(testimonial.referenceUrl || testimonial.projectUrl || testimonial.videoUrl) && (
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold sm:text-sm">
                    {testimonial.referenceUrl && <Link href={testimonial.referenceUrl} className="text-white hover:underline">Read reference</Link>}
                    {testimonial.projectUrl && <Link href={testimonial.projectUrl} className="text-white hover:underline">See project</Link>}
                    {testimonial.videoUrl && <Link href={testimonial.videoUrl} className="text-white hover:underline">Watch story</Link>}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button type="button" aria-label="Previous testimonial" disabled={lastStartIndex === 0 || activeIndex === 0}
          onClick={() => goTo(Math.max(0, activeIndex - 1))}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#DCE2EF] bg-white text-[#0B0F19] transition hover:border-[#AAB8FF] hover:text-[#1C2BFF] disabled:cursor-not-allowed disabled:opacity-40">
          <ArrowLeft size={16} />
        </button>
        <span className={cn('min-w-12 text-center text-xs font-medium tabular-nums', dark ? 'text-[#C5D3E8]' : 'text-[#4A5670]')} aria-live="polite">
          {activeIndex + 1} / {testimonials.length}
        </span>
        <button type="button" aria-label="Next testimonial" disabled={lastStartIndex === 0 || activeIndex >= lastStartIndex}
          onClick={() => goTo(Math.min(lastStartIndex, activeIndex + 1))}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#DCE2EF] bg-white text-[#0B0F19] transition hover:border-[#AAB8FF] hover:text-[#1C2BFF] disabled:cursor-not-allowed disabled:opacity-40">
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export function TemplateSpotlightCard({
  dark = false,
  className,
  children,
}: {
  dark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const x = useMotionValue(-320);
  const y = useMotionValue(-320);
  const background = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, ${
    dark ? 'rgba(91, 123, 255, 0.16)' : 'rgba(28, 43, 255, 0.08)'
  }, transparent 80%)`;

  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => {
        x.set(-320);
        y.set(-320);
      }}
      className={cn(
        'group/card relative overflow-hidden rounded-3xl border transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1',
        dark
          ? 'border-white/15 bg-white/[0.05] hover:border-[#5B7BFF]/60 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.45)]'
          : 'border-gray-200/80 bg-white/95 backdrop-blur-sm hover:border-[#1C2BFF]/50 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)]',
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{ background }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export interface InteractiveStepItem {
  stepLabel?: string;
  badge?: string;
  title: string;
  text: string;
  footer?: string;
}

export function TemplateInteractiveSteps({
  items,
  dark = false,
  columns = 3,
}: {
  items: InteractiveStepItem[];
  dark?: boolean;
  columns?: 2 | 3 | 4 | 5;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const gridClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 4
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        : columns === 5
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5'
          : 'grid-cols-1 md:grid-cols-3';

  return (
    <div className={`grid gap-5 ${gridClass}`}>
      {items.map((item, idx) => {
        const isSelected = idx === selectedIdx;
        const num = item.stepLabel || String(idx + 1).padStart(2, '0');
        return (
          <button
            key={item.title}
            type="button"
            onClick={() => setSelectedIdx(idx)}
            onMouseEnter={() => setSelectedIdx(idx)}
            className={cn(
              'text-left rounded-3xl border p-6 sm:p-7 transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer',
              dark
                ? isSelected
                  ? 'border-[#5B7BFF] bg-white/[0.09] shadow-[0_20px_44px_-28px_rgba(28,43,255,0.45)]'
                  : 'border-white/15 bg-white/[0.04] hover:border-[#5B7BFF]/50'
                : isSelected
                  ? 'border-[#1C2BFF] bg-white/95 backdrop-blur-sm shadow-[0_20px_44px_-28px_rgba(28,43,255,0.32)]'
                  : 'border-gray-200/80 bg-white/95 backdrop-blur-sm hover:border-[#1C2BFF]/40',
            )}
          >
            <div className="space-y-2.5 w-full">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'font-label text-xs uppercase tracking-[0.12em] font-semibold tabular-nums',
                    dark
                      ? isSelected
                        ? 'text-[#7C97FF]'
                        : 'text-[#94A3B8]'
                      : isSelected
                        ? 'text-[#1C2BFF]'
                        : 'text-[#6B7891]',
                  )}
                >
                  {num}
                  {item.badge ? ` Ã‚Â· ${item.badge}` : ''}
                </span>
                <ArrowUpRight
                  className={cn(
                    'w-4 h-4 shrink-0 transition-transform duration-200',
                    dark
                      ? isSelected
                        ? 'text-[#7C97FF] translate-x-0.5 -translate-y-0.5'
                        : 'text-white/30'
                      : isSelected
                        ? 'text-[#1C2BFF] translate-x-0.5 -translate-y-0.5'
                        : 'text-[#6B7891]/40',
                  )}
                  aria-hidden="true"
                />
              </div>
              <h3
                className={cn(
                  'font-display text-lg font-extrabold tracking-[-0.02em]',
                  dark ? 'text-white' : 'text-[#0B0F19]',
                )}
              >
                {item.title}
              </h3>
              <p
                className={cn(
                  'text-sm leading-relaxed',
                  dark ? 'text-[#CBD5E1]' : 'text-[#4A5670]',
                )}
              >
                {item.text}
              </p>
            </div>
            {item.footer && (
              <div
                className={cn(
                  'pt-3.5 border-t text-xs font-semibold w-full',
                  dark ? 'border-white/10 text-white' : 'border-gray-100 text-[#0B0F19]',
                )}
              >
                {item.footer}
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TemplateFaqList({
  items,
  dark = false,
}: {
  items: { q: string; a: string }[];
  dark?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl space-y-3">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.q}
            className={cn(
              'rounded-3xl border transition-colors duration-200',
              dark
                ? isOpen
                  ? 'border-[#5B7BFF]/60 bg-white/[0.08]'
                  : 'border-white/15 bg-white/[0.04] hover:border-white/25'
                : isOpen
                  ? 'border-[#1C2BFF]/35 bg-white/95 backdrop-blur-sm shadow-[0_18px_40px_-28px_rgba(28,43,255,0.24)]'
                  : 'border-gray-200/80 bg-white/95 backdrop-blur-sm hover:border-gray-300',
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
            >
              <span
                className={cn(
                  'font-display text-base sm:text-lg font-bold tracking-[-0.015em]',
                  dark ? 'text-white' : 'text-[#0B0F19]',
                )}
              >
                {faq.q}
              </span>
              <ChevronDown
                className={cn(
                  'w-5 h-5 shrink-0 transition-transform duration-200',
                  dark
                    ? isOpen
                      ? 'rotate-180 text-[#7C97FF]'
                      : 'text-[#94A3B8]'
                    : isOpen
                      ? 'rotate-180 text-[#1C2BFF]'
                      : 'text-[#4A5670]',
                )}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      'px-6 pb-6 text-sm sm:text-base leading-relaxed',
                      dark ? 'text-[#CBD5E1]' : 'text-[#4A5670]',
                    )}
                  >
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
