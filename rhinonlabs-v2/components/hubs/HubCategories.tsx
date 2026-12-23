import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { getHubDirectory, groupAnchor } from '@/lib/navMenus';
import { DrawIn } from '@/components/doodles/DrawIn';
import { INK, OffsetRing, Sparkle, Squiggle } from '@/components/doodles/HubDoodles';
import { CATEGORY_VISUALS, HUB_NOUN, type HubId, type HubImage } from './hubVisuals';

/**
 * Per-row colours, cycled, from the TemplateDoodles palette: pastel tint for the print
 * behind the illustration, stroke for doodles, and a darker shade of the same hue for
 * small text so it passes WCAG AA contrast on white.
 */
const ROW_COLOURS: { tint: string; stroke: string; text: string }[] = [
  { tint: '#DDE4FF', stroke: '#002C70', text: '#002C70' },
  { tint: '#CCF5EE', stroke: '#14B8A6', text: '#0F766E' },
  { tint: '#FFF1C9', stroke: '#F5B700', text: '#8A6A00' },
  { tint: '#FFE0DA', stroke: '#FF7A66', text: '#C2412D' },
];

const titleCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

/** Mid-sentence form of a group name: lower-case the first letter unless it starts with an acronym ("AI development"). */
const inSentence = (s: string) => (/^[A-Z]{2,}/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

/**
 * Every published page of a hub, grouped by menu group, one illustrated row per group.
 * Replaces the plain HubDirectory list and keeps its anchors: the section is #all and
 * each group is #<groupAnchor>, which the mega-menu "See all" links point at.
 */
export default async function HubCategories({
  hub,
  eyebrow,
  title,
  intro,
}: {
  hub: HubId;
  eyebrow: string;
  title: string;
  intro: string;
}) {
  const groups = await getHubDirectory(hub);
  if (!groups.length) return null;
  const [one, many] = HUB_NOUN[hub];

  return (
    <section id="all" className="scroll-mt-28 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-8xl">
        <div className="max-w-3xl">
          <p className="font-label text-xs font-semibold uppercase tracking-[0.16em] text-[#002C70]">{eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-5xl">{title}</h2>
          <p className="mt-4 text-lg leading-8 text-[#4A5670]">{intro}</p>
        </div>

        <nav aria-label={`${eyebrow} by category`} className="mt-8 flex flex-wrap gap-2.5">
          {groups.map((group, i) => {
            const visual = CATEGORY_VISUALS[hub][group.title.toUpperCase()];
            return (
              <a
                key={group.title}
                href={`#${groupAnchor(group.title)}`}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E1E6F0] bg-white px-4 py-2 text-sm font-semibold text-[#0B0F19] transition hover:border-[#002C70] hover:text-[#002C70]"
              >
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: ROW_COLOURS[i % ROW_COLOURS.length].stroke }} />
                {visual?.title ?? titleCase(group.title)}
                <span className="font-label text-xs font-medium text-[#6B7891]">{group.items.length}</span>
              </a>
            );
          })}
        </nav>

        <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
          {groups.map((group, i) => {
            const visual = CATEGORY_VISUALS[hub][group.title.toUpperCase()];
            const colours = ROW_COLOURS[i % ROW_COLOURS.length];
            const flip = i % 2 === 1;
            const name = visual?.title ?? titleCase(group.title);
            const overview = group.href && !group.href.includes('#') ? group.href : null;
            return (
              <div key={group.title} id={groupAnchor(group.title)} className="grid scroll-mt-28 items-start gap-10 lg:grid-cols-12 lg:gap-16">
                {visual && (
                  <div className={`lg:sticky lg:top-28 lg:col-span-5 ${flip ? 'lg:order-last' : ''}`}>
                    <CategoryArt image={visual.image} tint={colours.tint} stroke={colours.stroke} tilt={flip ? 1.25 : -1.25} />
                  </div>
                )}
                <div className={visual ? 'lg:col-span-7' : 'lg:col-span-12'}>
                  <p className="font-label text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: colours.text }}>
                    {`${String(i + 1).padStart(2, '0')} · ${group.items.length} ${group.items.length === 1 ? one : many}`}
                  </p>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl">{name}</h3>
                  {visual && <p className="mt-3 max-w-2xl text-lg leading-8 text-[#4A5670]">{visual.description}</p>}
                  {overview && (
                    <Link href={overview} className="group mt-4 inline-flex items-center gap-1.5 font-semibold text-[#002C70]">
                      {`See the ${inSentence(name)} overview`}
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                  <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group/item flex h-full items-center justify-between gap-3 rounded-2xl border border-[#E6EAF3] bg-white px-4 py-3.5 text-[15px] font-semibold leading-snug text-[#0B0F19] transition hover:border-[#AAB8FF] hover:bg-[#F8FAFF] hover:text-[#002C70]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight size={16} className="shrink-0 text-[#9AA5B8] transition group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[#002C70]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Illustration on a tilted white sheet over an off-register pastel print, with a few doodles. */
function CategoryArt({ image, tint, stroke, tilt }: { image: HubImage; tint: string; stroke: string; tilt: number }) {
  return (
    <div className="relative mx-auto max-w-[560px]">
      <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem]" style={{ background: tint }} />
      <div className="relative overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-[#E3E8F2]" style={{ transform: `rotate(${tilt}deg)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- images are pre-sized WebP; next/image optimisation is off site-wide */}
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="block h-auto w-full" />
      </div>
      <DrawIn className="pointer-events-none absolute inset-0">
        <Sparkle fill={tint} stroke={INK} className={`absolute -top-5 w-9 ${tilt < 0 ? '-right-3' : '-left-4'}`} />
        <Squiggle color={stroke} className={`absolute -bottom-6 w-20 ${tilt < 0 ? 'left-8' : 'right-8'}`} wait={0.5} />
        <OffsetRing fill={tint} stroke={INK} className={`absolute top-[42%] hidden w-8 sm:block ${tilt < 0 ? '-left-5' : '-right-5'}`} wait={0.7} />
      </DrawIn>
    </div>
  );
}
