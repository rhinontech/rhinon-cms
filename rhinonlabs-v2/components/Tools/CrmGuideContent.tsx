import React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, TrendingUp, Clock, HelpCircle, CheckCircle2 } from "lucide-react";
import { ToolFaqAccordion } from "./ToolFaqAccordion";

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
    <article className="mt-8 border-t border-[#E3E8F2] pt-12 max-w-6xl mx-auto px-2 sm:px-4 text-[#0B0F19] font-body">
      {/* Overview */}
      <div className="mb-14 text-center max-w-3xl mx-auto">
        <span className="text-xs font-semibold tracking-widest text-[#002C70] uppercase font-sans mb-3 block">
          Sales Operations Math
        </span>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B0F19] tracking-tight mb-5">
          The Hidden Cost of Managing Deals in Spreadsheets
        </h2>
        <p className="text-[#1F2937] leading-7 mb-4 text-base sm:text-lg">
          In early-stage companies and boutique agencies, sales often start in Google Sheets or Notion. While free and flexible initially, spreadsheets quickly become an invisible revenue leak as deal volume expands. Without automated triggers, status stages depend entirely on individual rep memory.
        </p>
        <p className="text-[#1F2937] leading-7 text-sm sm:text-base">
          This calculator measures two crucial dimensions of sales operational loss: <strong className="text-[#0B0F19]">unrealized revenue from dropped leads</strong> and <strong className="text-[#0B0F19]">wasted rep hours spent on repetitive reporting</strong> instead of talking to qualified prospects.
        </p>
      </div>

      {/* The Math & Methodology */}
      <div className="mb-14">
        <div className="mb-8 text-center sm:text-left">
          <span className="text-xs font-semibold tracking-widest text-[#002C70] uppercase font-sans mb-2 block">
            How The Numbers Work
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0F19] tracking-tight">
            The ROI Calculation Methodology
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="border border-[#DCE3F2] bg-[#F0F3FA] hover:bg-white hover:border-[#002C70]/40 hover:shadow-lg transition-all p-6 sm:p-7 rounded-2xl flex flex-col gap-4">
            <div className="h-14 w-14 rounded-xl bg-white border border-[#E3E8F2] text-[#002C70] flex items-center justify-center [&_svg]:h-7 [&_svg]:w-7">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#002C70] mb-1.5 block">
                Factor 01
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B0F19] mb-2">Win Rate Uplift</h3>
              <p className="text-[#1F2937] text-sm leading-6">
                Based on enterprise sales benchmarks, automated reminders and stage clarity boost deal closure by an average of 25% to 29% across mid-market and SMB sales cycles.
              </p>
            </div>
          </div>

          <div className="border border-[#DCE3F2] bg-[#F0F3FA] hover:bg-white hover:border-[#002C70]/40 hover:shadow-lg transition-all p-6 sm:p-7 rounded-2xl flex flex-col gap-4">
            <div className="h-14 w-14 rounded-xl bg-white border border-[#E3E8F2] text-[#002C70] flex items-center justify-center [&_svg]:h-7 [&_svg]:w-7">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#002C70] mb-1.5 block">
                Factor 02
              </span>
              <h3 className="font-display text-lg font-bold text-[#0B0F19] mb-2">Reclaimed Hours</h3>
              <p className="text-[#1F2937] text-sm leading-6">
                Sales reps spend an average of 10+ hours weekly logging status updates, updating sheets, and compiling status emails. Modern CRM integrations automate up to 60% of this manual entry.
              </p>
            </div>
          </div>

          <div className="border border-gray-200 bg-white shadow-[inset_0_2px_1px_rgba(207,231,255,0.2)] p-6 sm:p-7 rounded-[12px] flex flex-col gap-4">
            <div className="h-14 w-14 rounded-xl bg-white border border-[#E3E8F2] text-[#002C70] flex items-center justify-center [&_svg]:h-7 [&_svg]:w-7">
              <Calculator className="w-6 h-6 text-[#0B0F19]" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7891] mb-1.5 block">
                Factor 03
              </span>
              <h3 className="text-lg font-semibold text-[#0B0F19] mb-2">Direct Payback</h3>
              <p className="text-[#4A5670] text-sm leading-relaxed">
                By calculating annual deal throughput against improved conversion percentages, the model illustrates the incremental gross revenue generated from existing lead pipelines.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Real-World Case Example */}
      <div className="mb-16 border border-gray-200 bg-white shadow-[inset_0_2px_1px_rgba(207,231,255,0.2)] p-7 sm:p-8 rounded-[12px]">
        <h3 className="text-xl font-semibold text-[#0B0F19] mb-3">Example: 5-Person Sales Team Case Study</h3>
        <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed mb-4">
          Consider an Indian B2B service agency with 5 account executives closing ₹50,000 average contract values at a baseline 20% win rate. When transitioning from disparate sheets to a unified operational CRM:
        </p>
        <ul className="space-y-3 text-sm text-[#4A5670] mb-4">
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-[#4A5670] shrink-0" />
            <span>Win rate lifts from 20% to ~25.8% through prompt multi-touch follow-ups.</span>
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-[#4A5670] shrink-0" />
            <span>Over 1,200 annual manual reporting hours are redirected toward active deal discovery.</span>
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-[#4A5670] shrink-0" />
            <span>Generates over ₹75 Lakhs in incremental pipeline revenue within 12 months.</span>
          </li>
        </ul>
      </div>

      {/* Internal Link to Custom Dashboards */}
      <div className="mb-16 border border-gray-200 bg-white shadow-[inset_0_2px_1px_rgba(207,231,255,0.2)] p-6 sm:p-8 rounded-[12px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <h3 className="text-lg font-semibold text-[#0B0F19] mb-1">Need a custom sales &amp; operations dashboard?</h3>
          <p className="text-sm text-[#4A5670]">Learn how we consolidate scattered CRM and accounting tools into one unified internal platform.</p>
        </div>
        <Link
          href="/services/internal-dashboards"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-100 hover:bg-white/20 text-[#0B0F19] text-sm font-medium transition-colors shrink-0"
        >
          Explore Dashboards <ArrowRight className="w-6 h-6" />
        </Link>
      </div>

      {/* FAQs */}
      <div className="mb-16">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B0F19] tracking-tight mb-6 flex items-center gap-2">
          <HelpCircle className="w-6 h-6 text-[#4A5670]" /> Frequently Asked Questions
        </h2>
        <ToolFaqAccordion items={faqs} />
      </div>
    </article>
  );
}
