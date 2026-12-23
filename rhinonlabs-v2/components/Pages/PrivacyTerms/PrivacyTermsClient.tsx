"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Scale } from 'lucide-react';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { PANEL_CONTAINER, ScrollPanel } from '@/components/motion/ScrollPanel';

export default function PrivacyTermsClient() {
  const sections = [
    {
      title: "Privacy Policy",
      icon: <Shield className="w-6 h-6 text-cyan-500" />,
      content: [
        {
          heading: "1. Information We Collect",
          text: "At Rhinon Labs, we collect information necessary to provide our AI-powered development services. This includes personal data provided during consultation, technical metadata associated with your project requirements, and interaction data within our prototyping platforms. Our collection is strictly limited to what is essential for delivering enterprise-grade intelligence solutions."
        },
        {
          heading: "2. How We Use Information",
          text: "Your data is utilized primarily to personalize the development workflow, optimize our AI models for your specific industry context, and facilitate seamless communication. We employ advanced machine learning algorithms to analyze project scopes, which helps us ship your products up to 3x faster while maintaining rigorous quality standards."
        },
        {
          heading: "3. Data Security & Sovereignty",
          text: "We implement industry-leading encryption protocols and multi-layered security architectures. Your intellectual property and project data are stored in secure, distributed environments. We respect data sovereignty and ensure that your information is handled in compliance with international privacy standards, including GDPR and CCPA where applicable."
        },
        {
          heading: "4. AI Ethics & Transparency",
          text: "Our AI systems are designed with transparency and ethics at their core. We do not use client-specific proprietary data to train generalized models without explicit, written consent. Every automated decision in our development pipeline is subject to human oversight by our expert engineering team."
        },
        {
          heading: "5. Legal Entity & Privacy Contact",
          text: "Rhinon Labs is operated by Rhinon Tech Private Limited (CIN: U62090OD2025PTC050800), registered at Plot No. 1696, Hanuman Nagar, 1st Lane, Medical Bank Colony, Near Bhabinipur Road, Brahmapur, Ganjam, Odisha 760004, India. For any privacy, data deletion, or compliance inquiries, contact us at prabhat@rhinontech.com or +91 8249 291 789."
        }
      ]
    },
    {
      title: "Terms of Service",
      icon: <Scale className="w-6 h-6 text-violet-500" />,
      content: [
        {
          heading: "1. Service Engagement",
          text: "By engaging Rhinon Labs, you agree to a collaborative development process designed for rapid iteration. We provide design, development, and AI integration services. Each engagement is governed by a specific Statement of Work (SOW) that outlines deliverables, timelines, and technical specifications."
        },
        {
          heading: "2. Intellectual Property",
          text: "Unless otherwise specified in your SOW, all custom code, assets, and designs created specifically for your project become your property upon final payment. Rhinon Labs retains rights to its underlying proprietary frameworks, AI models, and pre-existing library components used to accelerate your build."
        },
        {
          heading: "3. Responsibilities & Liability",
          text: "While we strive for 100% accuracy and speed, software development is inherently iterative. Clients are responsible for providing clear requirements and timely feedback. Rhinon Labs' liability is limited to the fees paid for the specific phase of work under dispute."
        },
        {
          heading: "4. Governing Law",
          text: "These terms are governed by the laws of our primary operating jurisdiction. Any disputes arising from our services will be subject to binding arbitration, reflecting our commitment to professional and efficient resolution of enterprise-level agreements."
        }
      ]
    }
  ];

  return (
    <div className="landing-polish min-h-screen bg-white pt-32 pb-24 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <ScrollRevealText
            as="h1"
            text="Legal Transparency"
            className="text-5xl md:text-6xl font-display font-extrabold tracking-[-0.03em] mb-6 text-[#0B0F19]"
          />
          <p className="text-lg text-[#1F2937] max-w-2xl mx-auto leading-relaxed">
            Detailed protocols governing privacy, security, and service architecture at Rhinon Labs.
            Our commitment to enterprise-grade integrity.
          </p>
        </motion.div>

        <div className="space-y-24">
          {sections.map((section, sIdx) => (
            <motion.section 
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: sIdx * 0.2 }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-12">
                <div className="p-3 rounded-2xl bg-[#F2F5FC] border border-gray-200 backdrop-blur-sm">
                  {section.icon}
                </div>
                <ScrollRevealText as="h2" text={section.title} className="text-3xl font-semibold tracking-tight" />
              </div>

              <div className="grid gap-12 border-l border-gray-200 pl-8 ml-6">
                {section.content.map((item) => (
                  <div key={item.heading} className="relative group">
                    <div className="absolute -left-[37px] top-1 w-2.5 h-2.5 rounded-full bg-white/20 group-hover:bg-cyan-500/50 transition-colors border border-background" />
                    <h3 className="text-xl font-medium mb-4 text-[#0B0F19]/90">{item.heading}</h3>
                    <p className="text-[#1F2937] leading-relaxed font-light">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

      <div className="mt-16 sm:mt-20 w-screen relative left-1/2 -translate-x-1/2">
        <ScrollPanel tone="gradient" className="py-8 sm:py-10">
          <div className={`${PANEL_CONTAINER} text-center text-white`}>
            <Lock className="w-8 h-8 text-white mx-auto mb-4" />
            <ScrollRevealText as="h3" text="Have questions about our protocols?" className="font-display text-2xl font-bold mb-3 text-white" />
            <p className="text-white/90 mb-6 max-w-md mx-auto text-sm sm:text-base">
              Our legal and security teams are available to discuss specific compliance requirements for your enterprise.
            </p>
            <a 
              href="mailto:info@rhinonlabs.com"
              className="inline-flex sm:hidden items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#002C70] text-sm font-semibold hover:bg-[#EEF1FF] transition-all active:scale-95"
            >
              Contact Legal Dept
            </a>
            <a 
              href="https://mail.google.com/mail/?view=cm&fs=1&to=info@rhinonlabs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#002C70] text-sm font-semibold hover:bg-[#EEF1FF] transition-all active:scale-95"
            >
              Contact Legal Dept
            </a>
          </div>
        </ScrollPanel>
      </div>
        
        <div className="mt-20 text-center text-sm text-[#1F2937] uppercase tracking-[0.3em] font-medium">
          Last Updated: March 16, 2026 • © Rhinon Technical Group
        </div>
      </div>
    </div>
  );
}
