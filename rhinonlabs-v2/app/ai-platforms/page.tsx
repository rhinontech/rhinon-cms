import Link from "next/link";
import { ArrowRight, Linkedin } from "lucide-react";
import {
  AUTOMATION_OPS_PLATFORMS,
  DATA_VECTOR_PLATFORMS,
  HERO_METRICS,
  JOB_CATEGORIES,
  MODEL_CLOUD_PLATFORMS,
} from "@/data/ai-platforms";
import { NeedAHandCard, PlatformCard } from "@/components/PlatformCard";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { PANEL_CONTAINER, ScrollPanel } from "@/components/motion/ScrollPanel";
import { COMPANY } from "@/lib/site";
import { LeadLink } from "@/components/lead/LeadLink";
import { LeadTrigger } from "@/components/lead/LeadTrigger";

export const metadata = {
  title: "AI Platforms & Integration Services | Rhinon Labs",
  description:
    "Consulting, integration, and API development across OpenAI, Claude, Gemini, AWS Bedrock, vector databases, n8n workflow automation, and LLMOps.",
};

export default function AiPlatformPage() {
  return (
    <>
      <main className="mx-auto max-w-8xl box-content space-y-20 px-5 py-12 sm:px-8 sm:py-16">
        {/* Hero */}
        <section className="rounded-3xl border border-[#E3E8F2] bg-white p-6 shadow-xs sm:p-12">
          <p className="font-label text-xs uppercase tracking-[0.12em] text-[#4A5670]">
            <Link href="/" className="transition-colors hover:text-[#002C70]">
              Home
            </Link>{" "}
            / AI Platforms
          </p>

          <div className="mt-5">
            <EyebrowPill>AI Platforms</EyebrowPill>
          </div>

          <ScrollRevealText
            as="h1"
            text="AI Platforms and Integration Services"
            accentLastWord
            className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#1F2937] sm:text-lg">
            Choosing a model takes an afternoon; connecting it cleanly to your data, permissions,
            and workflows takes engineering. We deliver{" "}
            <strong className="font-semibold text-[#0B0F19]">AI integration services</strong>{" "}
            across LLMs, cloud platforms, vector databases, and automation tools — shipped in{" "}
            <strong className="font-semibold text-[#0B0F19]">2–4 week fixed sprints</strong>.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <LeadTrigger
              cta="hub.ai-platforms.hero"
              interest="AI platform integration"
              className="rounded-full bg-[#002C70] px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#001F52] hover:shadow-lg hover:shadow-[#002C70]/25"
            >
              Get My AI Platform Plan
            </LeadTrigger>
            <a
              href="#models-clouds"
              className="rounded-full border border-[#E3E8F2] bg-[#F5F7FC] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:border-[#002C70]/40 hover:bg-[#EEF3FF]"
            >
              Browse platforms →
            </a>
          </div>
          <p className="mt-3 text-xs font-medium text-[#4A5670]">
            NDA signed before discovery. Senior architect replies within 12 hours.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {HERO_METRICS.map((m) => (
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

        {/* In Short + Founder Card */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 rounded-3xl border border-[#E3E8F2] bg-white p-6 sm:p-8 lg:col-span-8">
            <ScrollRevealText
              as="h2"
              text="AI platform integration, in short."
              className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B0F19]">What we build</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">
                  APIs, MCP servers, RAG pipelines, and tool-calling agents connected to your
                  product and internal systems — shipped with logging, tests, and cost controls.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B0F19]">Which platform</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">
                  The one that passes your real test cases at the lowest running cost, inside your
                  cloud tenancy and compliance rules.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B0F19]">Time &amp; cost</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">
                  Focused integrations ship in 2–4 weeks with a fixed price agreed upfront. Estimate
                  yours with our{" "}
                  <Link href="/ai-cost-calculator" className="font-semibold text-[#002C70] underline">
                    AI cost calculator
                  </Link>
                  .
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B0F19]">Ownership</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1F2937]">
                  100% of code, prompts, evals, and dashboards belong to you under{" "}
                  <Link href="/ip-protection" className="font-semibold text-[#002C70] underline">
                    full IP ownership
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl bg-[#0B0F19] p-8 text-white lg:col-span-4">
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#8FA6FF]">
                Leadership
              </p>
              <div className="mt-4 flex items-center gap-4">
                <a
                  href={COMPANY.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${COMPANY.founder.name} on LinkedIn`}
                  className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#002C70] transition-transform hover:scale-105"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/photos/founder.jfif"
                    alt={COMPANY.founder.name}
                    className="h-full w-full object-cover object-top"
                  />
                </a>
                <div>
                  <div className="font-display font-bold">{COMPANY.founder.name}</div>
                  <div className="text-xs text-white/75">{COMPANY.founder.jobTitle}</div>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Direct senior architecture review on every discovery call — no handoffs to junior
                benches.
              </p>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs text-white/80">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#002C70]" />
                  <span>Evaluates model accuracy, latency, and unit economics before build.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#002C70]" />
                  <span>Mutual NDA signed prior to reviewing specs or proprietary data.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#002C70]" />
                  <span>Scoped plan and architecture outline delivered within 12 business hours.</span>
                </li>
              </ul>
            </div>
            <a
              href={COMPANY.founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#002C70] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#001F52]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </section>

        {/* Start from the job */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Start from the job
            </p>
            <ScrollRevealText
              as="h2"
              text="Tell us the job and we map the right AI stack."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {JOB_CATEGORIES.map((job) => (
              <div
                key={job.eyebrow}
                className="rounded-2xl border border-[#DCE3F2] bg-[#F0F3FA] p-6 transition-all hover:border-[#002C70]/40 hover:shadow-lg"
              >
                <p className="font-label text-xs font-semibold uppercase tracking-[0.12em] text-[#002C70]">
                  {job.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B0F19]">
                  {job.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">{job.description}</p>
                <div className="mt-4 flex flex-wrap gap-4">
                  {job.links.map((link) => (
                    <LeadLink
                      key={link.label}
                      href={link.href}
                      cta={`hub.ai-platforms.job.${job.eyebrow.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      interest={job.title}
                      className="text-xs font-semibold text-[#002C70] hover:underline"
                    >
                      {link.label}
                    </LeadLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Models and Clouds */}
        <section id="models-clouds" className="scroll-mt-24 space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              AI models &amp; clouds
            </p>
            <ScrollRevealText
              as="h2"
              text="Model integration across every major cloud and open LLM."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MODEL_CLOUD_PLATFORMS.map((item) => (
              <PlatformCard key={item.id} item={item} />
            ))}
            <NeedAHandCard
              title="Comparing two or three models?"
              description="We benchmark candidates on a sample of your real workflow so you see accuracy, latency, and cost before committing."
              ctaLabel="Book a Model Test"
              ctaHref="/schedule-call"
              lead={{ cta: "hub.ai-platforms.model-test", title: "Book a model test", interest: "Comparing models on a sample of our workflow" }}
            />
          </div>
        </section>

        {/* Data and Vector Platforms */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Data &amp; vector platforms
            </p>
            <ScrollRevealText
              as="h2"
              text="Data pipelines and vector databases that feed your AI."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DATA_VECTOR_PLATFORMS.map((item) => (
              <PlatformCard key={item.id} item={item} />
            ))}
            <NeedAHandCard
              title="Data scattered across systems?"
              description="We map your sources and build the pipelines first so every AI response reads clean, permissioned data."
              ctaLabel="Discuss Your Stack"
              ctaHref="/contact-us"
              lead={{ cta: "hub.ai-platforms.data-stack", interest: "Data and vector platforms" }}
            />
          </div>
        </section>

        {/* Automation and Operations */}
        <section className="space-y-6">
          <div>
            <p className="font-label text-xs font-semibold uppercase tracking-[0.14em] text-[#002C70]">
              Automation &amp; operations
            </p>
            <ScrollRevealText
              as="h2"
              text="Workflow automation and LLMOps for production AI."
              className="mt-2 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {AUTOMATION_OPS_PLATFORMS.map((item) => (
              <PlatformCard key={item.id} item={item} />
            ))}
            <NeedAHandCard
              title="Using a different tool?"
              description="Share your stack and our engineering team will reply within 12 hours with a practical integration plan."
              ctaLabel="Ask About My Stack"
              ctaHref="/contact-us"
              lead={{ cta: "hub.ai-platforms.other-tool", form: "question", title: "Ask about your tool stack", interest: "A tool not listed here" }}
            />
          </div>
        </section>
      </main>

      <ScrollPanel tone="gradient" className="mt-12 py-16 sm:py-20">
        <div className={`${PANEL_CONTAINER} space-y-5 text-center text-white`}>
          <ScrollRevealText
            as="h2"
            text="Ready to ship your AI platform integration?"
            className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-white/90">
            Book a 30-minute discovery call to get a fixed-price plan and timeline from our senior
            engineers.
          </p>
          <div className="pt-2">
            <LeadTrigger
              schedule
              cta="hub.ai-platforms.final"
              interest="AI platform integration"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#002C70] transition-colors hover:bg-[#EEF1FF]"
            >
              <span>Book a Free Discovery Call</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </LeadTrigger>
          </div>
        </div>
      </ScrollPanel>
      {/* Breathing room between the last panel and the footer */}
      <div aria-hidden="true" className="h-16 sm:h-24" />
    </>
  );
}
