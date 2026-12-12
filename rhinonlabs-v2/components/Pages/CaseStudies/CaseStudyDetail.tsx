import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { CaseStudy } from "@/lib/api";
import { MarkdownRenderer } from "@/components/Common/Markdown/MarkdownRenderer";
import { BlockRenderer } from "@/components/Common/Blog/BlockRenderer";
import { TableOfContents } from "@/components/Common/Blog/TableOfContents";
import { BlogSideRail } from "@/components/Common/Blog/BlogSideRail";
import { extractToc } from "@/components/Common/Blog/blocks";
import StickyCallButton from "@/components/Common/CTA/StickyCallButton";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import { SCHEMA_IDS } from "@/lib/site";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.rhinonlabs.com";

export default function CaseStudyDetail({ caseStudy }: { caseStudy: CaseStudy }) {
  const category = caseStudy.category || caseStudy.industry || "Case Study";
  const blocks = caseStudy.contentBlocks?.length ? caseStudy.contentBlocks : null;
  const toc = blocks ? extractToc(blocks) : [];
  const cover = caseStudy.image || caseStudy.images?.[0];
  const gallery = (caseStudy.images || []).filter((img) => img !== cover);
  const pageUrl = `${SITE_URL}/case-studies/${caseStudy.slug}`;
  const stats = caseStudy.stats || [];

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: caseStudy.title,
    name: caseStudy.title,
    description: caseStudy.description,
    ...(cover ? { image: [cover] } : {}),
    ...(caseStudy.date ? { datePublished: caseStudy.date } : {}),
    author: { "@type": "Organization", "@id": SCHEMA_IDS.organization, name: "Rhinon Labs", url: SITE_URL },
    publisher: { "@id": SCHEMA_IDS.organization },
    creator: {
      "@type": "Organization",
      "@id": SCHEMA_IDS.organization,
      name: "Rhinon Labs",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Case Studies", item: `${SITE_URL}/case-studies` },
      { "@type": "ListItem", position: 3, name: caseStudy.title, item: pageUrl },
    ],
  };

  return (
    <div className="text-[#0B0F19] overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-24">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-xs sm:text-sm text-[#6B7891]">
          <Link href="/case-studies" className="font-semibold text-[#0B0F19] hover:text-[#1C2BFF] transition-colors">
            Case Studies
          </Link>
          <span>/</span>
          <span>{category}</span>
          <span>/</span>
          <span className="truncate text-[#4A5670]">{caseStudy.title}</span>
        </nav>

        {/* 3-column layout */}
        <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)_270px] lg:gap-10 xl:gap-12 relative">
          {/* Left TOC */}
          <aside className="hidden lg:block self-start sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto">
            <TableOfContents items={toc} />
          </aside>

          {/* Main article */}
          <article className="min-w-0">
            <EyebrowPill className="mb-4">{category}</EyebrowPill>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#0B0F19] leading-[1.08] tracking-[-0.035em] mb-5">
              {caseStudy.title}
            </h1>
            <p className="text-base sm:text-lg text-[#4A5670] leading-relaxed mb-8">
              {caseStudy.description}
            </p>

            {/* Project facts row */}
            <div className="mb-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-gray-200/80 py-6">
              {caseStudy.client && <Fact label="Client" value={caseStudy.client} />}
              {caseStudy.industry && <Fact label="Industry" value={caseStudy.industry} />}
              {caseStudy.timeline && <Fact label="Timeline" value={caseStudy.timeline} />}
              {caseStudy.date && <Fact label="Date" value={caseStudy.date} />}
              {caseStudy.liveLink && (
                <a
                  href={caseStudy.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Headline stats */}
            {stats.length > 0 && (
              <div className="mb-10 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {stats.map((stat, i) => (
                  <div
                    key={i}
                    className="rounded-3xl brand-card-glow border border-gray-200/80 p-5 sm:p-6"
                  >
                    <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19] tabular-nums">
                      {stat.value}
                      <span className="text-lg text-[#1C2BFF]">{stat.suffix}</span>
                    </p>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4A5670]">{stat.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Cover image */}
            {cover && (
              <div className="relative mb-12 aspect-video w-full overflow-hidden rounded-3xl border border-gray-200/80 bg-[#F2F5FC]">
                <Image
                  src={cover}
                  alt={caseStudy.title}
                  fill
                  priority
                  sizes="(min-width: 1280px) 760px, (min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            {/* Mobile TOC */}
            <TableOfContents items={toc} variant="mobile" />

            {/* Body */}
            {blocks ? (
              <BlockRenderer blocks={blocks} />
            ) : caseStudy.content ? (
              <MarkdownRenderer content={caseStudy.content} />
            ) : null}

            {/* Gallery */}
            {gallery.length > 0 && (
              <div className="mt-12 space-y-6">
                {gallery.map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-video w-full overflow-hidden rounded-3xl border border-gray-200/80 bg-[#F2F5FC]"
                  >
                    <Image
                      src={img}
                      alt={`${caseStudy.title} screenshot ${i + 1}`}
                      fill
                      sizes="(min-width: 1280px) 760px, (min-width: 1024px) 60vw, 100vw"
                      quality={85}
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Outcome / Quote (Sleek Dark Card) */}
            {(caseStudy.quote || caseStudy.result) && (
              <div className="mt-14 rounded-3xl bg-[#0B0F19] text-white border border-white/10 p-7 sm:p-9 space-y-4 shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)]">
                <EyebrowPill tone="dark">Verified Outcome</EyebrowPill>
                {caseStudy.result && (
                  <p className="font-display text-xl font-extrabold tracking-[-0.02em] text-white">
                    {caseStudy.result}
                  </p>
                )}
                {caseStudy.quote && (
                  <p className="text-base italic leading-relaxed text-[#CBD5E1]">
                    &ldquo;{caseStudy.quote}&rdquo;
                  </p>
                )}
              </div>
            )}

            {/* Mobile Side Rail */}
            <div className="mt-12 lg:hidden">
              <BlogSideRail
                url={pageUrl}
                heading="Want results like this for your product?"
                subheading="Tell us what you're building — we'll tell you what it'll take to ship it."
                ctaLabel="Start a Project"
              />
            </div>

            {/* Bottom Contact CTA */}
            <div className="mt-16 rounded-3xl brand-gradient p-8 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-[0_28px_70px_-38px_rgba(28,43,255,0.55)]">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-white/90">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="font-label text-[11px] uppercase tracking-[0.14em]">
                    Real Project · Real Results
                  </span>
                </div>
                <p className="font-display text-2xl font-extrabold tracking-[-0.025em] text-white">
                  Ready to build something like this?
                </p>
              </div>
              <Link
                href="/contact-us"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F2F5FC] px-7 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors shrink-0"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 text-[#1C2BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </article>

          {/* Right sticky rail */}
          <aside className="hidden lg:block self-start sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto">
            <BlogSideRail
              url={pageUrl}
              heading="Want results like this for your product?"
              subheading="Tell us what you're building — we'll tell you what it'll take to ship it."
              ctaLabel="Start a Project"
            />
          </aside>
        </div>
      </div>

      <StickyCallButton />
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-label text-[10px] uppercase tracking-[0.14em] text-[#6B7891]">{label}</p>
      <p className="mt-1 text-sm font-semibold text-[#0B0F19]">{value}</p>
    </div>
  );
}
