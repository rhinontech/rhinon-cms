'use client';

import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, ChevronDown, Loader2 } from 'lucide-react';
import { useId, useRef, useState, useSyncExternalStore, type FormEvent, type RefObject } from 'react';
import { submitLeadForm } from '@/lib/api';
import { getUtmParams, trackGenerateLead } from '@/lib/analytics-events';
import { useFormTracking } from '@/lib/useFormTracking';
import { journeyDetails } from '@/lib/visitJourney';
import {
  COUNTRY_CODES,
  LEAD_FORMS,
  formatPhone,
  guessCountryCode,
  isValidPhone,
  type LeadContext,
  type LeadField,
  type LeadFormId,
} from '@/lib/leadForms';

/** What the scheduler is pre-filled with after a lead form, so nobody types their details twice. */
export interface SchedulerPrefill {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
}

const WHATSAPP_URL = 'https://wa.me/918249291789';

const INPUT =
  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#0B0F19] transition-all placeholder:text-gray-400 focus:border-[#002C70] focus:outline-none focus:ring-2 focus:ring-[#002C70]/15';
const LABEL = 'text-xs font-semibold text-[#0B0F19]';

interface LeadFormProps {
  form: LeadFormId;
  context: LeadContext;
  /** Path of the page it was opened on. */
  page: string;
  /** Receives the name field, for dialogs that focus it on open. */
  nameRef?: RefObject<HTMLInputElement | null>;
  /** Shown after sending when the form offers a call, with the visitor's details. */
  onPickTime?: (prefill: SchedulerPrefill) => void;
  /** Adds a "Done" button to the sent state (the modal closes on it). */
  onDone?: () => void;
}

type Values = Record<string, string>;

const noSubscribe = () => () => {};
/** The visitor's likely country code, read after hydration so server and client HTML agree. */
const useGuessedCountryCode = () => useSyncExternalStore(noSubscribe, guessCountryCode, () => '+91');

function initialValues(fields: readonly LeadField[], context: LeadContext, messageField?: string): Values {
  const values: Values = { name: '', phone: '', email: '' };
  for (const field of fields) values[field.name] = context.values?.[field.name] ?? '';
  if (messageField && context.message && !values[messageField]) values[messageField] = context.message;
  return values;
}

export function LeadForm({ form, context, page, nameRef, onPickTime, onDone }: LeadFormProps) {
  const config = LEAD_FORMS[form];
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;

  const [values, setValues] = useState<Values>(() => initialValues(config.fields, context, config.messageField));
  const guessedCode = useGuessedCountryCode();
  const [chosenCode, setCountryCode] = useState<string | null>(null);
  const countryCode = chosenCode ?? guessedCode;
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [trap, setTrap] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);

  const track = useFormTracking(form, context.cta);

  const set = (name: string, value: string) => {
    track.use(name);
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!isValidPhone(countryCode, values.phone)) next.phone = 'Please enter a phone number we can reach you on.';
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please check this email address, or leave it blank.';
    }
    for (const field of config.fields) {
      if (field.required && !values[field.name]?.trim()) next[field.name] = `Please fill in ${field.label.toLowerCase()}.`;
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    // Bots fill every field; people never see this one. Pretend it worked and send nothing.
    if (trap) {
      setStatus('sent');
      return;
    }
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      track.invalid(first);
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }

    setStatus('sending');
    setSubmitError(null);
    const details: Record<string, string> = {};
    for (const field of config.fields) {
      if (field.name === 'company' || field.name === config.messageField) continue;
      const value = values[field.name]?.trim();
      if (value) details[field.label] = value;
    }
    if (form === 'callback') {
      try {
        details['Time zone'] = Intl.DateTimeFormat().resolvedOptions().timeZone;
      } catch {
        /* the team can ask */
      }
    }

    Object.assign(details, journeyDetails());

    const utm = getUtmParams();
    try {
      await submitLeadForm({
        name: values.name.trim(),
        phone: formatPhone(countryCode, values.phone),
        email: values.email.trim() || undefined,
        company: values.company?.trim() || undefined,
        message: config.messageField ? values[config.messageField]?.trim() || undefined : undefined,
        source: config.source,
        form,
        cta: context.cta,
        ctaLabel: context.ctaLabel,
        page,
        interest: context.interest,
        details,
        utmSource: utm.utmSource,
        utmMedium: utm.utmMedium,
        utmCampaign: utm.utmCampaign,
        utmTerm: utm.utmTerm,
        utmContent: utm.utmContent,
        referrer: utm.referrer,
      });
      trackGenerateLead({ lead_type: 'lead_form', form, cta: context.cta });
      track.sent();
      setStatus('sent');
      requestAnimationFrame(() => sentRef.current?.focus({ preventScroll: true }));
    } catch (err) {
      track.failed(err);
      setStatus('idle');
      setSubmitError(err instanceof Error ? err.message : "We couldn't send that. Please try again.");
    }
  };

  const firstName = values.name.trim().split(/\s+/)[0] || 'there';
  const phone = formatPhone(countryCode, values.phone);

  if (status === 'sent') {
    const fill = (text: string) => text.replace('{firstName}', firstName).replace('{phone}', phone);
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="flex flex-col items-center py-6 text-center focus:outline-none">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#002C70]/20 bg-[#EEF2FF] text-[#002C70]">
          <CheckCircle2 size={28} aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">{fill(config.success.title)}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#4A5670]">{fill(config.success.body)}</p>
        {(config.offerScheduler && onPickTime) || onDone ? (
          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            {config.offerScheduler && onPickTime && (
              <button
                type="button"
                onClick={() =>
                  onPickTime({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), countryCode })
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#002C70] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#001F52] sm:w-auto cursor-pointer"
              >
                {config.offerScheduler}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {onDone && (
              <button
                type="button"
                onClick={onDone}
                className="inline-flex w-full items-center justify-center rounded-full border border-gray-200 bg-[#F2F5FC] px-6 py-3 text-sm font-semibold text-[#0B0F19] transition-colors hover:bg-gray-200/70 sm:w-auto cursor-pointer"
              >
                Done
              </button>
            )}
          </div>
        ) : null}
      </div>
    );
  }

  const companyField = config.fields.find((f) => f.name === 'company');
  const otherFields = config.fields.filter((f) => f.name !== 'company');
  const describedBy = (name: string, hint?: string) =>
    [errors[name] ? id(`${name}-error`) : null, hint ? id(`${name}-hint`) : null].filter(Boolean).join(' ') || undefined;
  const border = (name: string) => (errors[name] ? 'border-red-400' : 'border-gray-200');

  const renderError = (name: string) =>
    errors[name] ? (
      <p id={id(`${name}-error`)} className="text-xs font-medium text-red-600">
        {errors[name]}
      </p>
    ) : null;

  const renderLabel = (name: string, label: string, required?: boolean, optional?: boolean) => (
    <label htmlFor={id(name)} className={LABEL}>
      {label}
      {required && (
        <span className="text-[#002C70]" aria-hidden="true">
          {' '}
          *
        </span>
      )}
      {optional && <span className="font-normal text-[#6B7891]"> (optional)</span>}
    </label>
  );

  const renderField = (field: LeadField) => {
    if (field.type === 'choice') {
      return (
        <fieldset key={field.name} className="space-y-2" aria-describedby={describedBy(field.name)}>
          <legend className={LABEL}>
            {field.label}
            {field.required && <span className="text-[#002C70]" aria-hidden="true"> *</span>}
          </legend>
          <div className="flex flex-wrap gap-2">
            {field.options.map((option, i) => {
              const checked = values[field.name] === option;
              return (
                <label
                  key={option}
                  className={`cursor-pointer select-none rounded-full border px-3.5 py-2 text-[13px] font-medium transition-colors focus-within:ring-2 focus-within:ring-[#002C70]/30 focus-within:ring-offset-1 ${
                    checked
                      ? 'border-[#002C70] bg-[#002C70] text-white'
                      : 'border-gray-200 bg-white text-[#1F2937] hover:border-[#002C70]/50 hover:text-[#002C70]'
                  }`}
                >
                  <input
                    type="radio"
                    name={id(field.name)}
                    value={option}
                    checked={checked}
                    onChange={() => set(field.name, option)}
                    className="sr-only"
                    data-field={i === 0 ? field.name : undefined}
                  />
                  {option}
                </label>
              );
            })}
          </div>
          {renderError(field.name)}
        </fieldset>
      );
    }
    const common = {
      id: id(field.name),
      name: field.name,
      value: values[field.name] ?? '',
      required: field.required,
      'aria-invalid': errors[field.name] ? true : undefined,
      'aria-describedby': describedBy(field.name, field.hint),
      'data-field': field.name,
    } as const;
    return (
      <div key={field.name} className="space-y-1.5">
        {renderLabel(field.name, field.label, field.required)}
        {field.type === 'textarea' ? (
          <textarea
            {...common}
            rows={field.rows ?? 3}
            placeholder={field.placeholder}
            onChange={(e) => set(field.name, e.target.value)}
            className={`${INPUT} ${border(field.name)} resize-y min-h-[72px]`}
          />
        ) : (
          <input
            {...common}
            type="text"
            autoComplete={field.autoComplete ?? 'off'}
            placeholder={field.placeholder}
            onChange={(e) => set(field.name, e.target.value)}
            className={`${INPUT} ${border(field.name)}`}
          />
        )}
        {field.hint && (
          <p id={id(`${field.name}-hint`)} className="text-xs text-[#6B7891]">
            {field.hint}
          </p>
        )}
        {renderError(field.name)}
      </div>
    );
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative space-y-5">
      {submitError && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
          {submitError}{' '}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
            Or message us on WhatsApp.
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          {renderLabel('name', 'Your name', true)}
          <input
            ref={nameRef}
            id={id('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Full name"
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy('name')}
            data-field="name"
            className={`${INPUT} ${border('name')}`}
          />
          {renderError('name')}
        </div>

        <div className="space-y-1.5">
          {renderLabel('phone', 'Phone or WhatsApp', true)}
          <div
            className={`flex overflow-hidden rounded-xl border bg-white transition-all focus-within:border-[#002C70] focus-within:ring-2 focus-within:ring-[#002C70]/15 ${border('phone')}`}
          >
            <div className="relative flex items-center border-r border-gray-200 bg-[#F2F5FC]">
              <select
                aria-label="Country code"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="cursor-pointer appearance-none bg-transparent py-2.5 pl-3 pr-7 text-xs font-semibold text-[#0B0F19] focus:outline-none"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-[#6B7891]" aria-hidden="true" />
            </div>
            <input
              id={id('phone')}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              placeholder="Phone number"
              value={values.phone}
              onChange={(e) => set('phone', e.target.value)}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={describedBy('phone')}
              data-field="phone"
              className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-base sm:text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none"
            />
          </div>
          {renderError('phone')}
        </div>
      </div>

      {(config.email !== 'hidden' || companyField) && (
        <div className={`grid grid-cols-1 gap-4 ${config.email !== 'hidden' && companyField ? 'sm:grid-cols-2' : ''}`}>
          {config.email !== 'hidden' && (
            <div className="space-y-1.5">
              {renderLabel('email', 'Work email', false, true)}
              <input
                id={id('email')}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={values.email}
                onChange={(e) => set('email', e.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={describedBy('email', config.emailHint)}
                data-field="email"
                className={`${INPUT} ${border('email')}`}
              />
              {config.emailHint && (
                <p id={id('email-hint')} className="text-xs text-[#6B7891]">
                  {config.emailHint}
                </p>
              )}
              {renderError('email')}
            </div>
          )}
          {companyField && renderField(companyField)}
        </div>
      )}

      {otherFields.map(renderField)}

      {/* Honeypot: hidden from people and screen readers; bots that fill it are dropped. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-px w-px overflow-hidden opacity-0">
        <label htmlFor={id('website-url')}>Leave this empty</label>
        <input id={id('website-url')} type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
      </div>

      <div className="flex flex-col-reverse gap-4 border-t border-gray-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[#6B7891]">
          By sending this, you agree to our{' '}
          <Link href="/privacy-terms" className="font-semibold text-[#002C70] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#002C70] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#001F52] disabled:opacity-60 cursor-pointer"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              {config.submitLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
