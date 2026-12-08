import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Mail,
  Phone,
  Building2,
  Linkedin,
  Sparkles,
  Target,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, SCHEMA_IDS, SITE_URL } from "@/lib/site";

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
    <div className="min-h-screen bg-white pt-32 pb-24 px-6 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* Ambient top radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] opacity-25 blur-3xl -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(91,123,255,0.45), rgba(45,212,191,0.15) 50%, transparent 75%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10 space-y-16">
        {/* Hero */}
        <section className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 bg-[#F2F5FC] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-xs font-medium tracking-widest text-[#1C2BFF] uppercase font-sans">
              About Rhinon Labs
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-normal tracking-tight text-transparent bg-clip-text bg-linear-to-b from-[#0B0F19] to-[#4A5670] leading-[1.1] max-w-3xl mx-auto">
            Built for teams that want to{" "}
            <span className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 pr-1">
              scale without bloat
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#0B0F19] max-w-2xl mx-auto leading-relaxed">
            Rhinon Labs is an AI automation and custom software studio founded in 2024 to help startups and SMBs
            eliminate repetitive manual work and unify scattered tools.
          </p>

          {/* Highlight Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-[#F2F5FC] px-4 py-2 text-xs font-medium text-[#0B0F19]/85 backdrop-blur-md"
              >
                <Icon className="w-3.5 h-3.5 text-cyan-400" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Story & Mission Bento */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-[#F2F5FC] p-7 sm:p-8 shadow-[inset_0_1px_1px_rgba(207,231,255,0.12)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(100% 70% at 0% 0%, rgba(91,123,255,0.14), transparent 60%)",
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-cyan-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Story</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#0B0F19] tracking-tight">
                Born from our own internal systems
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4A5670] leading-relaxed">
                Born out of building the internal systems needed to run our own agency, we design custom AI agents,
                workflow automations, and internal dashboards in fast 2–4 week sprints.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-[#F2F5FC] p-7 sm:p-8 shadow-[inset_0_1px_1px_rgba(207,231,255,0.12)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60"
              style={{
                background:
                  "radial-gradient(100% 70% at 100% 0%, rgba(45,212,191,0.12), transparent 60%)",
              }}
            />
            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-teal-400">
                <Target className="w-3.5 h-3.5" />
                <span>Our Mission</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#0B0F19] tracking-tight">
                Real-time visibility &amp; full ownership
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4A5670] leading-relaxed">
                Our mission is to give growing teams real-time operational visibility and 100% ownership of scalable
                software—so they can scale without adding headcount.
              </p>
            </div>
          </div>
        </section>

        {/* What We Do & How We Work */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400">
                How We Operate
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B0F19] tracking-tight mt-1">
                What sets Rhinon Labs apart
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6B7891]">
              Serving startups &amp; SMBs across India and worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-200 bg-[#F2F5FC] p-5 space-y-2 backdrop-blur-md"
              >
                <h3 className="text-sm font-semibold text-[#0B0F19]">{item.title}</h3>
                <p className="text-xs text-[#0B0F19]/65 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What We Build */}
        <section className="space-y-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400">
              Core Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B0F19] tracking-tight mt-1">
              Systems we build for growing teams
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
                className="group rounded-2xl border border-gray-200 bg-[#F2F5FC] p-6 space-y-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#1C2BFF]/40 hover:bg-white"
              >
                <h3 className="text-base font-semibold text-[#0B0F19] group-hover:text-cyan-400 transition-colors">
                  {cap.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#0B0F19]/65 leading-relaxed">{cap.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Founder Spotlight */}
        <section className="relative overflow-hidden rounded-3xl border border-gray-200 bg-[#F2F5FC] p-7 sm:p-10 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              background:
                "radial-gradient(90% 80% at 15% 50%, rgba(91,123,255,0.12), transparent 60%)",
            }}
          />
          <div className="relative z-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-400 mb-6">
              Leadership
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-7 sm:gap-9">
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-2xl border border-gray-300 ring-4 ring-blue-500/10">
                <Image
                  src="/images/photos/founder.jfif"
                  alt="Prabhat Patra — Founder & Product Builder at Rhinon Labs"
                  fill
                  sizes="128px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B0F19] tracking-tight">
                    Prabhat Patra
                  </h2>
                  <p className="text-sm text-[#1C2BFF] font-semibold mt-0.5">
                    Founder &amp; Product Builder
                  </p>
                </div>
                <p className="text-sm sm:text-[15px] text-[#0B0F19]/75 leading-relaxed max-w-2xl">
                  Prabhat Patra is the Founder &amp; Product Builder at Rhinon Labs and Rhinon Tech, specializing in
                  full-stack product engineering, AI agents, and workflow automation. With 5+ years of experience
                  building scalable SaaS and web platforms, he helps startups and SMBs turn complex operations into
                  streamlined software systems.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {["Full-Stack Engineering", "AI Agents", "Workflow Automation"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-gray-200 bg-[#F2F5FC] px-3 py-1 text-xs text-[#0B0F19]/75"
                    >
                      {tag}
                    </span>
                  ))}
                  <a
                    href={COMPANY.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/25 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300 hover:bg-blue-500/20 hover:text-[#0B0F19] transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legal & Registered Office */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-200 bg-[#F2F5FC] p-6 space-y-3 backdrop-blur-md">
            <div className="flex items-center gap-2.5 text-[#0B0F19] font-medium">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>Legal Entity</span>
            </div>
            <p className="text-base text-[#0B0F19] font-medium">{COMPANY.legalName}</p>
            <p className="text-xs text-[#4A5670]">
              CIN: <span className="font-mono text-[#0B0F19]">{COMPANY.cin}</span> · Operations started June 2024
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-[#F2F5FC] p-6 space-y-3 backdrop-blur-md">
            <div className="flex items-center gap-2.5 text-[#0B0F19] font-medium">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Registered Office</span>
            </div>
            <p className="text-xs sm:text-sm text-[#0B0F19]/75 leading-relaxed">
              {COMPANY.address.streetAddress}, {COMPANY.address.locality}, Ganjam, {COMPANY.address.region}{" "}
              {COMPANY.address.postalCode}, {COMPANY.address.countryName}
            </p>
            <div className="flex flex-wrap gap-5 pt-1 text-xs text-[#0B0F19]">
              <a href={`tel:${COMPANY.phoneE164}`} className="inline-flex items-center gap-1.5 hover:text-[#0B0F19]">
                <Phone className="w-3.5 h-3.5 text-cyan-400" /> {COMPANY.phone}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-1.5 hover:text-[#0B0F19]">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> {COMPANY.email}
              </a>
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="rounded-3xl border border-gray-200 bg-gradient-to-r from-blue-500/10 via-cyan-500/5 to-transparent p-8 sm:p-10 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#0B0F19] tracking-tight">
            Ready to automate your operations?
          </h2>
          <p className="text-sm sm:text-base text-[#0B0F19]/65 max-w-xl mx-auto">
            Book a 30-minute discovery call to scope your MVP, AI agent, or internal tool.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <Link
              href="/schedule-call"
              className="inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all"
            >
              Book a Free Discovery Call
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-[#F2F5FC] hover:bg-gray-100 px-6 py-3.5 text-sm font-medium text-[#0B0F19] transition-all"
            >
              View Case Studies
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
