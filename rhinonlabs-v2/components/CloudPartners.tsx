'use client';

import { motion } from 'motion/react';

const PARTNERS = [
  {
    name: 'Microsoft Azure',
    src: '/images/photos/ms.svg',
    alt: 'Microsoft Azure Partner',
  },
  {
    name: 'AWS Partner Network',
    src: '/images/photos/aws.svg',
    alt: 'AWS Partner Network',
  },
  {
    name: 'Google Cloud',
    src: '/images/photos/googlecloud.svg',
    alt: 'Google Cloud Partner',
  },
];

export function CloudPartners() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5 }}
      className="w-full pt-4 flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16"
    >
      {PARTNERS.map((partner) => (
        <div
          key={partner.name}
          className="flex items-center justify-center opacity-90 hover:opacity-100 transition-opacity"
        >
          <img
            src={partner.src}
            alt={partner.alt}
            className="h-8 sm:h-10 w-auto object-contain"
          />
        </div>
      ))}
    </motion.div>
  );
}
