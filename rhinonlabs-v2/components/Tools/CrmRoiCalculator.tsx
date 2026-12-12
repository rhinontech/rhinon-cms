'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Clock, Percent, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { trackToolComplete } from '@/lib/analytics-events';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

function fmt(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n.toFixed(0)}`;
}

function fmtHr(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K hrs`;
  return `${n.toFixed(0)} hrs`;
}

const inputClass =
  'w-full mt-2 rounded-2xl border border-gray-200 bg-[#F8FAFF] px-4 py-3.5 text-sm font-medium text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#1C2BFF] focus:bg-white focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all tabular-nums';
const labelClass = 'block text-xs font-label uppercase tracking-[0.12em] text-[#4A5670]';

export default function CrmRoiCalculator() {
  const [teamSize, setTeamSize] = useState('5');
  const [dealValue, setDealValue] = useState('50000');
  const [winRate, setWinRate] = useState('20');
  const [hoursPerWeek, setHoursPerWeek] = useState('10');
  const [calculated, setCalculated] = useState(false);

  const result = useMemo(() => {
    const team = parseInt(teamSize, 10) || 0;
    const deal = parseInt(dealValue, 10) || 0;
    const rate = (parseInt(winRate, 10) || 0) / 100;
    const hours = parseInt(hoursPerWeek, 10) || 0;

    const dealsPerRepPerYear = 52;
    const currentRevenue = team * dealsPerRepPerYear * deal * rate;
    const improvedWinRate = Math.min(1, rate * 1.29);
    const newRevenue = team * dealsPerRepPerYear * deal * improvedWinRate;
    const revenueUplift = newRevenue - currentRevenue;
    const hoursSavedPerYear = team * 2 * 50;
    const manualHoursPerYear = team * hours * 50;
    const manualHoursSaved = manualHoursPerYear * 0.6;

    return {
      currentRevenue,
      newRevenue,
      revenueUplift,
      hoursSaved: hoursSavedPerYear + manualHoursSaved,
      roi: currentRevenue > 0 ? Math.round((revenueUplift / currentRevenue) * 100) : 0,
    };
  }, [teamSize, dealValue, winRate, hoursPerWeek]);

  function handleCalculate(e: React.FormEvent) {
    e.preventDefault();
    setCalculated(true);
    trackToolComplete('crm_roi_calculator', {
      team_size: teamSize,
      deal_value: dealValue,
      win_rate: winRate,
      estimated_uplift: result.revenueUplift,
      roi_percent: result.roi,
    });
  }

  return (
    <div className="text-[#0B0F19]">
      {/* Hero */}
      <section className="relative overflow-hidden pt-12 sm:pt-16 pb-12 sm:pb-16">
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
              CRM{' '}
              <span className="serif-accent text-[1.08em]">ROI Calculator</span>
            </h1>
            <p className="text-base sm:text-lg text-[#4A5670] max-w-2xl leading-relaxed">
              See how much revenue your team is leaving on the table without a proper CRM. Enter your numbers and get an instant estimate.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Body */}
      <section className="pb-16 sm:pb-24 px-5 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <form
            onSubmit={handleCalculate}
            className="p-6 sm:p-10 rounded-3xl brand-card-glow border border-gray-200/80 shadow-[0_24px_60px_-38px_rgba(11,15,25,0.18)] space-y-6"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="teamSize" className={labelClass}>
                  Sales team size
                </label>
                <input
                  id="teamSize"
                  type="number"
                  min="1"
                  value={teamSize}
                  onChange={(e) => {
                    setTeamSize(e.target.value);
                    setCalculated(false);
                  }}
                  placeholder="5"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="dealValue" className={labelClass}>
                  Average deal value (₹)
                </label>
                <input
                  id="dealValue"
                  type="number"
                  min="0"
                  value={dealValue}
                  onChange={(e) => {
                    setDealValue(e.target.value);
                    setCalculated(false);
                  }}
                  placeholder="50000"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="winRate" className={labelClass}>
                  Current win rate (%)
                </label>
                <input
                  id="winRate"
                  type="number"
                  min="1"
                  max="100"
                  value={winRate}
                  onChange={(e) => {
                    setWinRate(e.target.value);
                    setCalculated(false);
                  }}
                  placeholder="20"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="hoursPerWeek" className={labelClass}>
                  Hours/week on manual admin
                </label>
                <input
                  id="hoursPerWeek"
                  type="number"
                  min="0"
                  value={hoursPerWeek}
                  onChange={(e) => {
                    setHoursPerWeek(e.target.value);
                    setCalculated(false);
                  }}
                  placeholder="10"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-end gap-4">
              <button
                type="submit"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-all shadow-[0_14px_30px_-14px_rgba(28,43,255,0.65)] cursor-pointer shrink-0"
              >
                <span>Calculate My ROI</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </form>

          <AnimatePresence>
            {calculated && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 space-y-6"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#0B0F19]">
                  Your estimated{' '}
                  <span className="serif-accent text-[1.08em]">CRM impact</span>
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {[
                    {
                      icon: TrendingUp,
                      value: fmt(result.revenueUplift),
                      label: 'Annual revenue uplift',
                    },
                    {
                      icon: Clock,
                      value: fmtHr(result.hoursSaved),
                      label: 'Hours saved per year',
                    },
                    {
                      icon: Percent,
                      value: `${result.roi}%`,
                      label: 'ROI vs. current revenue',
                    },
                  ].map(({ icon: Icon, value, label }) => (
                    <div
                      key={label}
                      className="rounded-3xl border border-gray-200/80 bg-white/95 backdrop-blur-sm p-7 shadow-[0_18px_40px_-30px_rgba(11,15,25,0.18)]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F2F5FC] border border-[#1C2BFF]/15 text-[#1C2BFF] flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19] tabular-nums">
                        {value}
                      </div>
                      <div className="mt-2 font-label text-[11px] uppercase tracking-[0.12em] text-[#6B7891]">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#6B7891] leading-relaxed">
                  Based on Salesforce State of Sales data: CRM adoption improves win rates by ~29% and saves ~2 hrs/week per rep on admin tasks.
                </p>

                {/* Conversion Banner (Sleek Dark Card) */}
                <div className="relative overflow-hidden rounded-3xl bg-[#0B0F19] p-8 sm:p-10 text-white border border-white/10 shadow-[0_28px_70px_-38px_rgba(11,15,25,0.6)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 right-0 h-[320px] w-[320px] rounded-full opacity-30 blur-3xl"
                    style={{ background: 'radial-gradient(circle, rgba(28,43,255,0.7), transparent 70%)' }}
                  />
                  <div className="relative z-10">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-white">
                      See how Rhinon Labs can deliver this for your team
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-xl">
                      Built-in CRM, outreach automation, AI lead research, and live pipeline tracking — designed and built for your workflow.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href="/schedule-call"
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white font-semibold text-sm transition-colors"
                      >
                        <span>Book a free call</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <Link
                        href="/services/mvp-development"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors"
                      >
                        <span>See what we build</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
