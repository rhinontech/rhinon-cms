import { ArrowRight } from 'lucide-react';
import { DrawIn } from '@/components/doodles/DrawIn';
import { SpotDoodle, type SpotIcon } from '@/components/doodles/HubDoodles';
import { LeadLink } from '@/components/lead/LeadLink';
import type { LeadFormId } from '@/lib/leadForms';

export interface HubStart {
  label: string;
  title: string;
  text: string;
  meta: string;
  /** A link to the contact or booking page opens `form` or the scheduler in place. */
  href: string;
  form?: LeadFormId;
  icon: SpotIcon;
}

/** Pastel fill + accent per card, in the TemplateDoodles palette. */
const SPOT_COLOURS: Record<SpotIcon, { fill: string; accent: string }> = {
  idea: { fill: '#FFF1C9', accent: '#F5B700' },
  estimate: { fill: '#CCF5EE', accent: '#14B8A6' },
  build: { fill: '#DDE4FF', accent: '#FF7A66' },
  team: { fill: '#FFE0DA', accent: '#7C5CFF' },
};

/** "Ways to start": four entry points, each with a hand-drawn spot illustration. */
export function HubWaysToStart({ title, intro, items }: { title: string; intro: string; items: HubStart[] }) {
  return (
    <section className="bg-[#F5F7FC] px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-8xl">
        <div className="max-w-2xl">
          <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-[#002C70]">Ways to start</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-5xl">{title}</h2>
          <p className="mt-4 text-lg leading-8 text-[#4A5670]">{intro}</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const colours = SPOT_COLOURS[item.icon];
            return (
              <LeadLink
                href={item.href}
                key={item.title}
                cta={`hub.start.${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                form={item.form}
                ctaLabel={item.meta}
                className="group flex min-h-72 flex-col rounded-3xl border border-[#E3E8F2] bg-white p-6 transition hover:-translate-y-1 hover:border-[#C9D3F2] hover:shadow-[0_24px_50px_-30px_rgba(11,15,25,0.35)]"
              >
                <DrawIn className="-ml-1 h-20 w-20">
                  <SpotDoodle icon={item.icon} fill={colours.fill} accent={colours.accent} className="h-full w-full transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
                </DrawIn>
                <span className="mt-5 font-label text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B7891]">{item.label}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B0F19]">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#5D6980]">{item.text}</p>
                <span className="mt-6 flex items-center justify-between border-t border-[#E3E8F2] pt-4 text-sm font-semibold text-[#0B0F19] group-hover:text-[#002C70]">
                  {item.meta}
                  <ArrowRight size={16} className="text-[#002C70] transition-transform group-hover:translate-x-1" />
                </span>
              </LeadLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}

