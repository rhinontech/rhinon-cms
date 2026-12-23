/* eslint-disable @typescript-eslint/no-explicit-any */
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Check, X, Building2, HeartPulse, Landmark, ShoppingBag, Truck, GraduationCap,
  Factory, Plane, Home, Briefcase, Cpu, Store, Stethoscope, HardHat, Leaf, Users,
} from "lucide-react";
import { ServiceStats } from "@/components/labs/ServiceStats";
import { ExplainerDoodle, FaqDoodle, HeroBackdrop, SectionDoodles, conceptsFor, themeFor, type HeroConcept } from "@/components/doodles/TemplateDoodles";
import { TemplateFaqList } from "@/components/TemplateInteractiveUI";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { ReferenceList, WorkCarousel, type WorkCard } from "@/components/labs/LabsBlocks";
import techLogos from "@/data/techLogos.json";
import type { SharedData } from "@/types/servicePage";
import { visibleOffices } from "@/lib/utils";
import { LeadTrigger } from "@/components/lead/LeadTrigger";
import { leadRouteFor } from "@/components/lead/LeadLink";
import type { LeadFormId } from "@/lib/leadForms";

/**
 * One template for every keyword page (services, solutions, industries, healthcare, AI,
 * hire-developers, technologies, regional). Section rhythm follows long-form agency pages:
 * hero → answers panel → explainer → offerings → delivered work → testimonials → CTA →
 * how we build (dark) → process → tools → industries → comparison → pricing → models → FAQ (dark).
 * Case studies, testimonials, hero concepts/backgrounds and default models are common blocks from admin.
 */

type T = { title: string; text: string };
/** A card that can link its title to a deeper page (descriptive anchor text, no "learn more"). */
type LinkedT = T & { href?: string };
type PageLink = { label: string; href: string };
/** Per-page override for a section's eyebrow / heading / intro; anything left out keeps the template default. */
type Heading = { eyebrow?: string; title?: string; intro?: string };
type HeadingKey = "offerings" | "work" | "how" | "process" | "tech" | "industries" | "models" | "faqs";
/** Per-page CTA wording, so one page can use a single primary message everywhere. Omitted => template defaults. */
type PageCta = { primary?: string; href?: string; secondary?: PageLink; band?: { title?: string; text?: string } };
const has = <X,>(a?: X[] | null): a is X[] => Array.isArray(a) && a.length > 0;
const BLUE = "#002C70";
/** Labels that promise a call ("Book a Call", "Book a 30-minute call") open the scheduler, not a form. */
const BOOKS_A_CALL = /\bbook\b.*\bcall\b/i;
const slugOf = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type LabsFamily =
  | "services" | "solutions" | "industries" | "healthcare" | "ai-ml" | "ai-platforms"
  | "hire-developers" | "technologies" | "regional";

export const CRUMB: Record<LabsFamily, { label: string; href: string }> = {
  services: { label: "Services", href: "/services" },
  "ai-ml": { label: "AI Solutions", href: "/solutions" },
  solutions: { label: "AI Solutions", href: "/solutions" },
  industries: { label: "Industries", href: "/industries" },
  healthcare: { label: "Healthcare", href: "/industries" },
  "ai-platforms": { label: "AI Platforms", href: "/ai-platforms" },
  "hire-developers": { label: "Hire Developers", href: "/hire-developers" },
  technologies: { label: "Technologies", href: "/technologies" },
  regional: { label: "Rhinon Labs", href: "/about" },
};

const BG_KEY: Record<LabsFamily, string> = {
  services: "services", technologies: "services", regional: "services", solutions: "solutions",
  industries: "industries", healthcare: "healthcare", "ai-ml": "ai", "ai-platforms": "ai", "hire-developers": "dev",
};

const DEFAULT_MODELS = [
  { title: "Assessment first", text: "A short paid review that ends in a prioritised plan and a fixed price for the work.", bestFor: "Teams that know something hurts but not exactly what to build." },
  { title: "Fixed-price build", text: "We build to an agreed scope with dated milestones and weekly demos on staging.", bestFor: "A clear scope you can describe today.", featured: true },
  { title: "Dedicated engineers", text: "Engineers join your team for ongoing roadmap work, from $23 per hour.", bestFor: "Growing teams without a full-time hire yet." },
];

const INDUSTRY_ICONS: [RegExp, typeof Building2][] = [
  [/health|clinic|medical|care|pharma/i, HeartPulse], [/fintech|bank|financ|insur|lend/i, Landmark],
  [/commerce|retail|d2c|shop/i, ShoppingBag], [/logistic|fleet|transport|supply/i, Truck],
  [/edu|learn|school/i, GraduationCap], [/manufactur|industrial/i, Factory], [/travel|hospitality|hotel/i, Plane],
  [/real estate|property|home/i, Home], [/construct|contech|build/i, HardHat], [/saas|software|tech/i, Cpu],
  [/restaurant|food|grocery/i, Store], [/dental|vet|pet/i, Stethoscope], [/agri|energy|climate/i, Leaf],
  [/hr|recruit|staff/i, Users], [/legal|professional|agency/i, Briefcase],
];
const LOGOS = techLogos as Record<string, string>;
const FAMILY_TAGS: Record<string, string[]> = {
  services: ["Product", "Web", "App"], solutions: ["AI", "Automation", "Workflow"], industries: ["Industry", "App", "Platform"],
  healthcare: ["Healthcare", "App", "Integrations"], ai: ["AI", "Agents", "Platform"], dev: ["Engineering", "Team", "Tools"],
};
const conceptFamily = (f: LabsFamily) => ({ "ai-ml": "ai", "ai-platforms": "ai", "hire-developers": "dev", technologies: "services", regional: "services" } as Record<string, string>)[f] ?? f;
/** A short card headline: the title's tagline after a dash, else the description up to its first clause break. */
const headlineFor = (title: string, description = "") => {
  const tagline = title.split(/\s[—–-]\s/)[1];
  if (tagline) return tagline;
  const clause = description.split(/\s[—–]\s|(?<=[.!?])\s/)[0];
  if (clause.length <= 110) return clause.replace(/[.,;:]$/, "");
  return clause.slice(0, 110).replace(/\s+\S*$/, "") + "…";
};
/** Only real custom domains count as a fact; preview hosts do not. */
const domain = (u?: string) => {
  try {
    const h = u ? new URL(u).hostname.replace(/^www\./, "") : "";
    return /\.(vercel|netlify|herokuapp|pages)\.(app|com|dev)$/.test(h) ? "" : h;
  } catch { return ""; }
};
const TAG_WORDS: [RegExp, string][] = [
  [/\bsaas\b/i, "SaaS"], [/\b(app|mobile)\b/i, "App"], [/\b(site|web)\b/i, "Web"], [/\bportal\b/i, "Portal"],
  [/\b(ai|agent)\b/i, "AI"], [/\bplatform\b/i, "Platform"], [/\bcommunity|social\b/i, "Community"], [/\bdesign\b/i, "Design"],
];
const shortTags = (text: string) => {
  const t = TAG_WORDS.filter(([r]) => r.test(text)).map(([, w]) => w);
  return [...new Set(t.length ? t : ["Design", "Build"])].slice(0, 3);
};

function workCards(shared: SharedData, family: LabsFamily, concepts?: HeroConcept[]): WorkCard[] {
  const live: WorkCard[] = (shared.projects ?? []).map((p) => {
    const facts = (p.stats ?? []).slice(0, 2);
    if (facts.length < 2 && p.timeline) facts.push({ value: p.timeline, label: "From kick-off to launch" });
    if (facts.length < 2 && domain(p.liveLink)) facts.push({ value: domain(p.liveLink), label: "Live in production" });
    const ownProduct = !p.client || /in-house|rhinon labs/i.test(p.client);
    return {
      kind: "live", name: ownProduct ? p.title.split(/\s[—–-]\s/)[0] : p.client!, headline: headlineFor(p.title, p.description),
      category: p.category, image: p.image, href: p.url, facts, tags: shortTags(`${p.tags.join(" ")} ${p.description ?? ""}`),
    };
  });
  const fam = conceptFamily(family);
  const concept: WorkCard[] = conceptsFor(family, concepts).slice(0, 5).map((c) => ({
    kind: "concept", name: c.name, headline: c.pitch || `${/^[aeiou]/i.test(c.what) ? "An" : "A"} ${c.what} concept.`,
    category: c.what.replace(/^\w/, (m) => m.toUpperCase()), image: c.src, facts: c.facts ?? [], tags: FAMILY_TAGS[fam] ?? FAMILY_TAGS.services,
  }));
  return [...live, ...concept];
}

const iconFor = (name: string) => (INDUSTRY_ICONS.find(([r]) => r.test(name))?.[1] ?? Building2);
const TILE_TINTS = ["#FFF4D6", "#E3F2FF", "#E8F8EE", "#FDE7E4", "#EFE8FF", "#E0F7F4"];

function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-semibold ${dark ? "text-[#8FA6FF]" : "text-[#002C70]"}`}>
      <span className={`h-px w-6 ${dark ? "bg-[#8FA6FF]" : "bg-[#002C70]"}`} />
      {children}
    </span>
  );
}

function Head({ eyebrow, title, intro, dark }: { eyebrow: string; title: string; intro?: string; dark?: boolean }) {
  return (
    <div className="max-w-3xl space-y-3">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <ScrollRevealText as="h2" text={title} accentLastWord className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-[-0.03em] leading-tight text-balance" />
      {intro && <p className={`text-[15px] leading-7 ${dark ? "text-white/70" : "text-[#1F2937]"}`}>{intro}</p>}
    </div>
  );
}

function Section({ id, tone, seed, family, children }: { id: string; tone: "white" | "mist" | "dark"; seed: string; family: string; children: ReactNode }) {
  const cls = tone === "dark" ? "bg-[#0B0F19] text-white" : tone === "mist" ? "bg-[#F5F7FC] text-[#0B0F19]" : "bg-white text-[#0B0F19]";
  return (
    <section id={id} className={`relative overflow-hidden scroll-mt-28 py-16 sm:py-20 ${cls}`}>
      <SectionDoodles seed={`${seed}-${id}`} palette={themeFor(family)} dark={tone === "dark"} />
      <div className="relative mx-auto max-w-8xl box-content px-5 sm:px-8 space-y-10">{children}</div>
    </section>
  );
}

function WhatsAppIcon({ className = "h-5 w-5 text-[#25D366]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.03 2a9.97 9.97 0 0 0-8.6 15.02L2 22l5.12-1.38A9.97 9.97 0 1 0 12.03 2Zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.37-5.15-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.6-.38.8-.38h.58c.18 0 .43-.07.68.52.25.6.85 2.08.93 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.58.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

/**
 * What a CTA does: open a lead form, or the scheduler, tagged with the page topic and the section
 * it sits in (`cta`). With `href` (a page's own cta.href to some other page) it stays a plain link.
 */
type CtaAction = { cta: string; interest: string; form?: LeadFormId; schedule?: boolean; values?: Record<string, string>; href?: string };

function CtaButton({ action, children, light }: { action: CtaAction; children: ReactNode; light?: boolean }) {
  const className = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-base font-semibold whitespace-nowrap shrink-0 transition-colors ${light ? "bg-white text-[#0B0F19] hover:bg-white/90" : "bg-[#002C70] text-white hover:bg-[#001F52]"}`;
  const { href, ...lead } = action;
  if (href) {
    return (
      <Link href={href} className={className}>
        {children} <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
      </Link>
    );
  }
  return (
    <LeadTrigger {...lead} className={className}>
      {children} <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
    </LeadTrigger>
  );
}

function SecondaryCta({ href, label }: PageLink) {
  return (
    <Link href={href} className="inline-flex items-center gap-2 rounded-full border border-[#0B0F19]/15 bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70] hover:text-[#002C70]">
      {label} <ArrowRight className="h-5 w-5" aria-hidden="true" />
    </Link>
  );
}

/** Title that links to a deeper page when the item names one. */
function MaybeLink({ href, children }: { href?: string; children: ReactNode }) {
  return href ? <Link href={href} className="hover:text-[#002C70] hover:underline">{children}</Link> : <>{children}</>;
}

function ReadMore({ links }: { links?: PageLink[] }) {
  if (!has(links)) return null;
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="inline-flex items-center gap-1 font-semibold text-[#002C70] hover:underline">{l.label} <ArrowRight className="h-5 w-5" aria-hidden="true" /></Link>
        </li>
      ))}
    </ul>
  );
}

function Callout({ title, text, label, action }: { title: string; text?: string; label: string; action: CtaAction }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-[#E3E8F2] bg-white hover:border-[#002C70]/40 active:border-[#002C70]/40 hover:shadow-lg transition-all p-6 shadow-[0_10px_30px_-20px_rgba(26,31,54,0.35)] sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <p className="font-display text-base font-bold">{title}</p>
        {text && <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#1F2937]">{text}</p>}
      </div>
      <CtaButton action={action}>{label}</CtaButton>
    </div>
  );
}

/**
 * Comparison with no ✗/✓ judgement marks: each option described in its own words, so
 * alternatives (freelancers, agencies) are compared fairly. Last column is Rhinon Labs.
 */
function NeutralMatrix({ columns, rows }: { columns: string[]; rows: string[][] }) {
  const last = columns.length - 1;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            {columns.map((c, ci) => (
              <th
                key={ci}
                scope="col"
                className={`p-3 text-left text-xs font-semibold ${ci === 0 ? "w-[19%]" : ""} ${ci === last ? "rounded-t-xl bg-[#002C70] text-white" : "text-[#374151]"}`}
              >
                {c || <span className="sr-only">Compared on</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="align-top">
              {r.map((cell, ci) =>
                ci === 0 ? (
                  <th key={ci} scope="row" className="border-t border-[#E3E8F2] p-3 text-left font-display font-bold">{cell}</th>
                ) : (
                  <td
                    key={ci}
                    className={
                      ci === last
                        ? `border-x border-t border-[#002C70]/25 bg-[#F3F5FF] p-3 ${ri === rows.length - 1 ? "rounded-b-xl border-b" : ""}`
                        : "border-t border-[#E3E8F2] p-3 text-[#374151]"
                    }
                  >
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Pull the common keyword-page shape out of service/solution/industry data. */
function normalize(p: any) {
  return {
    slug: p.slug as string,
    nav: (p.nav as string) || p.hero?.title,
    hero: p.hero ?? {},
    answers: (p.answers ?? []) as T[],
    overview: p.overview as { title: string; paragraphs: string[]; callout?: { title?: string; text?: string; cta?: string } } | undefined,
    workflow: p.workflow as { title: string; steps: T[] } | undefined,
    offerings: (p.offerings ?? p.capabilities) as { title: string; intro?: string; items: LinkedT[] } | undefined,
    edge: p.edge as { title: string; items: T[] } | undefined,
    process: (p.process ?? p.delivery?.stages ?? []) as { title: string; text: string; deliverable?: string; href?: string }[],
    tech: (p.tech ?? []) as { name: string }[],
    /** Optional "why this tool matters to you" notes shown under the logo tiles. */
    techNotes: (p.techNotes ?? []) as T[],
    // Plain names link to the industries hub; { name, href } links to that sector's own page.
    industries: ((p.industries ?? []) as (string | { name: string; href?: string })[]).map((i) => (typeof i === "string" ? { name: i } : i)),
    // neutral: every column described plainly (no ✗/✓ marks); any number of option columns.
    matrix: p.matrix as { title: string; intro?: string; columns: string[]; rows: string[][]; neutral?: boolean; readMore?: PageLink[] } | undefined,
    rules: p.rulesAndStandards as { title: string; intro?: string; rows: { rule: string; requirement: string; whatWeBuild: string }[] } | undefined,
    pricing: p.pricing as {
      title: string; range?: string; intro?: string; paragraphs?: string[]; factors?: T[];
      box?: { title?: string; text?: string }; readMore?: PageLink[];
    } | undefined,
    models: (p.models ?? []) as { title: string; text: string; bestFor: string; featured?: boolean; href?: string }[],
    faqs: (p.faqs ?? []) as { q: string; a: string }[],
    finalCta: p.finalCta as { title: string; text?: string; bullets?: string[] } | undefined,
    cta: (p.cta ?? {}) as PageCta,
    heads: (p.heads ?? {}) as Partial<Record<HeadingKey, Heading>>,
    /** Page-level trust line; overrides the shared badges when a page must not repeat them. */
    trustBadges: p.trustBadges as string[] | undefined,
    /** Short written summaries of the live case studies, shown under the work carousel. */
    deliveredNotes: (p.deliveredNotes ?? []) as { name: string; kind: string; meta?: string; text: string; href?: string }[],
  };
}

export default function LabsPageTemplate({ page, shared, family, showStats = false }: { page: any; shared: SharedData; family: LabsFamily; showStats?: boolean }) {
  const s = normalize(page);
  const fam = family;
  const crumb = CRUMB[fam];
  const blocks = (shared.blocks ?? {}) as {
    heroConcepts?: HeroConcept[];
    heroBackgrounds?: Record<string, string>;
    defaultModels?: typeof DEFAULT_MODELS;
  };
  const bg = blocks.heroBackgrounds?.[BG_KEY[fam]] || `/images/backgrounds/${BG_KEY[fam]}.webp`;
  const models = has(s.models) ? s.models : has(blocks.defaultModels) ? blocks.defaultModels : DEFAULT_MODELS;
  // The chat opens with the page named, so the team knows what the visitor was reading.
  const waText = fam === "hire-developers" ? `Hi Rhinon Labs, I'm interested in hiring ${s.nav}.` : `Hi Rhinon Labs, I'm interested in ${s.nav}.`;
  const wa = `https://wa.me/${shared.contact?.whatsapp ?? ""}?text=${encodeURIComponent(waText)}`;
  const founder = shared.founder;
  const proof = (shared.projects ?? []).flatMap((p) => (p.stats ?? []).slice(0, 1).map((st) => ({ name: p.title, ...st }))).slice(0, 5);
  const cta = s.cta;
  /** Primary CTA wording: the page's single message when set, else the template's wording for that spot. */
  const ctaLabel = (fallback: string) => cta.primary || fallback;
  /** Hire pages ask about a role (pre-filled from the page); every other page asks about a project. */
  const leadForm: LeadFormId = fam === "hire-developers" ? "hire" : "project";
  const leadValues = fam === "hire-developers" ? { role: s.nav.replace(/\bDevelopers\b/, "developer") } : undefined;
  /** A page whose cta.href points at some other page (not booking or contact) keeps that link. */
  const customHref = cta.href && !leadRouteFor(cta.href) ? cta.href : undefined;
  /**
   * The action for one CTA: the scheduler when its label promises a call, else `form`. `section`
   * becomes the button id ("labs.hero"); the page itself is recorded with every enquiry.
   */
  const act = (section: string, label: string, form: LeadFormId = leadForm, opts: { interest?: string; usePageHref?: boolean } = {}): CtaAction => {
    const base = { cta: `labs.${section}`, interest: opts.interest ?? s.nav };
    if (opts.usePageHref && customHref) return { ...base, href: customHref };
    if (BOOKS_A_CALL.test(label)) return { ...base, schedule: true };
    return { ...base, form, values: form === leadForm ? leadValues : undefined };
  };
  const heroCta = s.hero.ctaLabel || "Book a 30-minute call";
  const calloutCta = cta.primary || s.overview?.callout?.cta || "Talk to an engineer";
  const howCta = ctaLabel("Ask us how we build");
  const finalCta = ctaLabel("Book a 30-minute call");
  const head = (key: HeadingKey, fallback: Required<Pick<Heading, "eyebrow" | "title">> & Heading) => ({ ...fallback, ...s.heads[key] });
  const trustBadges = s.trustBadges ?? shared.trustBadges;
  const portfolio = cta.secondary ?? { label: "View portfolio", href: "/case-studies" };
  const techHead = head("tech", { eyebrow: "Technology", title: "The tools we work with." });

  return (
    <div className="bg-white font-body text-[#0B0F19]">
      {/* ── Hero: pastel landscape + concept collage ── */}
      <section className="relative overflow-hidden border-b border-[#E3E8F2]">
        <HeroBackdrop seed={s.slug} palette={themeFor(fam)} family={fam} image={s.hero.image || undefined} images={Array.isArray(s.hero.images) ? s.hero.images : undefined} concepts={blocks.heroConcepts} backgroundImage={bg} frame="max-w-8xl px-5 sm:px-8" />
        <div className="relative z-10 mx-auto max-w-8xl box-content px-5 py-20 sm:px-8 sm:py-24">
          <div className="max-w-xl space-y-6 lg:max-w-[46%]">
            <nav aria-label="Breadcrumb" className="text-xs text-[#1F2937]">
              <Link href="/" className="hover:text-[#002C70]">Home</Link> <span aria-hidden="true">/</span>{" "}
              <Link href={crumb.href} className="hover:text-[#002C70]">{crumb.label}</Link> <span aria-hidden="true">/</span>{" "}
              <span className="text-[#0B0F19]">{s.nav}</span>
            </nav>
            <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-balance sm:text-4xl lg:text-[46px]">{s.hero.title}</h1>
            <p className="text-[15px] leading-7 text-[#1F2937] sm:text-base">{s.hero.intro}</p>
            <div className="flex flex-wrap items-center gap-4">
              <CtaButton action={act("hero", heroCta)}>{heroCta}</CtaButton>
              {(s.hero.ndaNote || s.hero.auditNote) && <span className="text-xs text-[#1F2937]">{s.hero.ndaNote || s.hero.auditNote}</span>}
            </div>
            {has(shared.trustBadges) && (
              <p className="text-xs font-medium text-[#1F2937]">{shared.trustBadges.join("  ·  ")}</p>
            )}
          </div>
          {has(s.hero.pillars) && (
            <div className="mt-10 grid max-w-3xl gap-3 sm:grid-cols-3">
              {(s.hero.pillars as T[]).slice(0, 3).map((p) => (
                <div key={p.title} className="rounded-xl border border-white/70 bg-white/80 p-4 backdrop-blur-sm hover:-translate-y-1 hover:bg-white hover:border-[#002C70]/40 hover:shadow-xl transition-all duration-300">
                  <p className="text-base font-semibold">{p.title}</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#1F2937]">{p.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {showStats && <ServiceStats />}

      {/* ── Proof strip: real case-study numbers ── */}
      {has(proof) && (
        <section className="border-b border-[#E3E8F2] bg-white py-10">
          <div className="mx-auto grid max-w-8xl box-content grid-cols-2 gap-4 px-5 sm:px-8 md:grid-cols-5">
            {proof.map((p) => (
              <div key={p.name + p.label} className="rounded-2xl border border-[#E3E8F2] p-5">
                <p className="text-xs font-semibold text-[#1F2937]">{p.name}</p>
                <p className="mt-3 font-display text-2xl font-extrabold">{p.value}</p>
                <p className="text-xs text-[#1F2937]">{p.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Six answers: one article panel ── */}
      {has(s.answers) && (
        <Section id="answers" tone="white" seed={s.slug} family={fam}>
          <div className="rounded-2xl border border-[#E3E8F2] border-l-4 border-l-[#002C70] bg-white p-6 shadow-[0_20px_50px_-35px_rgba(26,31,54,0.4)] sm:p-10">
            <ScrollRevealText as="h2" text={`${s.nav} at Rhinon Labs, in six answers.`} accentLastWord className="font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-[28px]" />
            <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {s.answers.map((a) => (
                <div key={a.title}>
                  <dt className="font-display text-base font-bold">{a.title}</dt>
                  <dd className="mt-1 text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#1F2937]">{a.text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-col gap-5 border-t border-[#E3E8F2] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-3">
                <CtaButton action={act("answers", "Get my quote", "estimate")}>Get my quote</CtaButton>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E3E8F2] px-5 py-2.5 text-base font-semibold hover:bg-[#E7F8EF] hover:border-[#25D366]/60 hover:text-[#128C4A] transition-colors"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" />Chat on WhatsApp</a>
              </div>
              {founder?.name && (
                <div className="flex items-center gap-3">
                  {founder.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={founder.photo} alt={founder.name} className="h-11 w-11 rounded-full object-cover" />
                  ) : (
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-[#E3E8FF] font-bold">{founder.name[0]}</span>
                  )}
                  <div className="text-sm">
                    <p className="font-semibold">{founder.name}</p>
                    <p className="text-xs text-[#1F2937]">{founder.role}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Section>
      )}

      {/* ── Explainer: long-form text + callout ── */}
      {s.overview && (
        <Section id="overview" tone="mist" seed={s.slug} family={fam}>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="max-w-3xl space-y-5 lg:col-span-8">
              <ScrollRevealText as="h2" text={s.overview.title} accentLastWord className="font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl" />
              {s.overview.paragraphs.map((t, i) => (
                <p key={i} className={`text-[15px] sm:text-base lg:text-[16.5px] leading-[1.7] ${i === 0 ? "font-medium text-[#0B0F19]" : "text-[#1F2937]"}`}>{t}</p>
              ))}
            </div>
            <div className="hidden lg:col-span-4 lg:block">
              <ExplainerDoodle palette={themeFor(fam)} />
            </div>
          </div>
          {s.overview.callout?.title && <Callout title={s.overview.callout.title} text={s.overview.callout.text} label={calloutCta} action={act("overview", calloutCta, leadForm, { usePageHref: true })} />}
        </Section>
      )}

      {/* ── Offerings grid ── */}
      {s.offerings && has(s.offerings.items) && (
        <Section id="offerings" tone="white" seed={s.slug} family={fam}>
          <Head {...head("offerings", { eyebrow: crumb.label, title: s.offerings.title, intro: s.offerings.intro })} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.offerings.items.map((o, i) => (
              <div key={o.title} className="rounded-2xl border border-[#E3E8F2] bg-white hover:border-[#002C70]/40 active:border-[#002C70]/40 hover:shadow-lg transition-all p-6 transition-shadow hover:shadow-[0_20px_40px_-28px_rgba(26,31,54,0.45)]">
                <span className="grid h-9 w-9 place-items-center rounded-lg text-base font-bold text-white" style={{ background: BLUE }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">{o.title}</h3>
                <p className="mt-2 text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#1F2937]">{o.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ── Delivered work (common) ── */}
      <Section id="work" tone="mist" seed={s.slug} family={fam}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Head
            {...head("work", {
              eyebrow: "Delivered work",
              title: "Products we have built, and the ones we are designing.",
              intro: `Live products with a full case study behind each, plus product concepts our team designs. It is the clearest way to judge a ${s.nav.toLowerCase()} partner.`,
            })}
          />
          <Link href="/case-studies" className="inline-flex items-center gap-1 text-base font-semibold text-[#002C70]">View portfolio <ArrowRight className="h-5 w-5" /></Link>
        </div>
        <WorkCarousel cards={workCards(shared, fam, blocks.heroConcepts)} />
        {has(s.deliveredNotes) && (
          <div className="grid gap-5 md:grid-cols-3">
            {s.deliveredNotes.map((n) => (
              <article key={n.name} className="flex flex-col rounded-2xl border border-[#E3E8F2] bg-white p-6">
                <p className="text-xs font-semibold text-[#002C70]">{n.kind}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{n.name}</h3>
                {n.meta && <p className="mt-1 text-xs font-medium text-[#374151]">{n.meta}</p>}
                <p className="mt-3 flex-1 text-sm leading-6 text-[#374151]">{n.text}</p>
                {n.href && (
                  <Link href={n.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#002C70] hover:underline">
                    Read the {n.name} case study <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        )}
      </Section>

      {/* ── Client references (common) ── */}
      {has(shared.testimonials) && (
        <Section id="references" tone="white" seed={s.slug} family={fam}>
          <Head eyebrow="Client references" title="Signed references from the teams we built for." intro="Each reference is published with the client's permission and can be read in full." />
          <ReferenceList items={shared.testimonials} />
        </Section>
      )}

      {/* ── Mid-page CTA band ── */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-8xl box-content px-5 sm:px-8">
          <div className="flex flex-col gap-5 rounded-2xl bg-gradient-to-r from-[#0E1A5C] via-[#002C70] to-[#3B4BFF] p-8 text-white sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-xl space-y-2">
              <p className="font-display text-xl font-extrabold sm:text-2xl">Find out what your {s.nav.toLowerCase()} project would cost.</p>
              <p className="text-base text-white/80">Tell us what you are building. An engineer replies within one working day with a fixed price after a 30-minute call.</p>
            </div>
            <div className="flex flex-col gap-2">
              <CtaButton light action={act("band", "Get my fixed-price quote", "estimate")}>Get my fixed-price quote</CtaButton>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex w-fit mx-auto items-center justify-center gap-2 rounded-full border border-white/25 bg-[#0B0F19]/35 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#4ADE80]/30 hover:border-[#4ADE80] hover:-translate-y-0.5 transition-all"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" />Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── How we build: dark timeline + side panel ── */}
      {s.workflow && has(s.workflow.steps) && (
        <Section id="how" tone="dark" seed={s.slug} family={fam}>
          <Head dark {...head("how", { eyebrow: "How we build", title: s.workflow.title })} />
          <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr]">
            <ol>
              {s.workflow.steps.map((st, i, all) => (
                <li key={st.title} className="relative pb-9 pl-14 last:pb-0">
                  {i < all.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-10 w-px bg-white/15" />}
                  <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full border border-white/25 text-xs font-bold text-[#8FA6FF]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="pt-1 font-display text-lg font-bold">{st.title}</h3>
                  <p className="mt-1.5 max-w-xl text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-white/65">{st.text}</p>
                </li>
              ))}
            </ol>
            {s.edge && has(s.edge.items) && (
              <aside className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="font-display text-lg font-bold">{s.edge.title}</p>
                <ul className="mt-4 space-y-4">
                  {s.edge.items.map((e) => (
                    <li key={e.title} className="text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-white/70">
                      <span className="font-semibold text-white">{e.title}.</span> {e.text}
                    </li>
                  ))}
                </ul>
                <div className="mt-6"><CtaButton light action={act("how", howCta, cta.primary ? leadForm : "question", { usePageHref: true })}>{howCta}</CtaButton></div>
              </aside>
            )}
          </div>
        </Section>
      )}

      {/* ── Process stages with deliverables ── */}
      {has(s.process) && (
        <Section id="process" tone="mist" seed={s.slug} family={fam}>
          <Head
            {...head("process", {
              eyebrow: "Our process",
              title: `${s.process.length} stages, from the first call to a release you trust.`,
              intro: "Each stage ends with something running that you can check, not a slide deck.",
            })}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {s.process.map((p, i) => (
              <div key={p.title} className="flex flex-col rounded-2xl border border-[#E3E8F2] bg-white hover:border-[#002C70]/40 active:border-[#002C70]/40 hover:shadow-lg transition-all p-5">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#002C70] text-[11px] font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
                <p className="mt-2 flex-1 text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#1F2937]">{p.text}</p>
                {p.deliverable && (
                  <p className="mt-4 border-t border-[#E3E8F2] pt-3 text-xs text-[#1F2937]">You get<br /><b className="text-[#0B0F19]">{p.deliverable}</b></p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ── Tools grid ── */}
      {has(s.tech) && (
        <Section id="tech" tone="white" seed={s.slug} family={fam}>
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <Eyebrow>{techHead.eyebrow}</Eyebrow>
            <ScrollRevealText as="h2" text={techHead.title} accentLastWord className="font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl" />
            {techHead.intro && <p className="text-[15px] leading-7 text-[#374151]">{techHead.intro}</p>}
          </div>
          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
            {s.tech.map((t, i) => {
              const logo = LOGOS[t.name];
              return (
                <div key={t.name} className="flex h-[108px] w-[120px] flex-col items-center justify-center gap-2.5 rounded-xl px-2 text-center" style={{ background: TILE_TINTS[i % TILE_TINTS.length] }}>
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={logo} alt="" loading="lazy" className="h-9 w-9 object-contain" />
                  ) : (
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#0B0F19] font-display text-[13px] font-extrabold text-white">
                      {t.name.split(/[\s.-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
                    </span>
                  )}
                  <span className="text-[11px] font-semibold leading-tight text-[#0B0F19]">{t.name}</span>
                </div>
              );
            })}
          </div>
          {has(s.techNotes) && (
            <div className="grid gap-x-8 gap-y-6 border-t border-[#E3E8F2] pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {s.techNotes.map((n) => (
                <div key={n.title} className="border-b border-[#E3E8F2] pb-5">
                  <h3 className="font-display text-base font-bold">{n.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#374151]">{n.text}</p>
                </div>
              ))}
            </div>
          )}
        </Section>
      )}

      {/* ── Industries tiles ── */}
      {has(s.industries) && (
        <Section id="industries" tone="white" seed={s.slug} family={fam}>
          <Head {...head("industries", { eyebrow: "Industries", title: `${s.nav} for the sectors we know.` })} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {s.industries.map(({ name, href }) => {
              const Icon = iconFor(name);
              return (
                <Link key={name} href={href ?? "/industries"} className="flex flex-col items-center gap-3 rounded-2xl border border-[#E3E8F2] bg-white hover:border-[#002C70]/40 active:border-[#002C70]/40 hover:shadow-lg transition-all p-6 text-center transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(26,31,54,0.45)]">
                  <Icon className="h-7 w-7 text-[#0B0F19]" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-display text-base font-bold">{name}</span>
                </Link>
              );
            })}
            <Link href="/industries" className="flex items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] p-6 font-display text-base font-bold text-[#002C70]">More industries</Link>
          </div>
        </Section>
      )}

      {/* ── Comparison table ── */}
      {s.matrix && has(s.matrix.rows) && (
        <Section id="compare" tone="white" seed={s.slug} family={fam}>
          <Head eyebrow="Why it matters" title={s.matrix.title} intro={s.matrix.intro} />
          {s.matrix.neutral ? <NeutralMatrix columns={s.matrix.columns} rows={s.matrix.rows} /> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-0 text-sm">
              <thead>
                <tr>
                  <th className="w-[22%] p-3 text-left text-xs font-semibold text-[#1F2937]">{s.matrix.columns?.[0] ?? "On"}</th>
                  <th className="w-[36%] p-3 text-left text-xs font-semibold text-[#1F2937]">{s.matrix.columns?.[1] ?? "The usual way"}</th>
                  <th className="w-[42%] rounded-t-xl bg-[#002C70] p-3 text-left text-xs font-semibold text-white">{s.matrix.columns?.[2] ?? "Rhinon Labs"}</th>
                </tr>
              </thead>
              <tbody>
                {s.matrix.rows.map((r, i) => (
                  <tr key={i}>
                    <td className="border-t border-[#E3E8F2] p-3 font-display font-bold">{r[0]}</td>
                    <td className="border-t border-[#E3E8F2] p-3 text-[#1F2937]"><X className="mr-2 inline h-3.5 w-3.5 text-[#E5484D]" aria-hidden="true" />{r[1]}</td>
                    <td className={`border-x border-t border-[#002C70]/25 bg-[#F3F5FF] p-3 ${i === s.matrix!.rows.length - 1 ? "rounded-b-xl border-b" : ""}`}><Check className="mr-2 inline h-3.5 w-3.5 text-[#002C70]" aria-hidden="true" />{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          )}
          <ReadMore links={s.matrix.readMore} />
        </Section>
      )}

      {/* ── Rules and standards (regulated pages) ── */}
      {s.rules && has(s.rules.rows) && (
        <Section id="rules" tone="mist" seed={s.slug} family={fam}>
          <Head eyebrow="Rules and standards" title={s.rules.title} intro={s.rules.intro} />
          <div className="overflow-x-auto rounded-2xl border border-[#E3E8F2] bg-white">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-[#F5F7FC] text-left text-xs text-[#1F2937]">
                <tr><th className="p-4">Rule</th><th className="p-4">What it asks for</th><th className="p-4">What we build</th></tr>
              </thead>
              <tbody>
                {s.rules.rows.map((r) => (
                  <tr key={r.rule} className="border-t border-[#E3E8F2] align-top">
                    <td className="p-4 font-semibold">{r.rule}</td><td className="p-4 text-[#1F2937]">{r.requirement}</td><td className="p-4 text-[#1F2937]">{r.whatWeBuild}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}

      {/* ── Pricing: text + quote box + factors ── */}
      {s.pricing && (
        <Section id="pricing" tone="mist" seed={s.slug} family={fam}>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-4">
              <Eyebrow>Pricing</Eyebrow>
              <ScrollRevealText as="h2" text={s.pricing.title} accentLastWord className="font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl" />
              {s.pricing.range && <p className="font-display text-lg font-bold text-[#002C70]">{s.pricing.range}</p>}
              {s.pricing.intro && <p className="text-[15px] font-medium leading-7">{s.pricing.intro}</p>}
              {(s.pricing.paragraphs ?? []).map((t, i) => <p key={i} className="text-[15px] leading-7 text-[#1F2937]">{t}</p>)}
            </div>
            <div className="self-start rounded-2xl border-l-4 border-[#002C70] bg-white p-6 shadow-[0_20px_50px_-35px_rgba(26,31,54,0.45)]">
              <p className="font-display text-lg font-bold">Need an exact figure?</p>
              <p className="mt-2 text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#1F2937]">A 30-minute call with an engineer, then a written scope, one fixed price and a release date.</p>
              <div className="mt-5 flex flex-col gap-2">
                <CtaButton action={act("pricing", "Get my fixed-price quote", "estimate")}>Get my fixed-price quote</CtaButton>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E3E8F2] px-5 py-2.5 text-center text-base font-semibold text-[#128C4A] hover:bg-[#E7F8EF] hover:border-[#25D366]/60 transition-colors"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" />Chat on WhatsApp</a>
              </div>
            </div>
          </div>
          {has(s.pricing.factors) && (
            <div className="grid gap-x-8 gap-y-6 border-t border-[#E3E8F2] pt-8 sm:grid-cols-2 lg:grid-cols-3">
              {s.pricing.factors.map((f) => (
                <div key={f.title} className="border-b border-[#E3E8F2] pb-5">
                  <p className="font-display text-base font-bold">{f.title}</p>
                  <p className="mt-1 text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#1F2937]">{f.text}</p>
                </div>
              ))}
            </div>
          )}
        </Section>
      )}

      {/* ── Engagement models ── */}
      <Section id="models" tone="white" seed={s.slug} family={fam}>
        <Head
          {...head("models", {
            eyebrow: "Ways to work together",
            title: `Three ways to start with our ${s.nav} team.`,
            intro: "Pick by how clear the problem is. Most clients start with the assessment.",
          })}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {models.slice(0, 3).map((m) => (
            <div key={m.title} className={`relative flex flex-col rounded-2xl p-6 ${m.featured ? "border-2 border-[#002C70] shadow-[0_24px_50px_-30px_rgba(28,43,255,0.55)]" : "border border-[#E3E8F2]"}`}>
              {m.featured && <span className="absolute -top-3 left-6 rounded-full bg-[#002C70] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">Most chosen</span>}
              <h3 className="font-display text-xl font-bold">{m.title}</h3>
              <p className="mt-2 flex-1 text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#1F2937]">{m.text}</p>
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-wider text-[#002C70]">Best for</p>
              <p className="mt-1 text-base font-semibold">{m.bestFor}</p>
              <div className="mt-5">
                {m.featured ? (
                  <CtaButton action={act(`models.${slugOf(m.title)}`, "Get my fixed-price quote", "estimate", { interest: `${s.nav}: ${m.title}` })}>Get my fixed-price quote</CtaButton>
                ) : (
                  <LeadTrigger form={leadForm} values={leadValues} cta={`labs.models.${slugOf(m.title)}`} interest={`${s.nav}: ${m.title}`} className="inline-flex items-center gap-1 text-base font-semibold text-[#002C70]">
                    Talk to us <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </LeadTrigger>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── FAQ (dark) ── */}
      {has(s.faqs) && (
        <Section id="faqs" tone="dark" seed={s.slug} family={fam}>
          <Head dark {...head("faqs", { eyebrow: "FAQs", title: "Frequently asked questions." })} />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-8"><TemplateFaqList items={s.faqs} dark /></div>
            <aside className="hidden self-start lg:col-span-4 lg:block lg:-mt-8 lg:pl-6" aria-label="Ask your own question">
              <FaqDoodle palette={themeFor(fam)} />
              <div className="mt-2 space-y-3">
                <p className="font-display text-lg font-bold">Question not on the list?</p>
                <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-white/60">Send it over and an engineer replies within one working day with a straight answer.</p>
                <CtaButton light action={act("faq", "Ask your question", "question")}>Ask your question</CtaButton>
              </div>
            </aside>
          </div>
        </Section>
      )}

      {/* ── Final CTA + offices ── */}
      <section className="bg-[#F5F7FC] py-16">
        <div className="mx-auto grid max-w-8xl box-content gap-8 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-4">
            <ScrollRevealText as="h2" text={s.finalCta?.title || `Start your ${s.nav} project.`} accentLastWord className="font-display text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl" />
            {s.finalCta?.text && <p className="text-[15px] leading-7 text-[#1F2937]">{s.finalCta.text}</p>}
            {has(s.finalCta?.bullets) && (
              <ul className="space-y-2">
                {s.finalCta!.bullets!.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#002C70]" aria-hidden="true" />{b}</li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <CtaButton action={act("final", finalCta, leadForm, { usePageHref: true })}>{finalCta}</CtaButton>
              {cta.secondary && <SecondaryCta {...cta.secondary} />}
            </div>
          </div>
          {has(visibleOffices(shared.offices)) && (
            <div className="grid content-center gap-3">
              {visibleOffices(shared.offices).map((o) => (
                <div key={o.city} className="rounded-xl border border-[#E3E8F2] bg-white p-4 text-sm">
                  <p className="font-semibold">{o.city}</p>
                  <p className="text-xs text-[#1F2937]">{o.address}</p>
                  <p className="mt-1 text-xs text-[#002C70]">{o.phone} · {o.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
