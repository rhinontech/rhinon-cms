import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadTrigger } from '@/components/lead/LeadTrigger';
import { ArrowRight, Calculator, FileText, Wrench } from 'lucide-react';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';
import { getBlogs, getCaseStudies } from '@/lib/api';
import { SITE_URL } from '@/lib/site';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Resources, Calculators, Articles & Case Studies | Rhinon Labs',
  description:
    'Explore free AI & CRM ROI calculators, engineering tools, in-depth technical articles, and real client case studies from Rhinon Labs.',
  alternates: { canonical: `${SITE_URL}/resources` },
};

const RESOURCE_METRICS = [
  { value: 'Free', label: 'Tools & calculators' },
  { value: 'AI', label: 'Cost & ROI models' },
  { value: 'Live', label: 'Case studies' },
  { value: 'Deep', label: 'Engineering guides' },
  { value: '12 h', label: 'Senior architect reply' },
];

const TOOLS_AND_CALCULATORS = [
  {
    href: '/ai-cost-calculator',
    badge: 'Calculator',
    title: 'AI Cost Calculator',
    description:
      'Estimate monthly token usage, model routing costs, and hosting budgets before you build.',
    icon: 'calculator' as const,
  },
  {
    href: '/tools/crm-roi-calculator',
    badge: 'ROI Tool',
    title: 'CRM ROI Calculator',
    description:
      'Model time saved and revenue impact from automating lead routing, follow-ups, and CRM ops.',
    icon: 'calculator' as const,
  },
  {
    href: '/get-a-proposal',
    badge: 'Estimate',
    title: 'Request a Project Estimate',
    description:
      'Share your goals and get a scoped sprint plan and timeline from a senior architect.',
    icon: 'file' as const,
  },
];

const PANEL_COLORS = ['#7A1747', '#002C70', '#4E23B2', '#17145A'];
const CASE_PANEL_COLORS = ['#17145A', '#4E23B2', '#002C70', '#7A1747'];

function ToolIcon({ kind }: { kind: 'calculator' | 'wrench' | 'file' }) {
  if (kind === 'calculator') {
    return <Calculator className="h-6 w-6 text-[#002C70]" aria-hidden="true" />;
  }
  if (kind === 'wrench') {
    return <Wrench className="h-6 w-6 text-[#4E23B2]" aria-hidden="true" />;
  }
  return <FileText className="h-6 w-6 text-[#7A1747]" aria-hidden="true" />;
}

export default async function ResourcesPage() {
  const [blogs, caseStudies] = await Promise.all([
    getBlogs().catch(() => []),
    getCaseStudies().catch(() => []),
  ]);

  const topBlogs = blogs.slice(0, 3);
  const topCases = caseStudies.slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      <main className="mx-auto max-w-8xl box-content space-y-16 px-4 py-12 sm:space-y-20 sm:px-6 sm:py-16 lg:px-8">
        {/* Hero */}
        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-10 lg:p-12">
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
            <Link href="/" className="transition-colors hover:text-[#002C70]">
              Home
            </Link>{' '}
            / Resources
          </p>

          <div className="mt-5">
            <EyebrowPill>Guides, Tools &amp; Proof</EyebrowPill>
          </div>

          <ScrollRevealText
            as="h1"
            text="Resources to Plan, Estimate, and Ship Better Software"
            accentLastWord
            className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
            Interactive <strong className="font-semibold text-[#0B0F19]">calculators</strong>,
            engineering playbooks, and real{' '}
            <strong className="font-semibold text-[#0B0F19]">case studies</strong> — everything you
            need before scoping your next web, SaaS, or AI build.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#tools"
              className="rounded-full bg-[#002C70] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#001F52] hover:shadow-lg hover:shadow-[#002C70]/25"
            >
              Explore Tools
            </a>
            <a
              href="#articles"
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70]/40 hover:bg-[#EEF3FF]"
            >
              Read Articles →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {RESOURCE_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-[#0B0F19] p-3.5 text-white last:col-span-2 sm:p-4 sm:last:col-span-1"
              >
                <div className="font-display text-lg font-extrabold sm:text-2xl">{m.value}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-white/75 sm:mt-1 sm:text-xs">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 1: Tools & Calculators */}
        <section id="tools" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
                Tools &amp; Calculators
              </p>
              <ScrollRevealText
                as="h2"
                text="Interactive estimators for AI costs and automation ROI."
                className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
              />
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-4 py-2 text-xs font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70]/40 hover:text-[#002C70]"
            >
              <span>See all tools</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TOOLS_AND_CALCULATORS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[#DCE3F2] bg-[#F0F3FA] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#002C70]/40 hover:bg-white hover:shadow-lg active:scale-[0.99] sm:p-6"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E3E8F2] bg-white shadow-xs transition-transform group-hover:scale-105 [&_svg]:h-7 [&_svg]:w-7">
                      <ToolIcon kind={tool.icon} />
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-3 py-1 font-label text-[11px] font-semibold text-[#002C70] ring-1 ring-[#E3E8F2]">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0B0F19] transition-colors group-hover:text-[#002C70] sm:text-xl">
                    {tool.title}
                  </h3>
                  <p className="mt-2 break-words text-sm leading-relaxed text-[#1F2937]">
                    {tool.description}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center text-sm font-semibold text-[#002C70] group-hover:underline">
                  Open {tool.title} →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 2: Engineering Articles */}
        <section id="articles" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
                Engineering Articles
              </p>
              <ScrollRevealText
                as="h2"
                text="Deep dives on AI systems, architecture, and product delivery."
                className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
              />
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#002C70] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#001F52]"
            >
              <span>See all articles</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {topBlogs.length > 0 ? (
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:mx-auto lg:grid lg:max-w-5xl lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0">
              {topBlogs.map((blog) => {
                const imgSrc = blog.coverImage;
                return (
                  <Link
                    key={blog.slug}
                    href={`/blogs/${blog.slug}`}
                    className="group flex h-full w-[82vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#E3E8F2] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#002C70]/40 hover:shadow-lg active:scale-[0.99] lg:w-auto lg:max-w-none"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-[#F5F7FC]">
                      {imgSrc ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={imgSrc}
                          alt={blog.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#EEF3FF] px-4 text-center font-display text-sm font-bold text-[#002C70]">
                          Rhinon Labs Article
                        </div>
                      )}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between p-5">
                      <div className="min-w-0">
                        <span className="inline-block max-w-full truncate rounded-full bg-[#EEF3FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#002C70]">
                          {blog.category || 'Engineering'}
                        </span>
                        <h3 className="mt-3 line-clamp-2 break-words font-display text-lg font-bold leading-snug text-[#0B0F19] transition-colors group-hover:text-[#002C70]">
                          {blog.title}
                        </h3>
                        {blog.excerpt && (
                          <p className="mt-2 line-clamp-2 break-words text-sm leading-relaxed text-[#4A5670]">
                            {blog.excerpt}
                          </p>
                        )}
                      </div>
                      <span className="mt-5 inline-flex items-center text-sm font-semibold text-[#002C70] group-hover:underline">
                        Read article →
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E3E8F2] bg-[#F5F7FC] p-6 text-sm text-[#4A5670]">
              Articles are coming soon. Visit{' '}
              <Link href="/blogs" className="font-semibold text-[#002C70] hover:underline">
                /blogs
              </Link>{' '}
              for updates.
            </div>
          )}
        </section>

        {/* Section 3: Case Studies */}
        <section id="case-studies" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
                Case Studies
              </p>
              <ScrollRevealText
                as="h2"
                text="Real products and systems shipped for founders and teams."
                className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
              />
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#002C70] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#001F52]"
            >
              <span>See all case studies</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {topCases.length > 0 ? (
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:mx-auto lg:grid lg:max-w-5xl lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:pb-0">
              {topCases.map((cs, idx) => {
                const bg = CASE_PANEL_COLORS[idx % CASE_PANEL_COLORS.length];
                const topGradients = [
                  'from-[#FDE6EE] via-[#FFF6EC] to-[#EFE8FF]',
                  'from-[#FFE9DE] via-[#FFF6F2] to-[#E6ECFF]',
                  'from-[#E8F2FF] via-[#F5F8FF] to-[#EDE5FF]',
                  'from-[#FFE7EC] via-[#FFF4EE] to-[#EAE6FF]',
                ];
                const topGrad = topGradients[idx % topGradients.length];
                const imgSrc = cs.image || cs.images?.[0];
                const sector = cs.industry || cs.category || 'Case Study';
                const domain = cs.liveLink
                  ? cs.liveLink.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]
                  : null;
                const headline =
                  cs.title === 'SR Fitout'
                    ? 'Marketing site, client project-intake portal, and admin dashboard.'
                    : cs.description || cs.title;
                const facts: { value: string; label: string }[] = [];
                if (domain) facts.push({ value: domain, label: 'Live in production' });
                if (cs.timeline) facts.push({ value: cs.timeline, label: 'From kick-off to launch' });
                if (facts.length === 0) facts.push({ value: sector, label: 'Industry' });
                const tags = [cs.category, cs.industry, 'PRODUCTION']
                  .filter((t): t is string => Boolean(t))
                  .slice(0, 3);
                return (
                  <Link
                    key={cs.slug}
                    href={`/case-studies/${cs.slug}`}
                    className="group flex h-full w-[82vw] max-w-[320px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-32px_rgba(11,15,25,0.6)] transition-transform duration-300 hover:-translate-y-1 active:scale-[0.99] lg:w-auto lg:max-w-none"
                  >
                    {/* Gradient top + badge row + macOS browser frame */}
                    <div className={`bg-gradient-to-br ${topGrad} px-4 pt-4`}>
                      <div className="flex items-center justify-between gap-2 pb-3">
                        <span className="min-w-0 truncate rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B0F19] shadow-xs">
                          {sector}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#002C70] shadow-xs">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#002C70]" />
                          Live
                        </span>
                      </div>

                      <div className="overflow-hidden rounded-t-xl border border-b-0 border-black/10 bg-white shadow-sm">
                        <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#F8FAFC] px-2.5 py-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                          <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                          <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                        </div>
                        <div className="relative h-36 w-full overflow-hidden bg-[#F5F7FC]">
                          {imgSrc ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={imgSrc}
                              alt={cs.title}
                              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#EEF3FF] px-3 text-center font-display text-xs font-bold text-[#002C70]">
                              {cs.title}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Colored bottom panel (exact LabsBlocks proportions) */}
                    <div
                      className="flex min-w-0 flex-1 flex-col p-6 text-white"
                      style={{ backgroundColor: bg }}
                    >
                      <div className="min-w-0">
                        <span className="inline-block max-w-full truncate rounded-lg bg-white px-3 py-1 font-display text-xs font-bold text-[#0B0F19]">
                          {cs.title}
                        </span>
                        <h3 className="mt-4 line-clamp-3 break-words font-display text-[17px] font-bold leading-snug text-white">
                          {headline}
                        </h3>
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/20 py-5">
                        {facts.slice(0, 2).map((f) => (
                          <div key={f.label} className="min-w-0">
                            <p className="truncate font-display text-base font-extrabold leading-tight sm:text-[18px]">
                              {f.value}
                            </p>
                            <p className="mt-1 text-xs leading-5 text-white/75">{f.label}</p>
                          </div>
                        ))}
                      </div>

                      <p className="mt-auto pt-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">
                        {tags.join('  •  ')}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E3E8F2] bg-[#F5F7FC] p-6 text-sm text-[#4A5670]">
              Case studies are coming soon. Visit{' '}
              <Link href="/case-studies" className="font-semibold text-[#002C70] hover:underline">
                /case-studies
              </Link>{' '}
              for updates.
            </div>
          )}
        </section>
      </main>

      <ScrollPanel tone="gradient" className="py-14 sm:py-20">
        <div className={`${PANEL_CONTAINER} px-4 text-center sm:px-6`}>
          <ScrollRevealText
            as="h2"
            text="Ready to Scope Your Next Build?"
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/85 sm:text-base">
            Book a 30-minute discovery call and get a clear architecture plan and sprint estimate.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <LeadTrigger
              schedule cta="resources.final"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#002C70] transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span>Schedule 30-Min Call</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </LeadTrigger>
          </div>
        </div>
      </ScrollPanel>
      {/* Breathing room between the last panel and the footer */}
      <div aria-hidden="true" className="h-16 sm:h-24" />
    </div>
  );
}
