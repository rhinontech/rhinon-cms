'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Minus, Plus, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SharedData } from '@/types/servicePage';

export interface SectionNavItem {
  key: string;
  label: string;
}

export function TemplateSectionNav({ items }: { items: SectionNavItem[] }) {
  const [activeKey, setActiveKey] = useState<string>(items[0]?.key ?? '');

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(`sec-${item.key}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveKey(visible[0].target.id.replace(/^sec-/, ''));
        }
      },
      {
        rootMargin: '-140px 0px -55% 0px',
        threshold: [0, 0.25, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  const scrollTo = (key: string) => {
    setActiveKey(key);
    const el = document.getElementById(`sec-${key}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Page sections"
      className="relative md:sticky md:top-[72px] z-30 border-y border-[#E3E8F2] bg-white/88 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2.5 pb-0">
          {items.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollTo(item.key)}
                className={cn(
                  'relative px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer',
                  isActive
                    ? 'bg-[#0B0F19] text-white'
                    : 'text-[#4A5670] hover:text-[#0B0F19] hover:bg-[#F2F5FC]',
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

function TemplateProjectImage({ src, title }: { src?: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={title}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-center"
      />
    );
  }

  return (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#EEF2FF] via-white to-[#DDE5FF] px-5 text-center">
      <span className="font-display text-lg font-bold text-[#26335C]">{title}</span>
    </div>
  );
}

export function TemplateProjectSlider({
  projects,
  dark = false,
}: {
  projects: SharedData['projects'];
  dark?: boolean;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastStartIndex, setLastStartIndex] = useState(0);
  const cardBasis = projects.length >= 5
    ? 'basis-[82%] sm:basis-[45%] lg:basis-[calc((100%_-_3.75rem)/4)] 2xl:basis-[calc((100%_-_5rem)/5)]'
    : projects.length === 4
      ? 'basis-[82%] sm:basis-[45%] lg:basis-[calc((100%_-_3.75rem)/4)]'
      : projects.length >= 2
        ? 'basis-[82%] sm:basis-[45%] lg:basis-[calc((100%_-_1.25rem)/2)]'
        : 'basis-[82%] sm:basis-[45%] lg:basis-[70%]';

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
    <div>
      <div
        ref={trackRef}
        onScroll={updateActive}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3"
        aria-label="Project examples"
      >
        {projects.map((project, index) => {
          const panelColors = ['bg-[#0D4F4B]', 'bg-[#3730A3]', 'bg-[#1E293B]', 'bg-[#1C2BFF]', 'bg-[#0F766E]', 'bg-[#5B21B6]'];
          const panelBg = panelColors[index % panelColors.length];
          const card = (
            <div className={cn('flex h-[455px] flex-col overflow-hidden rounded-2xl border border-white/15 shadow-sm transition hover:-translate-y-1 hover:shadow-xl', panelBg)}>
              <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-[#F2F5FC]">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <TemplateProjectImage src={project.image} title={project.title} />
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-5 text-white sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-white/75">
                    <span className="uppercase tracking-wide">{project.category}</span>
                    {project.live && <span className="font-semibold text-emerald-300">Live</span>}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug">{project.title}</h3>
                  {project.description && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/80">{project.description}</p>}
                </div>
                {(project.stats.length > 0 || project.tags.length > 0) && (
                  <div className="space-y-3 border-t border-white/15 pt-3">
                    {project.stats.length > 0 && (
                      <div className="flex gap-6 tabular-nums">
                        {project.stats.slice(0, 2).map((stat) => (
                          <div key={stat.label}>
                            <div className="font-display text-xl font-bold">{stat.value}</div>
                            <div className="text-[11px] text-white/75">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    {project.tags.length > 0 && <div className="text-[11px] font-medium text-white/75">{project.tags.join(' · ')}</div>}
                  </div>
                )}
              </div>
            </div>
          );

          return project.url ? (
            <Link key={project.title} href={project.url} className={cn('group block shrink-0 snap-start', cardBasis)}>
              {card}
            </Link>
          ) : (
            <article key={project.title} className={cn('group block shrink-0 snap-start', cardBasis)}>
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
  const cardBasis = 'basis-[88%] sm:basis-[62%] lg:basis-[calc((100%_-_2.5rem)/3)]';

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
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3"
        aria-label="Client testimonials"
      >
        {testimonials.map((testimonial) => (
          <article key={testimonial.name + testimonial.role} className={cn('shrink-0 snap-start', cardBasis)}>
            <TemplateSpotlightCard dark={dark} className="flex min-h-[290px] flex-col justify-between p-6 sm:p-7">
              <blockquote className={cn('text-base leading-relaxed sm:text-lg', dark ? 'text-white/90' : 'text-[#0B0F19]')}>
                “{testimonial.quote}”
              </blockquote>
              <div className={cn('mt-8 flex items-center gap-3 border-t pt-4', dark ? 'border-[#1F2A44]' : 'border-[#E3E8F2]')}>
                <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] text-xs font-bold text-white">
                  {testimonial.photo ? (
                    <img src={testimonial.photo} alt={testimonial.name} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                  ) : testimonial.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                </span>
                <div className="min-w-0 text-sm">
                  <div className={cn('truncate font-bold', dark ? 'text-white' : 'text-[#0B0F19]')}>{testimonial.name}</div>
                  <div className={cn('truncate text-xs', dark ? 'text-[#A3B8CC]' : 'text-[#4A5670]')}>{testimonial.role}</div>
                </div>
              </div>
              {(testimonial.referenceUrl || testimonial.projectUrl || testimonial.videoUrl) && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
                  {testimonial.referenceUrl && <Link href={testimonial.referenceUrl} className={dark ? 'text-[#8FA6FF] hover:underline' : 'text-[#1C2BFF] hover:underline'}>Read reference</Link>}
                  {testimonial.projectUrl && <Link href={testimonial.projectUrl} className={dark ? 'text-[#8FA6FF] hover:underline' : 'text-[#1C2BFF] hover:underline'}>See project</Link>}
                  {testimonial.videoUrl && <Link href={testimonial.videoUrl} className={dark ? 'text-[#8FA6FF] hover:underline' : 'text-[#1C2BFF] hover:underline'}>Watch story</Link>}
                </div>
              )}
            </TemplateSpotlightCard>
          </article>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous testimonial"
          disabled={lastStartIndex === 0 || activeIndex === 0}
          onClick={() => goTo(Math.max(0, activeIndex - 1))}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#DCE2EF] bg-white text-[#0B0F19] transition hover:border-[#AAB8FF] hover:text-[#1C2BFF] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft size={16} />
        </button>
        <span className={cn('min-w-12 text-center text-xs font-medium tabular-nums', dark ? 'text-[#C5D3E8]' : 'text-[#4A5670]')} aria-live="polite">
          {activeIndex + 1} / {testimonials.length}
        </span>
        <button
          type="button"
          aria-label="Next testimonial"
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
  const spotColor = dark ? 'rgba(91, 123, 255, 0.16)' : 'rgba(28, 43, 255, 0.08)';
  const background = useMotionTemplate`radial-gradient(280px circle at ${x}px ${y}px, ${spotColor}, transparent 80%)`;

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
        'group/card relative overflow-hidden rounded-2xl border transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5',
        dark
          ? 'border-[#1F2A44] bg-[#111827]/92 backdrop-blur-md hover:border-[#4F6BFF]/50 shadow-[0_18px_48px_-32px_rgba(0,0,0,0.85)]'
          : 'border-[#E3E8F2] bg-white/90 backdrop-blur-md hover:border-[#1C2BFF]/35 shadow-[0_14px_38px_-28px_rgba(11,15,25,0.22)]',
        className,
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover/card:opacity-100"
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
    <div className="space-y-4">
      <div className={`grid gap-4 ${gridClass}`}>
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
                'text-left rounded-2xl border p-5 sm:p-6 transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer',
                isSelected
                  ? dark
                    ? 'border-[#5B7BFF] bg-[#141D33] shadow-[0_14px_34px_-22px_rgba(91,123,255,0.5)]'
                    : 'border-[#1C2BFF] bg-white shadow-[0_16px_38px_-24px_rgba(28,43,255,0.28)]'
                  : dark
                    ? 'border-[#1F2A44] bg-[#0F1626]/90 hover:border-[#3B4B72]'
                    : 'border-[#E3E8F2] bg-white/88 backdrop-blur-md hover:border-[#B9C5FF]',
              )}
            >
              <div className="space-y-2.5 w-full">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'font-label text-xs font-semibold tabular-nums',
                      isSelected
                        ? dark
                          ? 'text-[#8FA6FF]'
                          : 'text-[#1C2BFF]'
                        : dark
                          ? 'text-[#7D8DA8]'
                          : 'text-[#6B7891]',
                    )}
                  >
                    {num}
                    {item.badge ? ` · ${item.badge}` : ''}
                  </span>
                  <ArrowUpRight
                    className={cn(
                      'w-3.5 h-3.5 shrink-0 transition-transform duration-200',
                      isSelected
                        ? dark
                          ? 'text-[#8FA6FF] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#1C2BFF] translate-x-0.5 -translate-y-0.5'
                        : 'opacity-30',
                    )}
                    aria-hidden="true"
                  />
                </div>
                <h3
                  className={cn(
                    'font-display text-lg font-bold tracking-tight',
                    dark ? 'text-white' : 'text-[#0B0F19]',
                  )}
                >
                  {item.title}
                </h3>
                <p
                  className={cn(
                    'text-sm leading-relaxed',
                    dark ? 'text-[#A3B8CC]' : 'text-[#4A5670]',
                  )}
                >
                  {item.text}
                </p>
              </div>
              {item.footer && (
                <div
                  className={cn(
                    'pt-3 border-t text-xs font-medium w-full',
                    dark
                      ? 'border-[#1F2A44] text-[#C7D4FF]'
                      : 'border-[#E3E8F2] text-[#0B0F19]',
                  )}
                >
                  {item.footer}
                </div>
              )}
            </button>
          );
        })}
      </div>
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
              'rounded-2xl border transition-colors duration-200',
              dark
                ? isOpen
                  ? 'border-[#5B7BFF]/60 bg-[#141D33]'
                  : 'border-[#1F2A44] bg-[#111827]/90 hover:border-[#3B4B72]'
                : isOpen
                  ? 'border-[#1C2BFF]/35 bg-white shadow-[0_12px_32px_-24px_rgba(28,43,255,0.28)]'
                  : 'border-[#E3E8F2] bg-white/90 backdrop-blur-md hover:border-[#B9C5FF]',
            )}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
            >
              <span
                className={cn(
                  'font-display text-base sm:text-lg font-semibold tracking-tight',
                  dark ? 'text-white' : 'text-[#0B0F19]',
                )}
              >
                {faq.q}
              </span>
              <span
                className={cn(
                  'w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-colors',
                  isOpen
                    ? 'border-[#1C2BFF] bg-[#1C2BFF] text-white'
                    : dark
                      ? 'border-[#2A3555] text-[#A3B8CC]'
                      : 'border-[#E3E8F2] text-[#4A5670]',
                )}
              >
                {isOpen ? (
                  <Minus className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Plus className="w-4 h-4" aria-hidden="true" />
                )}
              </span>
            </button>
            <div
              className={cn(
                'grid transition-all duration-200 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
              )}
            >
              <div className="overflow-hidden">
                <p
                  className={cn(
                    'px-5 sm:px-6 pb-5 pt-3 border-t text-sm sm:text-[15px] leading-relaxed',
                    dark
                      ? 'border-[#1F2A44] text-[#A3B8CC]'
                      : 'border-[#E3E8F2] text-[#4A5670]',
                  )}
                >
                  {faq.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
