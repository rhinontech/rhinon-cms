import { METRICS_STRIP } from '@/data/rhinonData';

/**
 * Static stats strip shown under the hero on every service page. Uses the same published
 * figures as the home page (METRICS_STRIP), so the numbers stay consistent site-wide.
 */
export function ServiceStats() {
  return (
    <section aria-label="Rhinon Labs in numbers" className="border-b border-[#E3E8F2] bg-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-[#E3E8F2]">
        {METRICS_STRIP.map((m) => (
          <div key={m.brand} className="pr-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1C2BFF]">{m.brand}</dt>
            <dd className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl xl:text-4xl">
              {m.value}
            </dd>
            <dd className="mt-1 text-sm text-[#4A5670]">{m.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
