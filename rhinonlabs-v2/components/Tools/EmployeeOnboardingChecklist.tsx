'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Check, CheckCircle2, Download, Loader2, Mail, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { createPlatformLead } from '@/lib/api';
import { getUtmParams, trackGenerateLead, trackToolComplete } from '@/lib/analytics-events';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

const CHECKLIST_ITEMS = [
  {
    phase: 'Before Day 1',
    items: [
      'Send offer letter and get it signed',
      'Set up email and system accounts',
      'Order equipment and access cards',
      'Assign an onboarding buddy',
      'Send welcome package with company handbook',
    ],
  },
  {
    phase: 'Day 1',
    items: [
      'Greet the new hire and give office/remote tour',
      'Set up workstation and test all logins',
      'Introduce to the team (all-hands or Slack announcement)',
      'Walk through the org chart and reporting structure',
      'Review first-week schedule',
    ],
  },
  {
    phase: 'Week 1',
    items: [
      'Schedule 1:1s with key teammates',
      'Complete compliance and policy training',
      'Review role expectations and 90-day goals',
      'Walk through key tools and workflows',
      'Answer any open questions in a daily check-in',
    ],
  },
  {
    phase: 'Month 1',
    items: [
      'First performance feedback session',
      'Review progress on 30-day goals',
      'Confirm access to all needed tools and data',
      'Gather feedback on onboarding experience',
      'Assign first independent project or task',
    ],
  },
  {
    phase: 'Month 3',
    items: [
      '90-day review meeting',
      'Confirm role clarity and team fit',
      'Identify any skill gaps or training needs',
      'Set goals for next quarter',
      'Celebrate early wins',
    ],
  },
];

const TOTAL_TASKS = CHECKLIST_ITEMS.reduce((acc, s) => acc + s.items.length, 0);

const inputClass =
  'w-full mt-2 rounded-2xl border border-gray-200 bg-[#F8FAFF] px-4 py-3.5 text-sm font-medium text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#1C2BFF] focus:bg-white focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all';
const labelClass = 'block text-xs font-label uppercase tracking-[0.12em] text-[#4A5670]';

export default function EmployeeOnboardingChecklist() {
  const [companyName, setCompanyName] = useState('');
  const [hires, setHires] = useState('');
  const [generated, setGenerated] = useState(false);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const completedCount = Object.values(checked).filter(Boolean).length;

  function toggleTask(key: string) {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!companyName.trim()) return;
    setGenerated(true);
    trackToolComplete('employee_onboarding_checklist', {
      company: companyName,
      hires: hires || '1-5',
    });
  }

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSending(true);
    setError('');
    try {
      const utms = getUtmParams();
      await createPlatformLead({
        name: companyName,
        email: email.trim(),
        phone: '',
        website: '',
        institutionType: 'startup',
        annualLeadVolume: hires || '1-5',
        message: `Requested Employee Onboarding Checklist. Company: ${companyName}, Hires: ${hires || 'not specified'}`,
        source: 'tools/employee-onboarding-checklist',
        utmSource: utms.utmSource,
        utmMedium: utms.utmMedium,
        utmCampaign: utms.utmCampaign,
        utmTerm: utms.utmTerm,
        utmContent: utms.utmContent,
        referrer: utms.referrer,
      });
      setSent(true);
      trackGenerateLead({
        lead_type: 'tool_lead',
        source: utms.utmSource || 'tools/employee-onboarding-checklist',
        category: 'employee_onboarding_checklist',
      });
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="text-[#0B0F19]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 sm:pt-16 pb-12 sm:pb-16 print:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-[380px] w-[480px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.2), transparent 68%)' }}
        />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-xs font-label uppercase tracking-[0.12em] text-[#4A5670] hover:text-[#1C2BFF] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Free Tools
          </Link>

          <div className="space-y-4">
            <EyebrowPill>Free Tool</EyebrowPill>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.04em] leading-[1.04] text-[#0B0F19]">
              Employee Onboarding{' '}
              <span className="serif-accent text-[1.08em] block sm:inline">Checklist Generator</span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A5670] max-w-2xl leading-relaxed">
              Generate a complete, phase-by-phase onboarding checklist for your new hire in seconds. Free, no login required.
            </p>
          </div>
        </div>
      </section>

      {/* Tool Section */}
      <section className="pb-16 sm:pb-24 px-5 sm:px-8 print:pb-0">
        <div className="mx-auto max-w-4xl">
          <AnimatePresence mode="wait">
            {!generated ? (
              <motion.form
                key="form"
                onSubmit={handleGenerate}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-10 rounded-3xl brand-card-glow border border-gray-200/80 shadow-[0_24px_60px_-38px_rgba(11,15,25,0.18)] space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="companyName" className={labelClass}>
                      Company name
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Acme Inc."
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="hires" className={labelClass}>
                      Number of new hires
                    </label>
                    <select
                      id="hires"
                      value={hires}
                      onChange={(e) => setHires(e.target.value)}
                      className={inputClass}
                    >
                      <option value="">Select…</option>
                      <option value="1">1 person</option>
                      <option value="2-5">2–5 people</option>
                      <option value="6-10">6–10 people</option>
                      <option value="10+">More than 10</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-end gap-4">
                  <button
                    type="submit"
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-all shadow-[0_14px_30px_-14px_rgba(28,43,255,0.65)] cursor-pointer shrink-0"
                  >
                    <span>Generate My Checklist</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="checklist"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {/* Header bar */}
                <div className="rounded-3xl brand-card-glow border border-gray-200/80 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:border-black/20 print:bg-white">
                  <div>
                    <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">
                      Onboarding checklist
                    </p>
                    <h2 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#0B0F19] mt-1">
                      {companyName}
                      {hires && (
                        <span className="text-base font-normal text-[#6B7891] ml-2">
                          · {hires} {hires === '1' ? 'hire' : 'hires'}
                        </span>
                      )}
                    </h2>
                    <p className="text-xs text-[#6B7891] mt-1 tabular-nums print:hidden">
                      {completedCount} of {TOTAL_TASKS} tasks checked
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                    <button
                      type="button"
                      onClick={() => setGenerated(false)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#4A5670] hover:text-[#0B0F19] hover:border-gray-300 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Print / Save PDF
                    </button>
                  </div>
                </div>

                {/* Phases */}
                <div className="space-y-5">
                  {CHECKLIST_ITEMS.map((section, phaseIndex) => (
                    <div
                      key={section.phase}
                      className="p-6 sm:p-7 rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm print:border-black/20"
                    >
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <h3 className="font-label text-xs uppercase tracking-[0.14em] text-[#1C2BFF] print:text-black">
                          0{phaseIndex + 1} · {section.phase}
                        </h3>
                        <span className="font-label text-[11px] text-[#6B7891] tabular-nums print:hidden">
                          {section.items.filter((item) => checked[`${section.phase}:${item}`]).length}/{section.items.length}
                        </span>
                      </div>
                      <ul className="space-y-2.5">
                        {section.items.map((item) => {
                          const key = `${section.phase}:${item}`;
                          const isDone = !!checked[key];
                          return (
                            <li key={item}>
                              <button
                                type="button"
                                onClick={() => toggleTask(key)}
                                className="w-full flex items-start gap-3 text-left py-1.5 px-2 -mx-2 rounded-xl hover:bg-[#F2F5FC]/70 transition-colors cursor-pointer"
                              >
                                <span
                                  className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                    isDone
                                      ? 'bg-[#1C2BFF] border-[#1C2BFF] text-white'
                                      : 'bg-white border-gray-300 text-transparent'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </span>
                                <span
                                  className={`text-sm sm:text-[15px] leading-relaxed transition-colors ${
                                    isDone ? 'line-through text-[#6B7891]' : 'text-[#0B0F19]'
                                  }`}
                                >
                                  {item}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Email capture card (Sleek Dark Block) */}
                <div className="relative overflow-hidden rounded-3xl bg-[#0B0F19] p-8 sm:p-10 text-white border border-white/10 shadow-[0_28px_70px_-38px_rgba(11,15,25,0.6)] print:hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 right-0 h-[320px] w-[320px] rounded-full opacity-30 blur-3xl"
                    style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.7), transparent 70%)' }}
                  />
                  {!sent ? (
                    <div className="relative z-10">
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-white">
                        Get this checklist in your inbox + a free automation audit
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl">
                        We&apos;ll send you a formatted PDF and show you how to automate 80% of this checklist.
                      </p>
                      <form onSubmit={handleEmail} className="mt-6 flex flex-col sm:flex-row gap-3">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          required
                          aria-label="Your email"
                          className="flex-1 rounded-full bg-white px-5 py-3.5 text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:ring-2 focus:ring-[#5B7BFF]"
                        />
                        <button
                          type="submit"
                          disabled={sending}
                          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white font-semibold text-sm transition-colors disabled:opacity-50 cursor-pointer shrink-0"
                        >
                          {sending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <Mail className="h-4 w-4" />
                              Send
                            </>
                          )}
                        </button>
                      </form>
                      {error && <p className="mt-3 text-xs text-red-400 font-medium">{error}</p>}
                    </div>
                  ) : (
                    <div className="relative z-10 flex items-center gap-3 text-base font-medium text-white">
                      <CheckCircle2 className="h-6 w-6 text-[#7C97FF] shrink-0" />
                      <span>Sent! Check your inbox. We&apos;ll be in touch shortly.</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
