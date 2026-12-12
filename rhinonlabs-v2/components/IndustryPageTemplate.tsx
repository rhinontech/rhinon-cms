import type { ReactNode } from "react";
import { inAnswers } from '@/lib/utils';
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { IndustryPageData } from "@/types/industryPage";
import type { SharedData } from "@/types/servicePage";
import SolutionLeadForm from "./SolutionLeadForm";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import {
  SplitHeroTitle,
  TemplateFaqList,
  TemplateInteractiveSteps,
  TemplateProjectSlider,
  TemplateTestimonialSlider,
  TemplateSpotlightCard,
} from "./TemplateInteractiveUI";

const filled = (x: unknown): boolean =>
  typeof x === "string" ? x.trim() !== "" :
  Array.isArray(x) ? x.some(filled) :
  x && typeof x === "object" ? Object.values(x).some(filled) : false;
const items = <T,>(a?: T[] | null): T[] => (a ?? []).filter(filled);
const ini = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");

function Btn({
  href,
  ghost,
  dark,
  children,
}: {
  href: string;
  ghost?: boolean;
  dark?: boolean;
  children: ReactNode;
}) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
    ghost
      ? dark
        ? "bg-white/10 hover:bg-white/15 border border-white/20 text-white"
        : "bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 text-[#0B0F19]"
      : "bg-[#1C2BFF] hover:bg-[#1522D9] text-white shadow-[0_12px_28px_-14px_rgba(28,43,255,0.6)]"
  }`;
  return href.startsWith("/") || href.startsWith("#")
    ? <Link href={href} className={cls}>{children}</Link>
    : <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>;
}

type Sec = { key: string; eyebrow?: string; title: string; intro?: string; dark?: boolean; body: (dark: boolean) => ReactNode };

export default function IndustryPageTemplate({ s, shared }: { s: IndustryPageData; shared: SharedData }) {
  const wa = `https://wa.me/${shared.contact.whatsapp}`;
  const secs: Sec[] = [];
  const add = (cond: unknown, x: Sec) => { if (cond) secs.push(x); };

  const answers = items(s.answers);
  add(answers.length, {
    key: "answers",
    eyebrow: "In Brief",
    title: `${s.nav}, ${inAnswers(answers.length)}`,
    body: () => (
      <>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {answers.map((a, idx) => (
            <TemplateSpotlightCard key={a.title} className="p-7">
              <div className="space-y-2.5">
                <span className="font-label text-xs font-semibold tabular-nums text-[#1C2BFF]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                  {a.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5670]">{a.text}</p>
              </div>
            </TemplateSpotlightCard>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#0B0F19] text-white border border-white/10 shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)] p-6 sm:p-7">
          <div className="flex items-center gap-3.5">
            <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-[#1C2BFF] font-bold text-white shrink-0 ring-2 ring-white/15">
              {shared.founder.photo ? (
                <img src={shared.founder.photo} alt={shared.founder.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
              ) : (
                ini(shared.founder.name)
              )}
            </span>
            <div>
              <div className="font-display font-bold text-sm text-white">{shared.founder.name}</div>
              <div className="text-xs text-[#CBD5E1]">{shared.founder.role}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Btn href="#contact">{s.hero.ctaLabel || "Get My Estimate"}</Btn>
            <Btn href={wa} ghost dark>Chat on WhatsApp</Btn>
          </div>
        </div>
      </>
    ),
  });

  const wu = s.whoUsesIt;
  add(wu && items(wu.items).length, {
    key: "whoUsesIt",
    eyebrow: "Who Uses It",
    title: wu?.title ?? "",
    intro: wu?.intro,
    body: () => (
      <TemplateInteractiveSteps
        columns={3}
        items={items(wu?.items).map((item) => ({
          stepLabel: item.step,
          badge: item.role,
          title: item.title,
          text: item.text,
          footer: item.humanNote ? `Staff take over: ${item.humanNote}` : undefined,
        }))}
      />
    ),
  });

  const ov = s.overview;
  add(ov && (items(ov.paragraphs).length || ov.title), {
    key: "overview",
    eyebrow: "Overview",
    title: ov?.title ?? "",
    body: () => (
      <div className="space-y-4 max-w-3xl">
        {items(ov?.paragraphs).map((t, i) => (
          <p key={i} className="text-base sm:text-lg leading-relaxed text-[#4A5670]">{t}</p>
        ))}
      </div>
    ),
  });

  const rs = s.rulesAndStandards;
  add(rs && items(rs.rows).length, {
    key: "rules",
    eyebrow: "Rules & Standards",
    title: rs?.title ?? "",
    intro: rs?.intro,
    body: () => (
      <div className="overflow-x-auto rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="bg-[#F8FAFF]">
              <th className="p-5 font-display font-extrabold text-[#0B0F19]">Rule</th>
              <th className="p-5 font-display font-extrabold text-[#0B0F19]">What it requires</th>
              <th className="bg-[#1C2BFF] p-5 font-display font-extrabold text-white">What we build into the app</th>
            </tr>
          </thead>
          <tbody>
            {items(rs?.rows).map((r) => (
              <tr key={r.rule} className="border-t border-gray-200/70 hover:bg-[#F8FAFF] transition-colors">
                <td className="p-5 font-semibold text-[#0B0F19]">{r.rule}</td>
                <td className="p-5 text-[#4A5670]">{r.requirement}</td>
                <td className="p-5 text-[#0B0F19]">{r.whatWeBuild}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  });

  const of = s.offerings;
  add(of && items(of.items).length, {
    key: "offerings",
    eyebrow: "Capabilities",
    title: of?.title ?? "",
    intro: of?.intro,
    body: () => (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items(of?.items).map((item, idx) => (
          <TemplateSpotlightCard key={item.title} className="p-7">
            <span className="font-label text-xs font-semibold tabular-nums block mb-2.5 text-[#1C2BFF]">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-lg font-extrabold text-[#0B0F19]">{item.title}</h3>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#4A5670]">{item.text}</p>
          </TemplateSpotlightCard>
        ))}
      </div>
    ),
  });

  const projects = items(shared.projects);
  add(projects.length, {
    key: "projects",
    eyebrow: "Case Studies",
    title: "Platforms we built and run.",
    dark: true,
    body: (dark) => <TemplateProjectSlider projects={projects} dark={dark} align="6xl" />,
  });

  const tm = items(shared.testimonials);
  add(tm.length, {
    key: "refs",
    eyebrow: "Client References",
    title: "What our clients say.",
    body: (dark) => <TemplateTestimonialSlider testimonials={tm} dark={dark} />,
  });

  const pr = s.pricing;
  add(pr && (items(pr.paragraphs).length || pr.range), {
    key: "pricing",
    eyebrow: "Pricing",
    title: pr?.title ?? "",
    dark: true,
    body: () => (
      <>
        {pr?.range && (
          <p className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums text-[#7C97FF]">
            {pr.range}
          </p>
        )}
        {items(pr?.paragraphs).map((t, i) => (
          <p key={i} className="mt-4 max-w-3xl text-base leading-relaxed text-[#CBD5E1]">{t}</p>
        ))}
      </>
    ),
  });

  const faqs = items(s.faqs);
  add(faqs.length, {
    key: "faq",
    eyebrow: "FAQ",
    title: `${s.nav} FAQs.`,
    body: () => <TemplateFaqList items={faqs} />,
  });

  secs.push({
    key: "contact",
    eyebrow: "Contact",
    title: s.finalCta?.title || `Talk to our ${s.nav} team.`,
    body: () => (
      <div id="contact" className="scroll-mt-28 grid gap-10 lg:grid-cols-2 items-start">
        <div className="space-y-5">
          {s.finalCta?.text && (
            <p className="max-w-xl text-base leading-relaxed text-[#4A5670]">{s.finalCta.text}</p>
          )}
          <div className="text-sm tabular-nums text-[#4A5670]">
            <p className="font-semibold text-[#0B0F19]">{shared.contact.email}</p>
            <p>{shared.contact.phone}</p>
          </div>
          <div>
            <Btn href={wa} ghost>Chat on WhatsApp</Btn>
          </div>
        </div>
        <div className="rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-7 sm:p-8 shadow-[0_24px_60px_-38px_rgba(11,15,25,0.18)]">
          <SolutionLeadForm needs={[s.nav]} current={s.nav} />
        </div>
      </div>
    ),
  });

  return (
    <div className="font-body text-[#0B0F19]">
      {/* Hero with Restored Industries Template Background Image */}
      <section className="relative overflow-hidden bg-[#EEF8FF] pt-14 sm:pt-20 pb-16 sm:pb-24 border-b border-gray-200/70">
        <img
          src="/images/photos/template-industries-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF8FF]/95 via-[#EEF8FF]/75 to-transparent lg:from-[#EEF8FF]/85 lg:via-[#EEF8FF]/35 lg:to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl space-y-5">
            <EyebrowPill>Industries · {s.nav}</EyebrowPill>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.04] tracking-[-0.04em] text-[#0B0F19]">
              <SplitHeroTitle title={s.hero.title} />
            </h1>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#364156]">
              {s.hero.intro}
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Btn href="#contact">
                <span>{s.hero.ctaLabel || "Book a 30-Minute Technical Call"}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Btn>
              <Btn href={wa} ghost>Chat on WhatsApp</Btn>
            </div>
            {s.hero.auditNote && <p className="text-xs text-[#4A5670]">{s.hero.auditNote}</p>}
          </div>

          {items(s.hero.pillars).length > 0 && (
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {items(s.hero.pillars).map((p) => (
                <div key={p.title} className="rounded-3xl bg-white/90 backdrop-blur-sm border border-gray-200/80 p-6 shadow-[0_14px_34px_-24px_rgba(11,15,25,0.18)]">
                  <b className="font-display text-base font-extrabold text-[#0B0F19] block">{p.title}</b>
                  <p className="mt-1.5 text-sm text-[#4A5670] leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {secs.map((x, i) => {
        const isDark = Boolean(x.dark);
        const isSoft = !isDark && i % 2 === 0;
        return (
          <section
            key={x.key}
            id={`sec-${x.key}`}
            className={`scroll-mt-28 py-20 sm:py-24 ${
              isDark
                ? "bg-[#0B0F19] text-white relative overflow-hidden"
                : isSoft
                  ? "bg-[#F2F5FC]/70 border-y border-gray-200/70"
                  : ""
            }`}
          >
            {isDark && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(28,43,255,0.65), transparent 70%)" }}
              />
            )}
            <div className="mx-auto max-w-7xl px-5 sm:px-8 relative z-10">
              {x.eyebrow && (
                <EyebrowPill tone={isDark ? "dark" : "light"}>
                  {String(i + 1).padStart(2, "0")} · {x.eyebrow}
                </EyebrowPill>
              )}
              <ScrollRevealText
                text={x.title}
                dimOpacity={isDark ? 0.28 : 0.16}
                className={`mt-4 max-w-3xl font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-[-0.03em] ${
                  isDark ? "text-white" : "text-[#0B0F19]"
                }`}
              />
              {x.intro && (
                <p
                  className={`mt-3 max-w-3xl text-base sm:text-lg leading-relaxed ${
                    isDark ? "text-[#CBD5E1]" : "text-[#4A5670]"
                  }`}
                >
                  {x.intro}
                </p>
              )}
              <div className="mt-10">{x.body(isDark)}</div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
