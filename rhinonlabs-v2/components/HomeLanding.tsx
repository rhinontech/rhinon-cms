'use client';

import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { HeroShowcase } from '@/components/HeroShowcase';
import { BuiltWorkShowcase } from '@/components/BuiltWorkShowcase';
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
import { CaseStudy, TestimonialItem } from '@/data/rhinonData';
import { trackPopupOpen } from '@/lib/analytics-events';

// Lead buttons on this page open the shared lead form or the scheduler themselves (useLeadCapture),
// each with its own context, so only the page's own pop-ups are managed here.
export default function HomeLanding({ heading }: { heading: string }) {
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [selectedTestimonial, setSelectedTestimonial] = useState<TestimonialItem | null>(null);
  const [securityOpen, setSecurityOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <HeroShowcase heading={heading} />

          <ServicesAndSolutions />

          <BuiltWorkShowcase />

          <ProcessAndCases
            onOpenEstimator={() => {
              trackPopupOpen('estimator');
              setEstimatorOpen(true);
            }}
          />

          <LabsAndIndustries
            onSelectCase={(cs) => {
              trackPopupOpen('case_study', cs.name);
              setSelectedCase(cs);
            }}
            onSelectTestimonial={(item) => {
              trackPopupOpen('testimonial');
              setSelectedTestimonial(item);
            }}
          />

          <SecurityAndContact
            onOpenSecurityModal={() => {
              trackPopupOpen('security');
              setSecurityOpen(true);
            }}
          />

        <EstimatorModal
          open={estimatorOpen}
          onClose={() => setEstimatorOpen(false)}
        />

        <CaseStudyModal
          selectedCase={selectedCase}
          showAll={false}
          onClose={() => {
            setSelectedCase(null);
          }}
          onSelectCase={(cs) => setSelectedCase(cs)}
        />

        <TestimonialModal
          testimonial={selectedTestimonial}
          onClose={() => setSelectedTestimonial(null)}
        />

        <SecurityPressModal
          open={securityOpen}
          onClose={() => setSecurityOpen(false)}
        />
    </MotionConfig>
  );
}
