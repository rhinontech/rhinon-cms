import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { ToolFaqAccordion } from "./ToolFaqAccordion";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

export function OnboardingGuideContent() {
  const faqs = [
    {
      q: "How long should an employee onboarding process take?",
      a: "Effective onboarding lasts at least 90 days. While basic admin setup and paperwork happen before Day 1, structured check-ins at 30, 60, and 90 days ensure role clarity, tool adoption, and long-term team retention.",
    },
    {
      q: "Why do small teams need an onboarding checklist?",
      a: "In early-stage startups and SMBs, onboarding knowledge usually lives in one founder's head. A written, systematic checklist prevents forgotten logins, missed compliance steps, and slow ramp-up times without requiring a full-time HR department.",
    },
    {
      q: "Can I customize this checklist for my company?",
      a: "Yes. Enter your company name above, choose your hiring volume, and click 'Generate My Checklist'. You can check off tasks live, print to PDF, or email it to your hiring manager as a working SOP.",
    },
    {
      q: "When should we automate employee onboarding?",
      a: "Once you hire more than 2–3 team members a quarter, manual onboarding becomes a bottleneck. Automated welcome emails, Slack invites, workspace provisioning, and document collection save 15+ hours per hire.",
    },
  ];

  return (
    <div className="bg-[#F2F5FC]/70 border-t border-gray-200/70 text-[#0B0F19] print:hidden">
      <article className="max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-20">
        {/* Overview */}
        <div className="max-w-3xl space-y-4">
          <EyebrowPill>Operational SOP</EyebrowPill>
          <ScrollRevealText
            text="Why structured employee onboarding matters for small teams."
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
          />
          <p className="text-[#4A5670] leading-relaxed text-base sm:text-lg pt-2">
            Hiring great talent is expensive, but losing them in the first 90 days is even more costly. Industry research shows that companies with a standardized onboarding workflow achieve{" "}
            <strong className="text-[#0B0F19]">50% higher new hire productivity</strong> and improve retention by up to{" "}
            <strong className="text-[#0B0F19]">69%</strong>.
          </p>
          <p className="text-[#4A5670] leading-relaxed text-sm sm:text-base">
            For startups and growing agencies without a dedicated People/HR department, early onboarding is frequently rushed. Essential security setups are delayed, credentials are sent over unencrypted chats, and new hires spend their first week waiting for access instead of shipping work. This checklist gives you an enterprise-grade structure designed specifically for teams of 5 to 50.
          </p>
        </div>

        {/* The 5 Phases */}
        <div>
          <div className="space-y-3 mb-8">
            <EyebrowPill>Step-by-Step Blueprint</EyebrowPill>
            <ScrollRevealText
              text="The 5 phases of startup onboarding."
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B0F19]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                phase: "Phase 01",
                title: "Pre-Day 1 (Pre-boarding)",
                body: "Send signed offer letters, hardware, Google Workspace/Slack logins, and invite them to an onboarding buddy before their first official morning. Eliminates first-day idle anxiety.",
              },
              {
                phase: "Phase 02",
                title: "Day 1: Connection & Context",
                body: "Focus on welcoming the person, not drowning them in policy docs. A warm team introduction, an overview of company vision, and a scheduled lunch or coffee chat make the biggest impression.",
              },
              {
                phase: "Phase 03",
                title: "Week 1: Tools & Role Expectations",
                body: "Deep-dive into tech stacks, internal documentation, CRM, or codebases. Establish clear 30-day goals so the new hire understands what great performance looks like.",
              },
              {
                phase: "Phases 04 & 05",
                title: "Month 1 to 3: Autonomy & Review",
                body: "Assign their first high-impact project, conduct 30-day bi-weekly check-ins, and conclude with a formal 90-day review to confirm mutual fit and quarterly career roadmaps.",
              },
            ].map((item) => (
              <div
                key={item.phase}
                className="rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 p-7 sm:p-8 flex flex-col gap-2 hover:border-[#1C2BFF]/40 transition-colors"
              >
                <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">
                  {item.phase}
                </p>
                <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                  {item.title}
                </h3>
                <p className="text-[#4A5670] text-sm sm:text-[15px] leading-relaxed mt-1">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 p-8 sm:p-10 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#0B0F19]">
              3 mistakes that derail early onboarding
            </h2>
          </div>
          <ul className="space-y-4 text-[#4A5670] text-sm sm:text-base">
            {[
              {
                lead: "Assuming common knowledge:",
                body: "Acronyms, client history, and unspoken conventions must be written down in an accessible internal wiki or handbook.",
              },
              {
                lead: "Lack of dedicated mentorship:",
                body: "Always pair new hires with an onboarding buddy outside their direct reporting line for informal everyday questions.",
              },
              {
                lead: "Manual access management:",
                body: "Spending 3 hours manually configuring Google Drive permissions, GitHub repos, and CRM seats introduces errors. Automate access provisioning with role-based presets.",
              },
            ].map((mistake) => (
              <li key={mistake.lead} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#1C2BFF] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#0B0F19]">{mistake.lead}</strong> {mistake.body}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Internal Link Card (Sleek Dark Block) */}
        <div className="rounded-3xl bg-[#0B0F19] text-white border border-white/10 p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-[0_24px_60px_-34px_rgba(11,15,25,0.55)]">
          <div className="space-y-2">
            <EyebrowPill tone="dark">Technical Blueprint</EyebrowPill>
            <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-white">
              Need to automate this entire workflow?
            </h3>
            <p className="text-sm text-[#CBD5E1]">
              Read our complete engineering blueprint on automating onboarding without an HR department.
            </p>
          </div>
          <Link
            href="/blogs/automate-employee-onboarding-small-company"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors shrink-0"
          >
            <span>Read the Guide</span>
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
