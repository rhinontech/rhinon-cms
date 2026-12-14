'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  Layers3,
  LockKeyhole,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import Link from 'next/link';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { ScrollPanel } from '@/components/motion/ScrollPanel';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

type Card = { title: string; text: string; tag?: string };
type Section = { eyebrow: string; title: string; intro: string; cards: Card[] };
type PageData = {
  label: string;
  title: string;
  accent: string;
  intro: string;
  cta: string;
  note: string;
  proof: [string, string][];
  sections: Section[];
  faqs: [string, string][];
  closing: string;
};

const pages: Record<string, PageData> = {
  careers: {
    label: 'Careers at RhinonLabs',
    title: 'Make useful things.',
    accent: 'With good people.',
    intro:
      'Join a close-knit product engineering team working across software, AI, and digital products. Bring curiosity, care for craft, and a point of view.',
    cta: 'Start a Conversation',
    note: 'No active roles listed today · Introductions welcome',
    proof: [
      ['Small teams', 'Work closely'],
      ['Real products', 'Ship to users'],
      ['Room to learn', 'Grow your craft'],
      ['Shared ownership', 'See it through'],
    ],
    sections: [
      {
        eyebrow: 'Life Here',
        title: 'Thoughtful work. Straightforward people.',
        intro:
          'We do our best work when the goal is clear, feedback is kind, and everyone can take ownership.',
        cards: [
          {
            title: 'Stay close to the problem',
            text: 'Understand the people using what you build and the job they need it to do.',
          },
          {
            title: 'Make progress visible',
            text: 'Share early, raise questions, and keep decisions easy for the team to follow.',
          },
          {
            title: 'Build with care',
            text: 'Use modern tools, including AI, while checking the details and owning the result.',
          },
          {
            title: 'Keep getting better',
            text: 'Learn through real product work, thoughtful reviews, and support from teammates.',
          },
        ],
      },
      {
        eyebrow: 'Areas We Hire',
        title: 'Bring your perspective to the work.',
        intro: 'Openings vary as our projects grow. These are the skills that often help our teams.',
        cards: [
          { title: 'Engineering', text: 'Web, mobile, backend, cloud, and applied AI.' },
          { title: 'Product & Design', text: 'Research, product thinking, and accessible experiences.' },
          { title: 'Quality & Delivery', text: 'Automation, QA, DevOps, and project coordination.' },
        ],
      },
    ],
    faqs: [
      [
        'Are there open positions right now?',
        'We post roles when they are active. You can still introduce yourself and tell us which work interests you.',
      ],
      [
        'Can I share a portfolio or GitHub?',
        'Yes. Share links to work you can discuss, along with a short note about your contribution.',
      ],
      [
        'Where is the team based?',
        'Our team works across locations. Each opening describes its location and working arrangement.',
      ],
    ],
    closing: 'Tell us what you like building and what kind of team helps you do your best work.',
  },
  'how-we-work': {
    label: 'How We Work',
    title: 'A good build starts',
    accent: 'with a clear why.',
    intro:
      'We bring product thinking and senior engineering together from the first conversation, then keep the work visible as it moves from idea to launch.',
    cta: 'Talk Through Your Project',
    note: 'A senior engineer helps shape the next step.',
    proof: [
      ['Discover', 'Get aligned'],
      ['Design', 'Make a plan'],
      ['Build', 'Review often'],
      ['Launch', 'Keep improving'],
    ],
    sections: [
      {
        eyebrow: 'Our Rhythm',
        title: 'Four stages. One team beside you.',
        intro:
          'The details change from project to project. Clear goals and close collaboration stay constant.',
        cards: [
          {
            title: '01 · Understand',
            text: 'Get clear on users, workflows, goals, risks, and what success should look like.',
          },
          {
            title: '02 · Shape',
            text: 'Choose the right first scope, architecture, milestones, and people.',
          },
          {
            title: '03 · Make',
            text: 'Build in short cycles, test continuously, and review working software together.',
          },
          {
            title: '04 · Evolve',
            text: 'Launch carefully, hand over cleanly, and improve from real product feedback.',
          },
        ],
      },
      {
        eyebrow: 'Ways To Work Together',
        title: 'Start at the stage you are in.',
        intro: 'Choose a focused project, an ongoing product team, or extra engineering capacity.',
        cards: [
          {
            title: 'Fixed-scope development',
            text: 'Agree deliverables, milestones, and cost before development starts.',
            tag: 'Defined project',
          },
          {
            title: 'AI Velocity Pods',
            text: 'A senior team focused on a measurable product outcome.',
            tag: 'Ongoing team',
          },
          {
            title: 'Dedicated developers',
            text: 'Add experienced engineers to your existing team.',
            tag: 'Team extension',
          },
        ],
      },
    ],
    faqs: [
      [
        'How do projects get started?',
        'We talk through your users, goals, systems, and constraints. Discovery can help define the first buildable scope.',
      ],
      [
        'How will we see progress?',
        'We agree a review cadence and show working software regularly, so decisions happen with context.',
      ],
      [
        'Can our team be involved?',
        'Yes. We work alongside product, design, engineering, security, and operations stakeholders.',
      ],
    ],
    closing:
      'Bring us the challenge, even if the answer is still unclear. We can help make the next step concrete.',
  },
  'fixed-scope-development': {
    label: 'Fixed-Scope Development',
    title: 'Know what you are building',
    accent: 'before the build begins.',
    intro:
      'A carefully defined scope gives your team a shared target, clear milestones, and an agreed price. We make assumptions and dependencies visible up front.',
    cta: 'Scope a Project',
    note: 'The plan is reviewed together before work starts.',
    proof: [
      ['Deliverables', 'Written and specific'],
      ['Milestones', 'Progress you can see'],
      ['Acceptance', 'Agreed together'],
      ['Changes', 'Reviewed openly'],
    ],
    sections: [
      {
        eyebrow: 'The Scope',
        title: 'Specific enough to build with confidence.',
        intro: 'We document the decisions that help keep delivery predictable and collaboration healthy.',
        cards: [
          {
            title: 'What will be delivered',
            text: 'Features, integrations, design work, documentation, and launch responsibilities.',
          },
          {
            title: 'What “done” means',
            text: 'Acceptance criteria for each milestone, agreed with the people reviewing the work.',
          },
          {
            title: 'What the plan depends on',
            text: 'Access, third-party services, decisions, and client inputs are recorded.',
          },
          {
            title: 'How timing and cost work',
            text: 'Milestones and price reflect the agreed scope and its assumptions.',
          },
        ],
      },
      {
        eyebrow: 'When Something Changes',
        title: 'Make room for new information.',
        intro: 'A useful plan can adapt. We review the request and its impact before changing the work.',
        cards: [
          {
            title: 'Clarify the need',
            text: 'Understand the user problem and how it relates to existing deliverables.',
          },
          {
            title: 'Show the impact',
            text: 'Review effort, dependencies, cost, and timing together.',
          },
          {
            title: 'Agree the path',
            text: 'Update scope or trade off priorities before implementation begins.',
          },
        ],
      },
    ],
    faqs: [
      [
        'What if requirements are still changing?',
        'Start with discovery. We can map open questions and define a stable first release before estimating the build.',
      ],
      [
        'Can I add features later?',
        'Yes. We can assess each request and agree whether it extends scope or replaces another priority.',
      ],
      [
        'How are payments structured?',
        'Payment and milestone terms are agreed in the project contract and tied to its deliverables.',
      ],
    ],
    closing:
      'Share a product idea, brief, or backlog. We will help determine whether it is ready to scope.',
  },
  'security-and-compliance': {
    label: 'Security & Compliance',
    title: 'Trust is built into',
    accent: 'the way we work.',
    intro:
      'Security requirements depend on your product, data, and customers. We work with your owners to translate agreed needs into architecture, engineering tasks, and delivery practices.',
    cta: 'Discuss Your Requirements',
    note: 'Engineering support only · Compliance decisions stay with your organization.',
    proof: [
      ['Access', 'Scoped by role'],
      ['Data', 'Handled by agreement'],
      ['Delivery', 'Reviewed and tested'],
      ['Ownership', 'Clear in contract'],
    ],
    sections: [
      {
        eyebrow: 'Engineering Approach',
        title: 'Practical controls, planned early.',
        intro: 'Make security decisions visible from discovery through handover.',
        cards: [
          {
            title: 'Map risks and data',
            text: 'Identify sensitive information, trust boundaries, risks, and expected safeguards.',
          },
          {
            title: 'Control access',
            text: 'Agree permissions for repositories, tools, infrastructure, and production systems.',
          },
          {
            title: 'Build securely',
            text: 'Use review, dependency checks, and testing suited to the product requirements.',
          },
          {
            title: 'Document the handover',
            text: 'Record agreed controls, deployment details, and ongoing operational responsibilities.',
          },
        ],
      },
      {
        eyebrow: 'Common Trust Questions',
        title: 'Plan around your requirements.',
        intro: 'We can support the engineering work with your privacy, legal, and security advisers.',
        cards: [
          {
            title: 'Healthcare data',
            text: 'Plan software safeguards and data flows with your compliance owners.',
            tag: 'Healthcare',
          },
          {
            title: 'Privacy engineering',
            text: 'Design for data access, retention, consent, and deletion workflows.',
            tag: 'Privacy',
          },
          {
            title: 'IP protection',
            text: 'Clarify confidentiality, ownership, access, and handover.',
            tag: 'Ownership',
          },
        ],
      },
    ],
    faqs: [
      [
        'Are you ISO certified?',
        'We only publish certifications RhinonLabs can verify. Contact us for current company documentation.',
      ],
      [
        'Can you guarantee HIPAA or GDPR compliance?',
        'No. Compliance depends on your organization, product configuration, contracts, and operations. We can implement controls alongside your advisers.',
      ],
      [
        'Can security requirements be included in scope?',
        'Yes. We can document controls, owners, acceptance criteria, and evidence deliverables in the project plan.',
      ],
    ],
    closing:
      'Tell us which security or customer requirements your team needs to plan for. We will map the engineering work with you.',
  },
  'hipaa-compliance': {
    label: 'Healthcare Software',
    title: 'Handle health data',
    accent: 'with care at every layer.',
    intro:
      'We help healthcare teams turn agreed safeguards into software decisions: trace data flows, define access, plan auditability, and keep clinical review in the loop.',
    cta: 'Discuss a Healthcare Product',
    note: 'Engineering guidance · HIPAA compliance depends on your organization and system operations.',
    proof: [
      ['Data flows', 'Know where PHI moves'],
      ['Access', 'Least-necessary roles'],
      ['Audit trail', 'Plan for review'],
      ['Clinical', 'Keep people involved'],
    ],
    sections: [
      {
        eyebrow: 'Build Considerations',
        title: 'Start with the information and its journey.',
        intro: 'Map the system before choosing controls. Your compliance and legal owners provide the requirements.',
        cards: [
          {
            title: 'Data-flow map',
            text: 'Follow information through apps, integrations, storage, analytics, and support.',
          },
          {
            title: 'Role-based access',
            text: 'Align permissions with real user responsibilities and least-necessary access.',
          },
          {
            title: 'Audit logging',
            text: 'Agree which events to record, retention needs, and who reviews activity.',
          },
          {
            title: 'Vendor integrations',
            text: 'Review APIs and third parties before protected information is shared.',
          },
          {
            title: 'Recovery planning',
            text: 'Define backup protection, restoration steps, and operational owners.',
          },
          {
            title: 'Human oversight',
            text: 'Keep qualified clinicians involved in decisions and patient-facing AI outputs.',
          },
        ],
      },
      {
        eyebrow: 'A Practical Start',
        title: 'Assess the system. Prioritize the work.',
        intro: 'We can help document technical scope and remediation options with your compliance team.',
        cards: [
          { title: 'Define what is in scope', text: 'List products, environments, data types, and integrations.' },
          { title: 'Review current controls', text: 'Compare implementation with requirements identified by your team.' },
          { title: 'Plan improvements', text: 'Prioritize changes, owners, and acceptance checks.' },
        ],
      },
    ],
    faqs: [
      [
        'Is software “HIPAA certified”?',
        'There is no general HHS certification for software. Compliance depends on organizational safeguards, agreements, and operations.',
      ],
      [
        'Can you sign a BAA?',
        'That depends on the project and parties. Agreement requirements must be reviewed before any PHI is shared or processed.',
      ],
      [
        'Do you provide legal or compliance certification?',
        'No. We provide engineering services, not legal advice, audits, or official certification.',
      ],
    ],
    closing:
      'Describe your product, data flows, and requirements. We will help your team understand the engineering scope.',
  },
  'gdpr-compliance': {
    label: 'Privacy Engineering',
    title: 'Make privacy work',
    accent: 'inside the product.',
    intro:
      'We help implement privacy requirements in data models, settings, and workflows, in collaboration with your privacy lead or legal advisers.',
    cta: 'Discuss Privacy Engineering',
    note: 'Engineering guidance · Your organization and legal advisers determine GDPR obligations.',
    proof: [
      ['Data map', 'Know the lifecycle'],
      ['Minimize', 'Collect with purpose'],
      ['User rights', 'Support workflows'],
      ['Privacy', 'Design it in'],
    ],
    sections: [
      {
        eyebrow: 'Privacy In Practice',
        title: 'Turn requirements into usable controls.',
        intro: 'Privacy touches product behavior, system design, and daily operations.',
        cards: [
          {
            title: 'Data inventory',
            text: 'Record personal data, purposes, systems, integrations, and retention expectations.',
          },
          {
            title: 'Consent and preferences',
            text: 'Build settings that reflect decisions made by your privacy team.',
          },
          {
            title: 'Access and export',
            text: 'Support user requests to review or receive information.',
          },
          {
            title: 'Deletion and retention',
            text: 'Plan how data is removed or retained across connected systems.',
          },
          {
            title: 'Vendors and transfers',
            text: 'Identify processors, hosting regions, and the data they receive.',
          },
          {
            title: 'Careful analytics',
            text: 'Limit collection and avoid identifiers that are not needed.',
          },
        ],
      },
      {
        eyebrow: 'How To Start',
        title: 'Map. Prioritize. Implement.',
        intro: 'Work with privacy owners to translate obligations into product requirements and operational tasks.',
        cards: [
          { title: 'Map', text: 'Understand what data exists and where it moves.' },
          { title: 'Prioritize', text: 'Agree actions, owners, and acceptance criteria.' },
          { title: 'Implement', text: 'Build and review controls with the team.' },
        ],
      },
    ],
    faqs: [
      [
        'Can you make our product GDPR compliant?',
        'We can implement technical controls, but cannot guarantee compliance. Your organization owns legal decisions and product operations.',
      ],
      [
        'Do you act as a Data Protection Officer?',
        'No. We work with your designated DPO or legal advisers as an engineering partner.',
      ],
      [
        'Can you build deletion and export workflows?',
        'Yes. We can scope technical workflows across relevant systems with your privacy owners.',
      ],
    ],
    closing: 'Tell us what data the product handles and which user needs you want to support.',
  },
  'ip-protection': {
    label: 'Ownership & Confidentiality',
    title: 'Protect the work',
    accent: 'from the first conversation.',
    intro:
      'Clear agreements, controlled access, and a complete handover help your team stay in control of its product and intellectual property.',
    cta: 'Discuss IP & Project Terms',
    note: 'Final ownership terms are set in the signed agreement.',
    proof: [
      ['Confidentiality', 'NDA available'],
      ['Ownership', 'Written terms'],
      ['Access', 'Project-scoped'],
      ['Handover', 'Code and records'],
    ],
    sections: [
      {
        eyebrow: 'How We Protect The Work',
        title: 'Make ownership part of the plan.',
        intro: 'Agree practical details before implementation so both teams know how the product will be handled.',
        cards: [
          {
            title: 'Confidentiality first',
            text: 'Review a mutual NDA before discussing sensitive product details.',
          },
          {
            title: 'Written ownership terms',
            text: 'Define deliverables, payment conditions, and pre-existing materials in the contract.',
          },
          {
            title: 'Repository and account access',
            text: 'Agree where the source lives, who has access, and who controls cloud accounts.',
          },
          {
            title: 'Third-party components',
            text: 'Identify dependencies and record relevant open-source and vendor licenses.',
          },
          {
            title: 'AI-assisted engineering',
            text: 'Agree which tools can be used and what code or data can be shared with them.',
          },
          {
            title: 'Complete handover',
            text: 'Transfer agreed source code, documentation, credentials, and operating notes.',
          },
        ],
      },
    ],
    faqs: [
      [
        'Can you sign our NDA?',
        'We can review a mutual NDA or your organization’s agreement before confidential details are shared.',
      ],
      [
        'Who owns the source code?',
        'The signed project agreement defines ownership, payment terms, and pre-existing materials.',
      ],
      [
        'Can we use our own repositories and accounts?',
        'Yes. Repository and infrastructure arrangements can be agreed during project setup.',
      ],
      [
        'What about open-source licenses?',
        'Third-party and open-source components remain subject to their own licenses.',
      ],
    ],
    closing:
      'Before sharing sensitive details, tell us what confidentiality or ownership terms your team needs reviewed.',
  },
};

const flow = [
  { label: 'Discover', text: 'Align on the problem, users, and measurable outcomes.', icon: Compass },
  { label: 'Shape', text: 'Choose a useful first scope, milestones, and technical path.', icon: Layers3 },
  { label: 'Build', text: 'Ship in weekly reviewable staging releases with your team.', icon: Workflow },
  { label: 'Protect', text: 'Plan for IP ownership, access controls, and clean handover.', icon: ShieldCheck },
];

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export default function CompanyLandingPage({ pageKey }: { pageKey: keyof typeof pages }) {
  const content = pages[pageKey];
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const active = flow[activeStep];
  const ActiveIcon = active.icon;

  return (
    <div className="text-[#0B0F19]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-14 sm:pt-20 pb-14 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[540px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.22), transparent 68%)' }}
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <div className="space-y-5">
              <EyebrowPill>{content.label}</EyebrowPill>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[1.03] text-[#0B0F19]">
                {content.title}
                <span className="serif-accent text-[1.08em] block mt-1">{content.accent}</span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#4A5670]">
                {content.intro}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  href="/contact-us"
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-7 py-3.5 text-sm font-semibold text-white transition-colors shadow-[0_14px_30px_-14px_rgba(28,43,255,0.6)]"
                >
                  <span>{content.cta}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <span className="max-w-xs text-xs leading-5 text-[#6B7891]">{content.note}</span>
              </div>
              <a
                href="#page-content"
                className="pt-2 inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.14em] text-[#4A5670] hover:text-[#1C2BFF] transition-colors"
              >
                <span>See how we can help</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Interactive Delivery Console — sleek high-contrast dark surface */}
            <div className="rounded-3xl bg-[#0B0F19] border border-white/10 p-6 sm:p-8 text-white shadow-[0_32px_80px_-36px_rgba(11,15,25,0.55)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#8EA2FF]">
                    The RhinonLabs Way
                  </p>
                  <p className="mt-1.5 font-display text-xl sm:text-2xl font-extrabold tracking-[-0.025em] text-white">
                    One team. Clear momentum.
                  </p>
                </div>
                <span className="font-label text-[11px] uppercase tracking-[0.12em] text-white/55 tabular-nums">
                  0{activeStep + 1} / 04
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {flow.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = activeStep === index;
                  return (
                    <button
                      key={step.label}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-pressed={isActive}
                      className={`flex flex-col items-start justify-between min-h-[5.25rem] rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1C2BFF] border-[#1C2BFF] text-white shadow-[0_12px_28px_-14px_rgba(28,43,255,0.85)]'
                          : 'bg-white/[0.04] border-white/10 text-white/85 hover:bg-white/[0.08] hover:border-white/25'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#8EA2FF]'}`}
                      />
                      <span className="text-xs font-semibold">{step.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1C2BFF]/20 border border-[#1C2BFF]/40 text-[#8EA2FF]">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#8EA2FF]">
                      Stage 0{activeStep + 1} · {active.label}
                    </p>
                    <p className="mt-1 text-sm sm:text-[15px] font-semibold text-white leading-snug">
                      {active.text}
                    </p>
                  </div>
                </div>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-[#1C2BFF]"
                    animate={{ width: `${((activeStep + 1) / flow.length) * 100}%` }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                  />
                </div>
                <div className="mt-2.5 flex justify-between font-label text-[10px] uppercase tracking-[0.12em] text-white/50">
                  <span>Product Thinking</span>
                  <span>Engineering Craft</span>
                </div>
              </div>
            </div>
          </div>

          {/* Proof Row */}
          <div className="mt-14 pt-8 border-t border-gray-200/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {content.proof.map(([value, label]) => (
              <div key={value}>
                <p className="font-display text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                  {value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#6B7891]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sections */}
      <div id="page-content">
        {content.sections.map((section, sectionIndex) => (
          <section
            key={section.title}
            className={`py-20 sm:py-28 ${
              sectionIndex % 2 === 0
                ? 'bg-[#F2F5FC]/70 border-y border-gray-200/70'
                : ''
            }`}
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="max-w-3xl space-y-3 mb-12">
                <EyebrowPill>{section.eyebrow}</EyebrowPill>
                <ScrollRevealText
                  text={section.title}
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
                />
                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#4A5670] pt-1">
                  {section.intro}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {section.cards.map((card, index) => (
                  <article
                    key={card.title}
                    className="group rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 p-7 sm:p-8 flex flex-col justify-between hover:border-[#1C2BFF]/50 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)] transition-all duration-300"
                  >
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <span className="font-label text-xs uppercase tracking-[0.14em] text-[#6B7891] tabular-nums">
                          {String(index + 1).padStart(2, '0')} / {String(section.cards.length).padStart(2, '0')}
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF]">
                          {sectionIndex % 2 ? (
                            <ShieldCheck className="w-4 h-4" />
                          ) : (
                            <LockKeyhole className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                      {card.tag && (
                        <p className="mb-2 font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">
                          {card.tag}
                        </p>
                      )}
                      <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#4A5670]">
                        {card.text}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* FAQs */}
      <section className="py-20 sm:py-28 bg-[#F2F5FC]/70 border-y border-gray-200/70">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <EyebrowPill>Good To Know</EyebrowPill>
            <ScrollRevealText
              text="Clear answers. No guesswork."
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#0B0F19]"
            />
            <p className="text-sm sm:text-base text-[#4A5670] leading-relaxed max-w-sm pt-1">
              A few practical things teams ask before getting started.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-3">
            {content.faqs.map(([question, answer], idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={question}
                  className={`rounded-3xl border transition-colors ${
                    isOpen
                      ? 'bg-white/95 backdrop-blur-sm border-[#1C2BFF]/35 shadow-[0_18px_40px_-28px_rgba(28,43,255,0.28)]'
                      : 'bg-white/95 backdrop-blur-sm border-gray-200/80 hover:border-gray-300'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-[#0B0F19]">
                      {question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1C2BFF]' : 'text-[#4A5670]'
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-[#4A5670] leading-relaxed">
                          {answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ScrollPanel
            tone="gradient"
            className="rounded-3xl !px-8 py-8 sm:!px-14 sm:py-14 text-white shadow-[0_32px_90px_-42px_rgba(28,43,255,0.55)]"
          >
            <div className="max-w-3xl space-y-5 pl-4 sm:pl-6">
              <EyebrowPill tone="dark">RhinonLabs · Product Engineering</EyebrowPill>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.035em] leading-[1.06] text-white">
                Let’s make the next move{' '}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-white/95">
                  a smart one.
                </span>
              </h2>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
                {content.closing}
              </p>
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  href="/contact-us"
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-white hover:bg-[#F2F5FC] px-7 py-3.5 text-sm font-semibold text-[#0B0F19] transition-colors"
                >
                  <span>Talk With Our Team</span>
                  <ArrowUpRight className="w-4 h-4 text-[#1C2BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <span className="inline-flex items-center gap-2 text-xs text-white/85">
                  <Check className="w-4 h-4 text-white" />
                  NDA available for confidential discussions
                </span>
              </div>
            </div>
          </ScrollPanel>
        </div>
      </section>
    </div>
  );
}
