import Link from "next/link";
import { ArrowUpRight, Calculator, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { ToolFaqAccordion } from "./ToolFaqAccordion";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

export function CrmGuideContent() {
  const faqs = [
    {
      q: "How does this CRM ROI Calculator work?",
      a: "Our calculator models revenue uplift based on three proven metrics: a 29% increase in lead close rates (from Salesforce/Gartner sales benchmarks), reclaiming 2 hours weekly per rep on manual admin tasks, and automating 60% of repetitive data entry across active pipelines.",
    },
    {
      q: "Why do small sales teams leak revenue in spreadsheets?",
      a: "Spreadsheets lack automated follow-up reminders, activity audit logs, and lead routing. Research shows 44% of sales reps give up after just one follow-up call, and delayed responses beyond 5 minutes drop qualification chances by 80%. A CRM prevents leads from falling through the cracks.",
    },
    {
      q: "Should early startups use off-the-shelf CRM or a custom dashboard?",
      a: "For simple pipelines, standard tools like HubSpot or Pipedrive work well initially. But when you need two-way sync with payment gateways, operational fulfillment, and proprietary client workflows, custom internal dashboards prevent costly recurring per-seat SaaS taxes.",
    },
    {
      q: "How quickly does a sales CRM pay for itself?",
      a: "Most SMB sales teams with 3–10 reps recover their CRM setup and tooling investment within 60 to 90 days simply by reclaiming abandoned inbound inquiries and standardizing deal stages.",
    },
  ];

  return (
    <div className="bg-[#F2F5FC]/70 border-t border-gray-200/70 text-[#0B0F19]">
      <article className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-20">
        {/* Overview */}
        <div className="max-w-3xl space-y-4">
          <EyebrowPill>Sales Operations Math</EyebrowPill>
          <ScrollRevealText
            text="The hidden cost of managing deals in spreadsheets."
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
          />
          <p className="text-[#4A5670] leading-relaxed text-base sm:text-lg pt-2">
            In early-stage companies and boutique agencies, sales often start in Google Sheets or Notion. While free and flexible initially, spreadsheets quickly become an invisible revenue leak as deal volume expands. Without automated triggers, status stages depend entirely on individual rep memory.
          </p>
          <p className="text-[#4A5670] leading-relaxed text-sm sm:text-base">
            This calculator measures two crucial dimensions of sales operational loss:{" "}
            <strong className="text-[#0B0F19]">unrealized revenue from dropped leads</strong> and{" "}
            <strong className="text-[#0B0F19]">wasted rep hours spent on repetitive reporting</strong>{" "}
            instead of talking to qualified prospects.
          </p>
        </div>

        {/* Methodology */}
        <div>
          <div className="space-y-3 mb-8">
            <EyebrowPill>How The Numbers Work</EyebrowPill>
            <ScrollRevealText
              text="The ROI calculation methodology."
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B0F19]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                step: "Factor 01",
                title: "Win Rate Uplift",
                body: "Based on enterprise sales benchmarks, automated reminders and stage clarity boost deal closure by an average of 25% to 29% across mid-market and SMB sales cycles.",
              },
              {
                icon: Clock,
                step: "Factor 02",
                title: "Reclaimed Hours",
                body: "Sales reps spend an average of 10+ hours weekly logging status updates, updating sheets, and compiling status emails. Modern CRM workflows automate up to 60% of this manual entry.",
              },
              {
                icon: Calculator,
                step: "Factor 03",
                title: "Direct Payback",
                body: "By calculating annual deal throughput against improved conversion percentages, the model illustrates the incremental gross revenue generated from existing lead pipelines.",
              },
            ].map(({ icon: Icon, step, title, body }) => (
              <div
                key={step}
                className="rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 p-7 flex flex-col gap-4 hover:border-[#1C2BFF]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#6B7891] mb-1.5">
                    {step}
                  </p>
                  <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#0B0F19] mb-2">
                    {title}
                  </h3>
                  <p className="text-[#4A5670] text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-World Case Example */}
        <div className="rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 p-8 sm:p-10 space-y-5">
          <EyebrowPill>Worked Example</EyebrowPill>
          <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#0B0F19]">
            5-Person Sales Team Case Study
          </h3>
          <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed">
            Consider an Indian B2B service agency with 5 account executives closing ₹50,000 average contract values at a baseline 20% win rate. When transitioning from disparate sheets to a unified operational CRM:
          </p>
          <ul className="space-y-3 text-sm sm:text-base text-[#4A5670]">
            {[
              "Win rate lifts from 20% to ~25.8% through prompt multi-touch follow-ups.",
              "Over 1,200 annual manual reporting hours are redirected toward active deal discovery.",
              "Generates over ₹75 Lakhs in incremental pipeline revenue within 12 months.",
            ].map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#1C2BFF] shrink-0 mt-1" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Internal Link Card (Sleek Dark Block) */}
        <div className="rounded-3xl bg-[#0B0F19] text-white border border-white/10 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)]">
          <div className="space-y-2">
            <EyebrowPill tone="dark">Custom Internal Software</EyebrowPill>
            <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-white">
              Need a custom sales &amp; operations dashboard?
            </h3>
            <p className="text-sm text-[#CBD5E1]">
              Learn how we consolidate scattered CRM and accounting tools into one unified internal platform.
            </p>
          </div>
          <Link
            href="/services/internal-dashboards"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors shrink-0"
          >
            <span>Explore Dashboards</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* FAQs */}
        <div>
          <div className="space-y-3 mb-8">
            <EyebrowPill>Common Questions</EyebrowPill>
            <ScrollRevealText
              text="Frequently asked questions."
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B0F19]"
            />
          </div>
          <ToolFaqAccordion items={faqs} />
        </div>
      </article>
    </div>
  );
}
