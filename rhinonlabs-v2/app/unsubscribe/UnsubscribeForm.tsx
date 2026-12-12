'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Mail,
  MailX,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import { submitUnsubscribe } from '@/lib/api';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

const PRESET_REASONS = [
  'I no longer want to receive these emails',
  'The content is not relevant to me',
  'I receive too many emails',
  'I never signed up for this mailing list',
  'The content is not what I expected',
  'Other',
];

export default function UnsubscribeForm() {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email') || '';
  const signature = searchParams.get('t') || '';

  const [email, setEmail] = useState('');
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [customReason, setCustomReason] = useState<string>('');
  const [isEditingEmail, setIsEditingEmail] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (emailParam) {
      setEmail(emailParam.trim());
      setIsEditingEmail(false);
    } else {
      setIsEditingEmail(true);
    }
  }, [emailParam]);

  const finalReason = selectedReason === 'Other' ? customReason.trim() : selectedReason;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!selectedReason) {
      setError('Please select a reason for unsubscribing.');
      return;
    }

    if (selectedReason === 'Other' && !customReason.trim()) {
      setError('Please specify your reason in the text box below.');
      return;
    }

    setLoading(true);

    try {
      await submitUnsubscribe({
        email: trimmedEmail,
        reason: finalReason,
        ...(signature && trimmedEmail.toLowerCase() === emailParam.trim().toLowerCase()
          ? { t: signature }
          : {}),
      });
      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to process unsubscribe request. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] text-[#0B0F19] flex flex-col justify-center items-center px-5 py-16 sm:py-24">
      <div className="w-full max-w-xl">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="form-view"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-3xl p-7 sm:p-10 shadow-[0_24px_60px_-38px_rgba(11,15,25,0.18)]"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#F2F5FC] text-[#1C2BFF] border border-[#1C2BFF]/15">
                  <MailX className="w-4 h-4" />
                </span>
                <EyebrowPill>Email Preferences</EyebrowPill>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-[#0B0F19] mb-2">
                Unsubscribe from{' '}
                <span className="serif-accent text-[1.08em]">emails.</span>
              </h1>
              <p className="text-[#4A5670] text-sm sm:text-base leading-relaxed mb-7">
                Please confirm your email address and let us know why you would like to opt out so we can keep our messages relevant.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-label text-xs uppercase tracking-[0.12em] text-[#4A5670] mb-2">
                    Email Address
                  </label>

                  {isEditingEmail ? (
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7891]" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your-email@domain.com"
                        className="w-full bg-[#F8FAFF] border border-gray-200 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#1C2BFF] focus:bg-white focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-[#F2F5FC] border border-gray-200 px-4 py-3.5 rounded-2xl">
                      <div className="flex items-center gap-3 truncate">
                        <Mail className="w-4 h-4 text-[#1C2BFF] shrink-0" />
                        <span className="text-sm font-semibold text-[#0B0F19] truncate">
                          {email}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsEditingEmail(true)}
                        className="text-xs text-[#1C2BFF] hover:text-[#1522D9] transition-colors shrink-0 ml-3 font-semibold cursor-pointer"
                      >
                        Change
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block font-label text-xs uppercase tracking-[0.12em] text-[#4A5670] mb-3">
                    Reason for unsubscribing <span className="text-[#1C2BFF]">*</span>
                  </label>

                  <div className="space-y-2.5">
                    {PRESET_REASONS.map((reason) => {
                      const isSelected = selectedReason === reason;
                      return (
                        <button
                          key={reason}
                          type="button"
                          onClick={() => setSelectedReason(reason)}
                          className={`w-full flex items-center justify-between p-3.5 rounded-2xl border text-left cursor-pointer transition-all duration-200 ${
                            isSelected
                              ? 'bg-[#F2F5FC] border-[#1C2BFF] text-[#0B0F19]'
                              : 'bg-white border-gray-200 hover:border-gray-300 text-[#4A5670]'
                          }`}
                        >
                          <div className="flex items-center gap-3 text-sm">
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ${
                                isSelected
                                  ? 'border-[#1C2BFF] bg-[#1C2BFF]'
                                  : 'border-gray-300 bg-white'
                              }`}
                            >
                              {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                            <span className={isSelected ? 'font-semibold text-[#0B0F19]' : 'font-medium'}>
                              {reason}
                            </span>
                          </div>
                          {isSelected && <ChevronRight className="w-4 h-4 text-[#1C2BFF] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence>
                    {selectedReason === 'Other' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 overflow-hidden"
                      >
                        <textarea
                          rows={3}
                          value={customReason}
                          onChange={(e) => setCustomReason(e.target.value)}
                          placeholder="Tell us a bit more about why you are unsubscribing..."
                          className="w-full bg-[#F8FAFF] border border-gray-200 rounded-2xl p-3.5 text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#1C2BFF] focus:bg-white transition-all resize-none"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {error && (
                  <div className="flex items-start gap-2.5 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-xs leading-relaxed">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white font-semibold py-3.5 px-6 text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing…</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Unsubscribe</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-[#6B7891]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1C2BFF]" />
                  <span>Your request is processed immediately.</span>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success-view"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-3xl p-8 sm:p-10 text-center shadow-[0_24px_60px_-38px_rgba(11,15,25,0.18)] space-y-5"
            >
              <div className="w-14 h-14 bg-[#F2F5FC] border border-[#1C2BFF]/20 text-[#1C2BFF] rounded-2xl flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#0B0F19]">
                You have been unsubscribed.
              </h2>

              <p className="text-[#4A5670] text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                Your email <strong className="text-[#0B0F19]">{email}</strong> has been removed from our communications list.
              </p>

              <div className="bg-[#F2F5FC] border border-gray-200/80 rounded-2xl p-4 text-left text-xs text-[#4A5670]">
                <p className="font-label uppercase tracking-[0.12em] text-[#1C2BFF] mb-1">
                  Feedback recorded
                </p>
                <p className="italic">&ldquo;{finalReason}&rdquo;</p>
              </div>

              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors"
                >
                  Return to Homepage
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
