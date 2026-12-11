'use client';

import Link from 'next/link';

import { MessageSquare } from 'lucide-react';
import { STITCH_IMAGES } from '../data/rhinonData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigateContact?: (presetTopic?: string) => void;
  onOpenSecurityModal?: () => void;
}

export function Footer({ onNavigateContact, onOpenSecurityModal }: FooterProps) {
  return (
    <>
      <footer data-nav-theme="dark" className="relative z-10 bg-[#0B0F19] text-white pt-14 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-4 flex flex-col gap-3">
              <ResilientImage
                src={STITCH_IMAGES.logoLight}
                alt="RhinonLabs Logo"
                className="h-8 sm:h-9 w-auto object-contain self-start"
                fallbackTitle="RhinonLabs"
                fallbackSubtitle=""
                darkFallback
              />
              <h3 className="font-display text-2xl font-bold text-white">Let&apos;s Connect!</h3>
              <div className="flex flex-col gap-1.5 text-sm text-[#A3B8CC]">
                <a href="#contact" className="hover:text-white transition-colors">
                  Have an idea? Let&apos;s talk
                </a>
                <a href="#contact" className="hover:text-white transition-colors">
                  Validate your roadmap in a Discovery Workshop
                </a>
                <a
                  href="mailto:hello@rhinonlabs.com"
                  className="text-[#5B7BFF] hover:underline font-medium"
                >
                  hello@rhinonlabs.com
                </a>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-1.5">
              <span className="font-label text-xs uppercase tracking-wider text-[#7D8DA8]">
                North America &amp; Europe
              </span>
              <p className="text-sm text-[#A3B8CC]">
                Dedicated Staff-Level Engineering Pods operating across US &amp; UK timezones
              </p>
              <p className="text-sm font-medium text-white">San Francisco · New York · London</p>
            </div>

            <div className="md:col-span-4 flex flex-col gap-1.5">
              <span className="font-label text-xs uppercase tracking-wider text-[#7D8DA8]">
                Middle East &amp; APAC
              </span>
              <p className="text-sm text-[#A3B8CC]">
                AI Architecture &amp; Delivery Centers serving Enterprise Clients in 22+ Countries
              </p>
              <p className="text-sm font-medium text-white">Dubai · Bengaluru · Singapore</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-sm text-[#A3B8CC]">
            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">AI Services</span>
              <Link href="/ai-integration" className="hover:text-white">
                AI Integration Services
              </Link>
              <Link href="/ai-agents" className="hover:text-white">
                AI Agents
              </Link>
              <Link href="/generative-ai-development" className="hover:text-white">
                Generative AI
              </Link>
              <Link href="/llm-development-company" className="hover:text-white">
                LLM &amp; RAG Systems
              </Link>
              <Link href="/private-ai-deployment" className="hover:text-white">
                Private AI Deployment
              </Link>
              <Link href="/computer-vision-software-development" className="hover:text-white">
                Computer Vision
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">Engineering</span>
              <Link href="/mobile-app-development" className="hover:text-white">
                Mobile App Development
              </Link>
              <Link href="/android-application-development" className="hover:text-white">
                Android App Development
              </Link>
              <Link href="/flutter-application-development" className="hover:text-white">
                Flutter App Development
              </Link>
              <Link href="/web-application-development" className="hover:text-white">
                Web Applications
              </Link>
              <Link href="/mvp-development" className="hover:text-white">
                MVP Development
              </Link>
              <Link href="/devops-consulting-services" className="hover:text-white">
                Cloud and DevOps
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">AI Solutions</span>
              <Link href="/business-process-automation" className="hover:text-white">Process Automation</Link>
              <Link href="/workflow-automation" className="hover:text-white">Workflow Automation</Link>
              <Link href="/intelligent-document-processing" className="hover:text-white">Document Processing</Link>
              <Link href="/ai-voice-agent" className="hover:text-white">AI Voice Agent</Link>
              <Link href="/ai-scribe-clinical-documentation" className="hover:text-white">AI Clinical Scribe</Link>
              <Link href="/ai-platforms" className="hover:text-white">AI Platforms</Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">Industries</span>
              <Link href="/healthcare-software-development" className="hover:text-white">Healthcare Software</Link>
              <Link href="/fintech-software-development" className="hover:text-white">Fintech &amp; Banking</Link>
              <Link href="/retail-ecommerce-app-development" className="hover:text-white">Retail and Ecommerce</Link>
              <Link href="/logistics-software-development" className="hover:text-white">Logistics</Link>
              <Link href="/real-estate-app-development" className="hover:text-white">Real Estate</Link>
              <Link href="/elearning-app-development" className="hover:text-white">eLearning</Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">Company</span>
              <Link href="/about" className="hover:text-white">
                About RhinonLabs
              </Link>
              <Link href="/company/careers" className="hover:text-white">
                Careers
              </Link>
              <Link href="/how-we-work" className="hover:text-white">
                How We Work
              </Link>
              <Link href="/how-we-work/fixed-scope-development" className="hover:text-white">
                Fixed-Scope Development
              </Link>
              <Link href="/case-studies" className="hover:text-white">
                Case Studies
              </Link>
              <Link href="/blogs" className="hover:text-white">
                Blogs &amp; Insights
              </Link>
              <Link href="/build" className="hover:text-white">
                Build Your MVP
              </Link>
              <Link href="/tools" className="hover:text-white">
                Tools &amp; Calculators
              </Link>
              <Link href="/contact-us" className="hover:text-white">
                Contact Us
              </Link>
              <Link href="/schedule-call" className="hover:text-white">
                Schedule a Call
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-sm font-bold text-white mb-1">Trust &amp; Compliance</span>
              <Link href="/security-and-compliance" className="hover:text-white">
                Security and Compliance
              </Link>
              <Link href="/hipaa-compliance" className="hover:text-white">
                HIPAA Engineering
              </Link>
              <Link href="/gdpr-compliance" className="hover:text-white">
                GDPR Engineering
              </Link>
              <Link href="/ip-protection" className="hover:text-white">
                IP Protection
              </Link>
              <Link href="/privacy-terms" className="hover:text-white">
                Privacy and Terms
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#7D8DA8]">
            <span>© 2026 RhinonLabs. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/services" className="hover:text-white">
                All Services
              </Link>
              <Link href="/#faqs" className="hover:text-white">
                FAQs
              </Link>
              <Link href="/privacy-terms" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/privacy-terms" className="hover:text-white">
                Terms and Conditions
              </Link>
              <span>USA · UK · UAE · India</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
