'use client';

import { ArrowUpRight, Lock, Scale, Shield } from 'lucide-react';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

const SECTIONS = [
  {
    id: 'privacy-policy',
    eyebrow: 'Part 01 · Privacy',
    title: 'Privacy Policy',
    icon: Shield,
    content: [
      {
        heading: '1. Information We Collect',
        text: 'At Rhinon Labs, we collect information necessary to provide our AI-powered development services. This includes personal data provided during consultation, technical metadata associated with your project requirements, and interaction data within our prototyping platforms. Our collection is strictly limited to what is essential for delivering enterprise-grade intelligence solutions.',
      },
      {
        heading: '2. How We Use Information',
        text: 'Your data is utilized primarily to personalize the development workflow, optimize our AI models for your specific industry context, and facilitate seamless communication. We employ advanced machine learning algorithms to analyze project scopes, which helps us ship your products up to 3x faster while maintaining rigorous quality standards.',
      },
      {
        heading: '3. Data Security & Sovereignty',
        text: 'We implement industry-leading encryption protocols and multi-layered security architectures. Your intellectual property and project data are stored in secure, distributed environments. We respect data sovereignty and ensure that your information is handled in compliance with international privacy standards, including GDPR and CCPA where applicable.',
      },
      {
        heading: '4. AI Ethics & Transparency',
        text: 'Our AI systems are designed with transparency and ethics at their core. We do not use client-specific proprietary data to train generalized models without explicit, written consent. Every automated decision in our development pipeline is subject to human oversight by our expert engineering team.',
      },
      {
        heading: '5. Legal Entity & Privacy Contact',
        text: 'Rhinon Labs is operated by Rhinon Tech Private Limited (CIN: U62090OD2025PTC050800), registered at Plot No. 1696, Hanuman Nagar, 1st Lane, Medical Bank Colony, Near Bhabinipur Road, Brahmapur, Ganjam, Odisha 760004, India. For any privacy, data deletion, or compliance inquiries, contact us at prabhat@rhinontech.com or +91 8249 291 789.',
      },
    ],
  },
  {
    id: 'terms-of-service',
    eyebrow: 'Part 02 · Terms',
    title: 'Terms of Service',
    icon: Scale,
    content: [
      {
        heading: '1. Service Engagement',
        text: 'By engaging Rhinon Labs, you agree to a collaborative development process designed for rapid iteration. We provide design, development, and AI integration services. Each engagement is governed by a specific Statement of Work (SOW) that outlines deliverables, timelines, and technical specifications.',
      },
      {
        heading: '2. Intellectual Property',
        text: 'Unless otherwise specified in your SOW, all custom code, assets, and designs created specifically for your project become your property upon final payment. Rhinon Labs retains rights to its underlying proprietary frameworks, AI models, and pre-existing library components used to accelerate your build.',
      },
      {
        heading: '3. Responsibilities & Liability',
        text: "While we strive for 100% accuracy and speed, software development is inherently iterative. Clients are responsible for providing clear requirements and timely feedback. Rhinon Labs' liability is limited to the fees paid for the specific phase of work under dispute.",
      },
      {
        heading: '4. Governing Law',
        text: 'These terms are governed by the laws of our primary operating jurisdiction. Any disputes arising from our services will be subject to binding arbitration, reflecting our commitment to professional and efficient resolution of enterprise-level agreements.',
      },
    ],
  },
];

export default function PrivacyTermsClient() {
  return (
    <div className="text-[#0B0F19]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-14 sm:pt-20 pb-12 sm:pb-16 border-b border-gray-200/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[380px] w-[480px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.2), transparent 68%)' }}
        />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <EyebrowPill>Privacy &amp; Terms</EyebrowPill>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] text-[#0B0F19]">
              Legal{' '}
              <span className="serif-accent text-[1.08em]">Transparency</span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A5670] max-w-2xl leading-relaxed">
              Detailed protocols governing privacy, security, and service architecture at Rhinon Labs.
              Our commitment to enterprise-grade integrity.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#privacy-policy"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#terms-of-service"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white border border-gray-200/90 text-[#0B0F19] text-sm font-semibold transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Sections */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-20">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-8">
              <div className="space-y-2.5">
                <EyebrowPill>{section.eyebrow}</EyebrowPill>
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ScrollRevealText
                    text={section.title}
                    className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {section.content.map((item) => (
                  <div
                    key={item.heading}
                    className="rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 p-6 sm:p-8 space-y-2.5 hover:border-[#1C2BFF]/35 transition-colors"
                  >
                    <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                      {item.heading}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5670] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {/* Compliance Contact Card (Sleek Dark Block) */}
        <section className="relative overflow-hidden rounded-3xl bg-[#0B0F19] p-8 sm:p-12 text-white border border-white/10 shadow-[0_28px_70px_-38px_rgba(11,15,25,0.6)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[320px] w-[320px] rounded-full opacity-30 blur-3xl"
            style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.7), transparent 70%)' }}
          />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="w-11 h-11 rounded-2xl bg-[#1C2BFF]/20 border border-[#5B7BFF]/30 flex items-center justify-center">
                <Lock className="w-5 h-5 text-[#7C97FF]" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-white">
                Have questions about our protocols?
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Our legal and security teams are available to discuss specific compliance requirements for your enterprise.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="mailto:legal@rhinon.tech"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors"
              >
                <span>Contact Legal Dept</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </section>

        <p className="text-center font-label text-xs uppercase tracking-[0.14em] text-[#6B7891]">
          Last Updated: March 16, 2026 • © Rhinon Technical Group
        </p>
      </div>
    </div>
  );
}
