/**
 * The site's lead forms. Every "talk to us" button opens one of these in the shared lead modal,
 * passing a LeadContext that says which button it was and what the visitor was looking at, so
 * each enquiry reaches the CRM already tagged with where it came from.
 *
 * Name and phone are always required and email is optional (the callback form leaves it out).
 * Buttons that literally book a call open the scheduler instead; see LeadCaptureProvider.
 */

export type LeadFormId =
  | 'project'
  | 'demo'
  | 'early-access'
  | 'callback'
  | 'nda'
  | 'estimate'
  | 'hire'
  | 'automation'
  | 'compliance'
  | 'question';

/** What the button that opened a form knows. */
export interface LeadContext {
  /** Stable id of the button, e.g. "home.products.demo": what analytics and the CRM group by. */
  cta: string;
  /** The button's visible label. Read from the button when not given. */
  ctaLabel?: string;
  /** The product, service, solution or page topic the visitor was looking at. */
  interest?: string;
  /** Replaces the form's title, for buttons with a promise of their own. */
  title?: string;
  /** Starting text for the form's message box. */
  message?: string;
  /** Starting values for the form's own fields, by field name. */
  values?: Record<string, string>;
}

interface FieldBase {
  /** Key in the form state; also the default `details` label when `label` is long. */
  name: string;
  label: string;
  required?: boolean;
  hint?: string;
}

export type LeadField =
  | (FieldBase & { type: 'text'; placeholder?: string; autoComplete?: string })
  | (FieldBase & { type: 'textarea'; placeholder?: string; rows?: number })
  | (FieldBase & { type: 'choice'; options: readonly string[] });

export interface LeadFormConfig {
  id: LeadFormId;
  eyebrow: string;
  title: string;
  /** Used instead of `title` when the button passed an interest; "{interest}" is replaced. */
  titleWithInterest?: string;
  intro: string;
  /** Stored as the lead's source in the CRM. */
  source: string;
  email: 'optional' | 'hidden';
  /** Shown under the email field. */
  emailHint?: string;
  fields: readonly LeadField[];
  /** The field sent as the enquiry's `message`. The others go in `details`. */
  messageField?: string;
  submitLabel: string;
  success: { title: string; body: string };
  /** Label of the "pick a time" button shown after sending; false for no call offer. */
  offerScheduler: string | false;
}

const BUDGETS = ['Under $10k', '$10k–$50k', '$50k–$100k', '$100k+', 'Not sure yet'] as const;
const TEAM_SIZES = ['1–10', '11–50', '51–200', '200+'] as const;

const company = (label = 'Company or website', required = false): LeadField => ({
  type: 'text',
  name: 'company',
  label,
  required,
  autoComplete: 'organization',
  placeholder: required ? 'Registered company name' : 'Acme Health or acme.com',
});

export const LEAD_FORMS: Record<LeadFormId, LeadFormConfig> = {
  project: {
    id: 'project',
    eyebrow: 'Project enquiry',
    title: 'Tell us what you are building',
    intro: 'An engineer replies within one working day.',
    source: 'Website · Project enquiry',
    email: 'optional',
    fields: [
      company(),
      { type: 'choice', name: 'stage', label: 'Where are you today?', options: ['Just an idea', 'Prototype or MVP', 'Live product', 'Replacing a system'] },
      { type: 'choice', name: 'budget', label: 'Budget', options: BUDGETS },
      { type: 'textarea', name: 'message', label: 'What are you building?', placeholder: 'A few lines is plenty: the problem, who it is for, and any deadline.', rows: 4 },
    ],
    messageField: 'message',
    submitLabel: 'Send my project details',
    success: { title: 'Thanks, {firstName}. We have your project.', body: 'We will reach out on {phone} within one working day.' },
    offerScheduler: 'Pick a time for a 30-minute call',
  },
  demo: {
    id: 'demo',
    eyebrow: 'Demo request',
    title: 'Book a product demo',
    titleWithInterest: 'Book a demo of {interest}',
    intro: 'A short, live walkthrough shaped around how your team works.',
    source: 'Website · Demo request',
    email: 'optional',
    fields: [
      company('Company'),
      { type: 'text', name: 'role', label: 'Your role', autoComplete: 'organization-title', placeholder: 'e.g. Head of Operations' },
      { type: 'choice', name: 'teamSize', label: 'Team size', options: TEAM_SIZES },
      { type: 'textarea', name: 'message', label: 'Anything you want us to cover?', placeholder: 'The workflow you would use it for, or questions to answer in the demo.', rows: 3 },
    ],
    messageField: 'message',
    submitLabel: 'Request my demo',
    success: { title: 'Thanks, {firstName}. Your demo request is in.', body: 'We will reach out on {phone} within one working day to set it up.' },
    offerScheduler: 'Pick a demo time now',
  },
  'early-access': {
    id: 'early-access',
    eyebrow: 'Early access',
    title: 'Get early access',
    titleWithInterest: 'Get early access to {interest}',
    intro: 'This product is still a concept. Tell us how you would use it.',
    source: 'Website · Early access',
    email: 'optional',
    fields: [
      company('Company'),
      { type: 'choice', name: 'when', label: 'When would you want it?', options: ['Right away', 'This quarter', 'Later this year', 'Just curious'] },
      { type: 'textarea', name: 'message', label: 'How would your team use it?', rows: 3 },
    ],
    messageField: 'message',
    submitLabel: 'Join the early-access list',
    success: { title: 'You are on the list, {firstName}.', body: 'We will keep you posted on {phone} as it takes shape.' },
    offerScheduler: false,
  },
  callback: {
    id: 'callback',
    eyebrow: 'Callback',
    title: 'Get a callback',
    intro: 'Leave your number and an engineer will call you. No calendar to fill in.',
    source: 'Website · Callback',
    email: 'hidden',
    fields: [
      { type: 'choice', name: 'bestTime', label: 'Best time to call', options: ['Morning', 'Afternoon', 'Evening', 'Any time'] },
      { type: 'textarea', name: 'message', label: 'What should we call about?', placeholder: 'Optional', rows: 2 },
    ],
    messageField: 'message',
    submitLabel: 'Request a callback',
    success: { title: 'Thanks, {firstName}. We will call you.', body: 'Expect a call on {phone} within one working day, at the time you picked where we can.' },
    offerScheduler: false,
  },
  nda: {
    id: 'nda',
    eyebrow: 'NDA request',
    title: 'Request an NDA',
    intro: 'We sign a mutual NDA before you share anything about your product.',
    source: 'Website · NDA request',
    email: 'optional',
    emailHint: 'We will send the NDA here. Leave it blank and we will ask on the phone.',
    fields: [
      company('Company (legal name)', true),
      { type: 'text', name: 'country', label: 'Country of incorporation', autoComplete: 'country-name', placeholder: 'e.g. United States' },
      { type: 'textarea', name: 'message', label: 'What will you share with us?', placeholder: 'Optional: product details, data, code access…', rows: 3 },
    ],
    messageField: 'message',
    submitLabel: 'Request the NDA',
    success: { title: 'Thanks, {firstName}. We will send the NDA.', body: 'Expect it within one working day. We will reach out on {phone} if anything is unclear.' },
    offerScheduler: 'Pick a time to talk',
  },
  estimate: {
    id: 'estimate',
    eyebrow: 'Fixed-price estimate',
    title: 'Get a fixed-price estimate',
    intro: 'Tell us the scope. An engineer turns it into a fixed price and a timeline.',
    source: 'Website · Estimate',
    email: 'optional',
    fields: [
      company(),
      { type: 'choice', name: 'budget', label: 'Budget', options: BUDGETS },
      { type: 'choice', name: 'timeline', label: 'When do you want to start?', options: ['As soon as possible', '1–3 months', '3–6 months', 'Just exploring'] },
      { type: 'textarea', name: 'message', label: 'Scope', placeholder: 'What should it do, and for whom?', rows: 4 },
    ],
    messageField: 'message',
    submitLabel: 'Get my estimate',
    success: { title: 'Thanks, {firstName}. We have your scope.', body: 'We will reach out on {phone} within one working day.' },
    offerScheduler: 'Lock the scope on a 30-minute call',
  },
  hire: {
    id: 'hire',
    eyebrow: 'Hire developers',
    title: 'Hire senior developers',
    intro: 'Tell us the role and we will come back with a shortlist.',
    source: 'Website · Hiring',
    email: 'optional',
    fields: [
      company('Company'),
      { type: 'text', name: 'role', label: 'Role or stack', placeholder: 'e.g. React Native developer' },
      { type: 'choice', name: 'headcount', label: 'How many developers?', options: ['1', '2–3', '4–6', '7+'] },
      { type: 'choice', name: 'start', label: 'When do you need them?', options: ['This week', 'In 2–4 weeks', 'In 1–3 months'] },
      { type: 'textarea', name: 'message', label: 'Anything else?', placeholder: 'Optional', rows: 2 },
    ],
    messageField: 'message',
    submitLabel: 'Request developers',
    success: { title: 'Thanks, {firstName}. We are on it.', body: 'We will reach out on {phone} within one working day.' },
    offerScheduler: 'Pick a time to discuss the role',
  },
  automation: {
    id: 'automation',
    eyebrow: 'AI automation',
    title: 'Plan an AI automation',
    titleWithInterest: 'Deploy {interest}',
    intro: 'Tell us the work it should take over. We map it, then build it with a person approving each step.',
    source: 'Website · Automation',
    email: 'optional',
    fields: [
      company('Company'),
      { type: 'text', name: 'tools', label: 'Tools it should work with', placeholder: 'e.g. HubSpot, Gmail, SAP' },
      { type: 'choice', name: 'volume', label: 'Roughly how many a month?', options: ['Under 100', '100–1,000', '1,000–10,000', '10,000+'] },
      { type: 'textarea', name: 'message', label: 'Which work should it take over?', rows: 3 },
    ],
    messageField: 'message',
    submitLabel: 'Plan my automation',
    success: { title: 'Thanks, {firstName}. We have the workflow.', body: 'We will reach out on {phone} within one working day.' },
    offerScheduler: 'Pick a time to map the workflow',
  },
  compliance: {
    id: 'compliance',
    eyebrow: 'Security and compliance',
    title: 'Discuss your requirements',
    intro: 'Tell us what your product has to meet. We plan the engineering work with your compliance owners.',
    source: 'Website · Compliance',
    email: 'optional',
    fields: [
      company('Company'),
      { type: 'choice', name: 'requirement', label: 'What do you need to meet?', options: ['HIPAA', 'GDPR', 'SOC 2', 'ISO 27001', 'Not sure yet'] },
      { type: 'textarea', name: 'message', label: 'Tell us about the product', rows: 3 },
    ],
    messageField: 'message',
    submitLabel: 'Send my requirements',
    success: { title: 'Thanks, {firstName}. We have your requirements.', body: 'We will reach out on {phone} within one working day.' },
    offerScheduler: 'Pick a time to talk',
  },
  question: {
    id: 'question',
    eyebrow: 'Your question',
    title: 'Ask us anything',
    titleWithInterest: 'Ask us about {interest}',
    intro: 'An engineer replies within one working day with a straight answer.',
    source: 'Website · Question',
    email: 'optional',
    fields: [
      { type: 'textarea', name: 'message', label: 'Your question', required: true, placeholder: 'Cost, timelines, how we would build it: ask it the way you would on a call.', rows: 4 },
    ],
    messageField: 'message',
    submitLabel: 'Send my question',
    success: { title: 'Thanks, {firstName}. We have your question.', body: 'An engineer will reply on {phone} within one working day.' },
    offerScheduler: 'Talk it through on a 30-minute call',
  },
};

export function leadFormTitle(config: LeadFormConfig, ctx: LeadContext): string {
  if (ctx.title) return ctx.title;
  if (ctx.interest && config.titleWithInterest) return config.titleWithInterest.replace('{interest}', ctx.interest);
  return config.title;
}

/** Country codes for the phone field, most likely first. */
export const COUNTRY_CODES = [
  { code: '+1', label: 'US/CA (+1)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+971', label: 'AE (+971)' },
  { code: '+65', label: 'SG (+65)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+49', label: 'DE (+49)' },
] as const;

/** A sensible default from the visitor's time zone; the field stays editable. */
export function guessCountryCode(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return '+91';
    if (tz.startsWith('America/')) return '+1';
    if (tz === 'Europe/London') return '+44';
    if (tz === 'Asia/Dubai') return '+971';
    if (tz === 'Asia/Singapore') return '+65';
    if (tz.startsWith('Australia/')) return '+61';
    if (tz === 'Europe/Berlin') return '+49';
  } catch {
    /* fall through */
  }
  return '+91';
}

/** "+91 98765 43210", or the number as typed when it already starts with "+". */
export function formatPhone(countryCode: string, local: string): string {
  const typed = local.trim();
  if (typed.startsWith('+')) return typed;
  return `${countryCode} ${typed}`.trim();
}

/** Digits a phone number needs, counting the country code: the E.164 range. */
export function isValidPhone(countryCode: string, local: string): boolean {
  const digits = formatPhone(countryCode, local).replace(/\D/g, '');
  const localDigits = local.replace(/\D/g, '');
  return localDigits.length >= 6 && digits.length >= 7 && digits.length <= 15;
}
