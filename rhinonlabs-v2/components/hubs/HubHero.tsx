import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DrawIn } from '@/components/doodles/DrawIn';
import { CurlyArrow, DotGrid, INK, ScribbleUnderline, Sparkle, Squiggle } from '@/components/doodles/HubDoodles';
import { HUB_ACCENT, HUB_FACTS, HUB_HERO_IMAGE, type HubId } from './hubVisuals';
import { LeadLink } from '@/components/lead/LeadLink';
import type { LeadFormId } from '@/lib/leadForms';

type Cta = { label: string; href: string };
/** The main button: a booking or contact href opens the scheduler or `form`, tagged `cta`. */
type PrimaryCta = Cta & { cta: string; form?: LeadFormId; interest?: string };

/**
 * Shared hero for the three hubs: copy on the left, the hub's illustration on a tilted
 * "sheet of paper" on the right, hand-drawn doodles around it, the four facts below.
 * The H1 is plain text (no scroll reveal) so it is readable before any script runs.
 */
export function HubHero({
  hub,
  eyebrow,
  heading,
  intro,
  primary,
  secondary,
  note,
}: {
  hub: HubId;
  eyebrow: string;
  heading: string;
  intro: string;
  primary: PrimaryCta;
  secondary?: Cta;
  note?: string;
}) {
  const accent = HUB_ACCENT[hub];
  const image = HUB_HERO_IMAGE[hub];
  const words = heading.trim().split(/\s+/);
  const lastWord = words.pop() ?? '';
  const lead = words.join(' ');

  return (
    <section className="relative isolate overflow-hidden px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pt-20">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_8%,rgba(91,123,255,0.15),transparent_48%),linear-gradient(180deg,#F7F9FF,white_85%)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-70 [background-image:radial-gradient(#CDD6F3_1.1px,transparent_1.3px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="mx-auto grid max-w-8xl items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-12 xl:gap-16">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DDE4FF] bg-white/85 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70] backdrop-blur">
            <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: accent.underline }} />
            {eyebrow}
          </p>
          <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#0B0F19] sm:text-6xl xl:text-[4.25rem]">
            {lead ? `${lead} ` : ''}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">{lastWord}</span>
              <DrawIn className="pointer-events-none absolute -bottom-[0.14em] left-[-3%] z-0 w-[106%]">
                <ScribbleUnderline color={accent.underline} className="h-auto w-full" />
              </DrawIn>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#4A5670]">{intro}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <LeadLink
              href={primary.href}
              cta={primary.cta}
              form={primary.form}
              interest={primary.interest}
              className="group inline-flex items-center gap-2 rounded-full bg-[#002C70] px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/15 transition hover:bg-[#001F52]"
            >
              {primary.label}
              <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </LeadLink>
            {secondary && (
              <Link
                href={secondary.href}
                className="group inline-flex items-center gap-2 rounded-full border border-[#D5DCEC] bg-white px-6 py-3.5 font-semibold text-[#0B0F19] transition hover:border-[#002C70] hover:text-[#002C70]"
              >
                {secondary.label}
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
          {note && <p className="mt-4 text-sm text-[#6B7891]">{note}</p>}
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          {/* Off-register pastel "print" behind the sheet, the sheet itself slightly tilted. */}
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rotate-[1.5deg] rounded-[2rem]" style={{ background: accent.tint }} />
          <div className="relative -rotate-[1.25deg] overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_70px_-40px_rgba(11,15,25,0.45)] ring-1 ring-[#E3E8F2]">
            {/* eslint-disable-next-line @next/next/no-img-element -- images are pre-sized WebP; next/image optimisation is off site-wide */}
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full"
            />
          </div>
          <DrawIn className="pointer-events-none absolute inset-0">
            <Sparkle fill={accent.tint} stroke={INK} className="absolute -left-5 -top-6 w-11" wait={0.2} />
            <Sparkle fill="#FFF1C9" stroke={INK} className="absolute -right-3 top-[38%] w-7" wait={0.55} />
            <Squiggle color={accent.stroke} className="absolute -bottom-7 left-[18%] w-24" wait={0.5} />
            <DotGrid color={accent.stroke} className="absolute -bottom-6 right-[8%] w-10 opacity-70" wait={0.7} />
            <CurlyArrow color={INK} className="absolute -left-[4.5rem] bottom-[12%] hidden w-24 -scale-y-100 xl:block" wait={0.9} />
          </DrawIn>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-8xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#E3E8F2] bg-[#E3E8F2] sm:grid-cols-4">
        {HUB_FACTS.map(([value, label]) => (
          <div key={label} className="bg-white px-5 py-6 sm:px-6">
            <p className="font-display text-3xl font-extrabold tracking-tight text-[#0B0F19]">{value}</p>
            <p className="mt-1 text-sm text-[#6B7891]">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
