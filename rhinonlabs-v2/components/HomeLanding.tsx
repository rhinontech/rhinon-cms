'use client';

import { MotionConfig } from 'motion/react';
import { useRef, useState } from 'react';
import { HeroShowcase } from '@/components/HeroShowcase';
import { LabsAndIndustries } from '@/components/LabsAndIndustries';
import {
  CaseStudyModal,
  EstimatorModal,
  SecurityPressModal,
  TestimonialModal,
} from '@/components/Modals';
import { ProcessAndCases } from '@/components/ProcessAndCases';
import { SecurityAndContact } from '@/components/SecurityAndContact';
import { ServicesAndSolutions } from '@/components/ServicesAndSolutions';
import SchedulerModal from '@/components/CTA/SchedulerModal';
import { CaseStudy, TestimonialItem } from '@/data/rhinonData';
import type { CaseStudy as ApiCaseStudy } from '@/lib/api';

export default function HomeLanding({ heading, caseStudies = [] }: { heading: string; caseStudies?: ApiCaseStudy[] }) {
  const [presetTopic, setPresetTopic] = useState<string>('New product or MVP');
  const [presetRequest, setPresetRequest] = useState<string>('');
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const [allCasesOpen, setAllCasesOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState<TestimonialItem | null>(null);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [schedulerOpen, setSchedulerOpen] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleNavigateContact = (topic?: string, request?: string) => {
    if (topic) setPresetTopic(topic);
    if (request !== undefined) setPresetRequest(request);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <HeroShowcase
        heading={heading}
        onNavigateContact={handleNavigateContact}
        onOpenScheduler={() => setSchedulerOpen(true)}
      />

          <ServicesAndSolutions
            onNavigateContact={handleNavigateContact}
            onOpenScheduler={() => setSchedulerOpen(true)}
          />

          <ProcessAndCases
            onOpenEstimator={() => setEstimatorOpen(true)}
            onOpenAllCases={() => setAllCasesOpen(true)}
            caseStudies={caseStudies}
            onSelectCase={(cs) => setSelectedCase(cs)}
          />

          <LabsAndIndustries
            onNavigateContact={handleNavigateContact}
            onSelectCase={(cs) => setSelectedCase(cs)}
            onSelectTestimonial={(item) => setSelectedTestimonial(item)}
          />

          <SecurityAndContact
            presetTopic={presetTopic}
            presetRequest={presetRequest}
            onOpenSecurityModal={() => setSecurityOpen(true)}
            onOpenScheduler={() => setSchedulerOpen(true)}
            nameInputRef={nameInputRef}
          />

        <EstimatorModal
          open={estimatorOpen}
          onClose={() => setEstimatorOpen(false)}
          onApplyEstimate={(topic, summary) => handleNavigateContact(topic, summary)}
        />

        <CaseStudyModal
          selectedCase={selectedCase}
          showAll={allCasesOpen}
          onClose={() => {
            setSelectedCase(null);
            setAllCasesOpen(false);
          }}
          onSelectCase={(cs) => setSelectedCase(cs)}
          onNavigateContact={handleNavigateContact}
        />

        <TestimonialModal
          testimonial={selectedTestimonial}
          onClose={() => setSelectedTestimonial(null)}
          onNavigateContact={handleNavigateContact}
          onOpenScheduler={() => setSchedulerOpen(true)}
        />

        <SecurityPressModal
          open={securityOpen}
          onClose={() => setSecurityOpen(false)}
          onNavigateContact={handleNavigateContact}
        />

        <SchedulerModal
          isOpen={schedulerOpen}
          onClose={() => setSchedulerOpen(false)}
        />
    </MotionConfig>
  );
}
