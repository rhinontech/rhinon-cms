import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LeadTrigger } from "@/components/lead/LeadTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { COMPANY, SCHEMA_IDS, SITE_URL } from "@/lib/site";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";
import { PANEL_CONTAINER, ScrollPanel } from "@/components/motion/ScrollPanel";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";

export const metadata: Metadata = {
  title: "About Us — Rhinon Labs",
  description:
    "Rhinon Labs is an AI automation and custom software studio founded in 2024, helping startups and SMBs ship AI agents, workflow automations, and internal tools in 2–4 week sprints.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "About Us | Rhinon Labs",
    description:
      "Meet the team behind Rhinon Labs (operated by Rhinon Tech Private Limited). Custom AI agents, workflow automations, and internal tools.",
    url: `${SITE_URL}/about`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "About Rhinon Labs",
      },
    ],
  },
};

const HIGHLIGHTS = [
  { icon: Clock, label: "Founded June 2024" },
  { icon: Sparkles, label: "2–4 Week Fixed Sprints" },
  { icon: ShieldCheck, label: "100% Code Ownership" },
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_URL}/about#webpage`,
    url: `${SITE_URL}/about`,
    name: "About Us — Rhinon Labs",
    isPartOf: { "@id": SCHEMA_IDS.website },
    about: { "@id": SCHEMA_IDS.organization },
    mainEntity: {
      "@type": "Person",
      name: COMPANY.founder.name,
      jobTitle: COMPANY.founder.jobTitle,
      image: COMPANY.founder.image,
      sameAs: COMPANY.founder.linkedin,
      worksFor: { "@id": SCHEMA_IDS.organization },
    },
  };

  return (
    <div className="min-h-screen text-[#0B0F19] relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* Hero */}
      <section className="pt-14 sm:pt-20 pb-16 px-5 sm:px-8">
        <div className="max-w-8xl mx-auto text-center space-y-6">
          <EyebrowPill>About Rhinon Labs</EyebrowPill>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-[1.05] text-[#0B0F19] max-w-3xl mx-auto">
            Built for teams that want to{" "}
            <span className="serif-accent text-[1.08em]">
              scale without bloat
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#1F2937] max-w-2xl mx-auto leading-relaxed">
            Rhinon Labs is an AI automation and custom software studio founded in 2024 to help startups and SMBs
            eliminate repetitive manual work and unify scattered tools.
          </p>

          {/* Highlight Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200/90 bg-white/85 backdrop-blur-sm px-4 py-2 text-xs font-semibold text-[#0B0F19]"
              >
                <Icon className="w-3.5 h-3.5 text-[#002C70]" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story & Mission Bento */}
      <section className="py-12 px-5 sm:px-8">
        <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl brand-card-glow border border-gray-200/80 p-8 sm:p-10 space-y-4">
            <div className="inline-flex items-center gap-2 font-label text-xs font-semibold uppercase tracking-[0.16em] text-[#002C70]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Our Story</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0F19] tracking-[-0.025em]">
              Born from our own internal systems
            </h2>
            <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
              Born out of building the internal systems needed to run our own agency, we design custom AI agents,
              workflow automations, and internal dashboards in fast 2–4 week sprints.
            </p>
          </div>

          <div className="rounded-3xl brand-card-glow border border-gray-200/80 p-8 sm:p-10 space-y-4">
            <div className="inline-flex items-center gap-2 font-label text-xs font-semibold uppercase tracking-[0.16em] text-[#002C70]">
              <Target className="w-3.5 h-3.5" />
              <span>Our Mission</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B0F19] tracking-[-0.025em]">
              Real-time visibility &amp; full ownership
            </h2>
            <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
              Our mission is to give growing teams real-time operational visibility and 100% ownership of scalable
              software—so they can scale without adding headcount.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do & How We Work */}
      <section className="py-16 sm:py-20 px-5 sm:px-8 bg-[#F2F5FC]/70 border-y border-gray-200/70">
        <div className="max-w-8xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <EyebrowPill>How We Operate</EyebrowPill>
              <ScrollRevealText
                text="What sets Rhinon Labs apart"
                className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0F19] tracking-[-0.03em] leading-[1.08]"
              />
            </div>
            <p className="text-sm text-[#6B7891]">
              Serving startups &amp; SMBs across India and worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: "2–4 Week Sprints",
                desc: "Fixed scope and timeline agreed upfront with weekly staging releases.",
              },
              {
                title: "End-to-End Delivery",
                desc: "We handle UI/UX design, engineering, deployment, and hosting—no tech team needed.",
              },
              {
                title: "Works With Your Stack",
                desc: "Automations and dashboards built around your existing tools rather than replacing them.",
              },
              {
                title: "Full IP Ownership",
                desc: "You own 100% of your code, designs, accounts, and cloud infrastructure.",
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="rounded-3xl border border-gray-200/80 bg-white/95 p-6 space-y-2.5 transition-all hover:border-[#002C70]/50 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(28,43,255,0.2)]"
              >
                <span className="font-label text-xs font-semibold text-[#002C70] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-base font-extrabold text-[#0B0F19]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#1F2937] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-8xl mx-auto space-y-10">
          <div className="space-y-3">
            <EyebrowPill>Core Capabilities</EyebrowPill>
            <ScrollRevealText
              text="Systems we build for growing teams"
              className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0F19] tracking-[-0.03em] leading-[1.08]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "AI Agents & Smart Systems",
                desc: "Custom AI support bots trained on your docs, AI email triage, lead researchers, and document extractors built for real production workflows.",
                href: "/services/ai-agents",
              },
              {
                title: "Workflow Automation",
                desc: "End-to-end automations connecting your CRM, Slack, WhatsApp, email, and billing so manual data entry and follow-ups run on autopilot.",
                href: "/services/workflow-automation",
              },
              {
                title: "Internal Tools & MVPs",
                desc: "Custom admin dashboards, client portals, and full-stack web or mobile MVPs—like FurrCircle, SR Fitout, and Apexis Pro.",
                href: "/services/mvp-development",
              },
            ].map((cap) => (
              <Link
                key={cap.title}
                href={cap.href}
                className="group rounded-3xl border border-gray-200/80 bg-white/95 p-7 flex flex-col justify-between space-y-4 transition-all hover:border-[#002C70]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)]"
              >
                <div className="space-y-2.5">
                  <h3 className="font-display text-lg font-extrabold text-[#0B0F19] group-hover:text-[#002C70] transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#1F2937] leading-relaxed">{cap.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#002C70]">
                  Learn more
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Spotlight (Sleek Dark Contrast Card) */}
      <section className="py-10 px-5 sm:px-8">
        <div className="max-w-8xl mx-auto space-y-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0F19] p-8 sm:p-12 text-white shadow-[0_28px_70px_-36px_rgba(11,15,25,0.65)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-65"
              style={{
                background:
                  "radial-gradient(70% 80% at 15% 40%, rgba(28,43,255,0.28), transparent 65%)",
              }}
            />
            <div className="relative z-10">
              <div className="mb-7">
                <EyebrowPill tone="dark">Leadership</EyebrowPill>
              </div>
              <div className="flex flex-col sm:flex-row items-start gap-7 sm:gap-9">
                <a
                  href={COMPANY.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Prabhat Patra on LinkedIn"
                  className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-2xl border border-white/20 ring-4 ring-[#002C70]/20 transition-transform hover:scale-105 hover:ring-[#002C70]/50"
                >
                  <Image
                    src="/images/photos/founder.jfif"
                    alt="Prabhat Patra — Founder & Product Builder at Rhinon Labs"
                    fill
                    sizes="128px"
                    className="object-cover"
                    priority
                  />
                </a>
                <div className="space-y-4">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      Prabhat Patra
                    </h2>
                    <p className="text-sm text-[#8FA6FF] font-semibold mt-0.5">
                      Founder &amp; Product Builder
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl">
                    Prabhat Patra is the Founder &amp; Product Builder at Rhinon Labs and Rhinon Tech, specializing in
                    full-stack product engineering, AI agents, and workflow automation. With 5+ years of experience
                    building scalable SaaS and web platforms, he helps startups and SMBs turn complex operations into
                    streamlined software systems.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {["Full-Stack Engineering", "AI Agents", "Workflow Automation"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/90"
                      >
                        {tag}
                      </span>
                    ))}
                    <a
                      href={COMPANY.founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#002C70] hover:bg-[#001F52] px-4 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Legal & Registered Office */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-gray-200/80 bg-white/95 p-7 space-y-3">
              <div className="flex items-center gap-2.5 text-[#0B0F19] font-display font-bold">
                <Building2 className="w-5 h-5 text-[#002C70]" />
                <span>Legal Entity</span>
              </div>
              <p className="font-display text-lg text-[#0B0F19] font-extrabold">{COMPANY.legalName}</p>
              <p className="text-sm text-[#1F2937]">
                CIN: <span className="font-label text-[#0B0F19]">{COMPANY.cin}</span> · Operations started June 2024
              </p>
            </div>

            <div className="rounded-3xl border border-gray-200/80 bg-white/95 p-7 space-y-3">
              <div className="flex items-center gap-2.5 text-[#0B0F19] font-display font-bold">
                <MapPin className="w-5 h-5 text-[#002C70]" />
                <span>Registered Office</span>
              </div>
              <p className="text-sm text-[#1F2937] leading-relaxed">
                {COMPANY.address.streetAddress}, {COMPANY.address.locality}, Ganjam, {COMPANY.address.region}{" "}
                {COMPANY.address.postalCode}, {COMPANY.address.countryName}
              </p>
              <div className="flex flex-wrap gap-5 pt-1 text-sm font-medium text-[#0B0F19]">
                <a href={`tel:${COMPANY.phoneE164}`} className="inline-flex items-center gap-1.5 hover:text-[#002C70] transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#002C70]" /> {COMPANY.phone}
                </a>
                <a href={`mailto:${COMPANY.email}`} className="inline-flex sm:hidden items-center gap-1.5 hover:text-[#002C70] transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[#002C70]" /> {COMPANY.email}
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${COMPANY.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#002C70] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#002C70]" /> {COMPANY.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <ScrollPanel tone="gradient" className="py-16 sm:py-24">
        <div className={`${PANEL_CONTAINER} px-4 sm:px-6 text-center text-white space-y-5`}>
          <ScrollRevealText
            as="h2"
            text="Ready to automate your operations?"
            className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em]"
          />
          <p className="text-base text-white/90 max-w-xl mx-auto leading-relaxed">
            Book a 30-minute discovery call to scope your MVP, AI agent, or internal tool.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <LeadTrigger
              schedule cta="about.final"
              className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F2F5FC] px-7 py-3.5 text-sm font-semibold text-[#002C70] transition-colors"
            >
              Book a Free Discovery Call
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
            </LeadTrigger>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </ScrollPanel>
      {/* Breathing room between the CTA panel and the footer */}
      <div aria-hidden="true" className="h-16 sm:h-24" />
    </div>
  );
}
