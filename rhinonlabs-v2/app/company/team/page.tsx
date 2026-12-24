import Link from "next/link";
import { LeadTrigger } from "@/components/lead/LeadTrigger";
import { ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { keywordMetadata } from "@/components/KeywordPage";
import { COMPANY } from "@/lib/site";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { PANEL_CONTAINER, ScrollPanel } from "@/components/motion/ScrollPanel";
import { TeamProfileCard, type TeamMemberProfile } from "@/components/Pages/Company/TeamProfileCard";

export const metadata = keywordMetadata("/company/team");

const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    name: COMPANY.founder.name,
    badge: "Leadership",
    role: COMPANY.founder.jobTitle,
    bio: "Leads product strategy, system architecture, and client delivery at Rhinon Labs (operated by Rhinon Tech Private Limited) — helping startups and growing businesses ship AI agents, MVPs, and internal tools in 2–4 week fixed sprints.",
    image: "/images/photos/founder.jfif",
    linkedinUrl: COMPANY.founder.linkedin,
    highlights: [
      { label: "Company", value: "Rhinon Tech Private Limited" },
      { label: "Focus", value: "AI Agents · Product Strategy · Architecture" },
      { label: "Delivery Model", value: "2–4 Week Fixed Sprints" },
      { label: "Direct Discovery Calls", checked: true },
    ],
  },
  {
    name: "Ahmar Ansari",
    badge: "Engineering",
    role: "Software Developer",
    bio: "Software developer focused on building fast, scalable web applications, clean UI systems, and reliable full-stack integrations for modern product teams.",
    image: "/images/photos/Ahmar_DEV.jpeg",
    linkedinUrl: "https://www.linkedin.com/in/ahmar-ansari-80313225a/",
    highlights: [
      { label: "Role", value: "Software Developer" },
      { label: "Core Stack", value: "React · Next.js · TypeScript · Node.js" },
      { label: "Engineering Focus", value: "Frontend Systems & Full-Stack APIs" },
      { label: "Production Delivery", checked: true },
    ],
  },
];

const STUDIO_PILLARS = [
  {
    icon: Clock,
    title: "Founded June 2024",
    text: "Built to help founders and operations teams move from idea to production software in weeks, not quarters.",
  },
  {
    icon: Sparkles,
    title: "Senior-Led Execution",
    text: "No handoffs to junior benches — you collaborate directly with the engineers scoping and building your product.",
  },
  {
    icon: ShieldCheck,
    title: "100% IP Ownership",
    text: "Mutual NDA signed before discovery. Code, repositories, cloud accounts, and IP belong entirely to you.",
  },
];

export default function TeamPage() {
  return (
    <>
      <main className="mx-auto max-w-8xl box-content px-5 py-12 sm:px-8 sm:py-16">
        {/* Hero */}
        <header className="max-w-3xl">
          <EyebrowPill>Our Team</EyebrowPill>
          <ScrollRevealText
            as="h1"
            text="The engineers and builders behind Rhinon Labs"
            accentLastWord
            className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] sm:text-5xl lg:text-6xl"
          />
          <p className="mt-5 text-base leading-relaxed text-[#1F2937] sm:text-lg">
            We are a compact, AI-native software and product engineering team building
            autonomous AI agents, web platforms, and internal tools for startups and
            growing businesses across the US, UK, UAE, and India.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/about-us"
              className="rounded-full border border-[#DDE4FF] bg-[#F5F7FC] px-5 py-2 text-sm font-semibold text-[#002C70] transition-colors hover:bg-[#EEF3FF]"
            >
              About Rhinon Labs
            </Link>
            <Link
              href="/hire-developers"
              className="rounded-full border border-[#DDE4FF] bg-[#F5F7FC] px-5 py-2 text-sm font-semibold text-[#002C70] transition-colors hover:bg-[#EEF3FF]"
            >
              Hire developers
            </Link>
            <Link
              href="/company/careers"
              className="rounded-full border border-[#DDE4FF] bg-[#F5F7FC] px-5 py-2 text-sm font-semibold text-[#002C70] transition-colors hover:bg-[#EEF3FF]"
            >
              Careers
            </Link>
          </div>
        </header>

        {/* Studio Overview Section */}
        <section className="mt-14 border-t border-[#E3E8F2] pt-12">
          <ScrollRevealText
            as="h2"
            text="How our team works"
            className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
          />
          <p className="mt-2 max-w-2xl text-base text-[#1F2937]">
            Clear scope, fixed pricing before we build, and weekly demos on staging so you
            always judge progress by working software.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STUDIO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#DCE3F2] bg-[#F0F3FA] p-6 transition-all hover:border-[#002C70]/40 hover:shadow-lg"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF3FF] text-[#002C70]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B0F19]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1F2937]">
                    {pillar.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Team Member Cards */}
        <section className="mt-16 border-t border-[#E3E8F2] pt-12">
          <div className="text-center">
            <ScrollRevealText
              as="h2"
              text="Leadership & Engineering"
              className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0B0F19] sm:text-3xl"
            />
          </div>
          <div className="mx-auto mt-8 max-w-4xl space-y-12">
            {TEAM_MEMBERS.map((member, idx) => (
              <TeamProfileCard key={member.name} member={member} index={idx} />
            ))}
          </div>
        </section>
      </main>

      <ScrollPanel tone="gradient" className="mt-12 py-16 sm:py-20">
        <div className={`${PANEL_CONTAINER} space-y-5 text-center text-white`}>
          <ScrollRevealText
            as="h2"
            text="Ready to build with our team?"
            className="font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
          />
          <p className="mx-auto max-w-xl text-base leading-relaxed text-white/90">
            Book a 30-minute discovery call directly with our engineering team to scope
            your MVP, AI agent, or internal tool.
          </p>
          <div className="pt-2">
            <LeadTrigger
              schedule cta="team.final"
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
