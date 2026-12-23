/**
 * Art direction for the Services, Solutions and Industries hubs: the hero illustration,
 * one illustration and blurb per menu group, and each hub's accent colours.
 * Illustrations live in public/images/hubs (gpt-image-2, ink-and-pastel style to match
 * TemplateDoodles). Groups come from the CMS menu groups in navData; a group without an
 * entry here still renders, just without an illustration.
 */

export type HubId = 'services' | 'solutions' | 'industries';

export interface HubImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface CategoryVisual {
  title: string;
  description: string;
  image: HubImage;
}

const img = (name: string, alt: string, width = 1080, height = 720): HubImage => ({
  src: `/images/hubs/${name}.webp`,
  alt,
  width,
  height,
});

/** Hub colours, picked from the TemplateDoodles palette so hubs and their pages match. */
export const HUB_ACCENT: Record<HubId, { underline: string; tint: string; stroke: string }> = {
  services: { underline: '#F5B700', tint: '#DDE4FF', stroke: '#002C70' },
  solutions: { underline: '#FF7A66', tint: '#FFE0DA', stroke: '#FF7A66' },
  industries: { underline: '#14B8A6', tint: '#CCF5EE', stroke: '#14B8A6' },
};

export const HUB_HERO_IMAGE: Record<HubId, HubImage> = {
  services: img('services-hero', 'Sketch of an app wireframe turning into a working web app and mobile app', 1280, 853),
  solutions: img('solutions-hero', 'Messy paperwork going through an automation and coming out as tidy, checked work', 1280, 853),
  industries: img('industries-hero', 'A small town of industries, from construction to healthcare, linked to one app', 1280, 853),
};

/** Keyed by the menu group title, upper-cased (as getHubDirectory returns it). */
export const CATEGORY_VISUALS: Record<HubId, Record<string, CategoryVisual>> = {
  services: {
    'AI DEVELOPMENT': {
      title: 'AI development',
      description: 'Production AI apps, agents and copilots, built on the models and cloud that fit your data.',
      image: img('svc-ai', 'A chat window linked to documents, a microphone and a robotic hand holding a checked card'),
    },
    'PRODUCT ENGINEERING': {
      title: 'Product engineering',
      description: 'Web and mobile products designed around your users, shipped as a first version you can test, then grown.',
      image: img('svc-product', 'A phone and a browser window next to a wireframe sketch, colour swatches and gears'),
    },
    'AI, INTERNAL SYSTEMS & SUPPORT': {
      title: 'Internal systems and support',
      description: 'Dashboards, portals, integrations and automation for how your team works, plus the cloud, testing and upkeep that keep them running.',
      image: img('svc-systems', 'An admin dashboard beside connected apps, a cloud, tools and a checklist'),
    },
  },
  solutions: {
    'BUSINESS AUTOMATION': {
      title: 'Business automation',
      description: 'Agents and workflows that take repetitive work off your team, connected to the tools you already use.',
      image: img('sol-automation', 'Envelopes and forms on a conveyor belt passing a gear and landing in a checked folder'),
    },
    'PRODUCT TYPES': {
      title: 'Products you can launch',
      description: 'Foundations for SaaS, marketplaces, on-demand apps and enterprise software, with the core workflows in place.',
      image: img('sol-products', 'Building blocks stacked into a tower, each showing a small app screen'),
    },
    'HEALTHCARE & REGULATED': {
      title: 'Healthcare and regulated work',
      description: 'AI that drafts and checks, with people reviewing outputs and an audit trail behind the work.',
      image: img('sol-healthcare', 'A clipboard with a medical cross, a stethoscope, a shield and a signed document'),
    },
    'HR & OPERATIONS': {
      title: 'HR, sales and operations',
      description: 'Screening, onboarding, invoices, support and lead qualification, with people deciding what matters.',
      image: img('sol-hr-ops', 'Candidate cards, an invoice with coins, a support headset and a lead funnel'),
    },
  },
  industries: {
    HEALTHCARE: {
      title: 'Healthcare',
      description: 'Patient apps, clinical systems and integrations, planned around sensitive data and the way clinicians work.',
      image: img('ind-healthcare', 'A phone video call with a doctor, a clinic, medicine and a smartwatch'),
    },
    'COMMERCE & OPERATIONS': {
      title: 'Commerce and operations',
      description: 'Software for construction, logistics, retail, food and field teams, where the work happens away from a desk.',
      image: img('ind-commerce-ops', 'A route map on a tablet surrounded by a delivery van, a crane, boxes, a shopping bag and a tractor'),
    },
    'FINANCE & CONSUMER': {
      title: 'Finance and consumer',
      description: 'Fintech, insurance, learning, fitness and entertainment apps that people open every day.',
      image: img('ind-finance-consumer', 'A phone surrounded by a bank card, coins, a game controller, a dumbbell and a graduation cap'),
    },
  },
};

/** Singular and plural for the "14 services" counters. */
export const HUB_NOUN: Record<HubId, [string, string]> = {
  services: ['service', 'services'],
  solutions: ['solution', 'solutions'],
  industries: ['focus area', 'focus areas'],
};

/** The same four facts every hub hero shows (unchanged from the previous hubs). */
export const HUB_FACTS: [string, string][] = [
  ['4 to 10 wks', 'typical MVP build'],
  ['$23/hr', 'dedicated developers from'],
  ['100%', 'code and IP you own'],
  ['Weekly', 'demos on staging'],
];
