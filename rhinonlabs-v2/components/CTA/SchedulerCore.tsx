"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  Clock,
  Globe,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  isBefore,
  startOfMonth,
  getDay,
  getDaysInMonth,
} from "date-fns";
import {
  bookScheduleCall,
  getScheduleCallAvailability,
  type AvailabilitySlot,
} from "@/lib/api";
import { CustomSelect } from "./CustomSelect";
import {
  trackBookCallOpen,
  trackGenerateLead,
  getUtmParams,
} from "@/lib/analytics-events";
import { useFormTracking } from "@/lib/useFormTracking";
import type { LeadContext } from "@/lib/leadForms";
import type { SchedulerPrefill } from "@/components/lead/LeadForm";

interface SchedulerCoreProps {
  /** Present when embedded in the SchedulerModal overlay — makes the success screen's button close the modal instead of linking home. */
  onClose?: () => void;
  headingLevel?: "h1" | "h2" | "h3";
  /** The button that opened the scheduler and what the visitor was looking at; sent with the booking. */
  context?: LeadContext;
  /** Details already given in a lead form, so they aren't typed twice. */
  prefill?: SchedulerPrefill;
  /** Page the scheduler was opened on. */
  page?: string;
}

/** Slots arrive as UTC instants; render them in whichever zone the visitor is in. */
const slotLabel = (iso: string, timezone: string, is24h: boolean) =>
  new Date(iso).toLocaleTimeString("en-US", {
    hour: is24h ? "2-digit" : "numeric",
    minute: "2-digit",
    hour12: !is24h,
    timeZone: timezone,
  });

export default function SchedulerCore({
  onClose,
  headingLevel = "h3",
  context,
  prefill,
  page,
}: SchedulerCoreProps) {
  const Heading = headingLevel;
  const [step, setStep] = useState(1); // 1: Date & Time, 2: Form, 3: Success
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(null);
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);
  const [is24h, setIs24h] = useState(false);
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [countryCode, setCountryCode] = useState(prefill?.countryCode || "+91");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [meetLink, setMeetLink] = useState<string | null>(null);
  const [booked, setBooked] = useState(true);
  const track = useFormTracking("scheduler", context?.cta);

  const [formData, setFormData] = useState({
    name: prefill?.name ?? "",
    email: prefill?.email ?? "",
    phone: prefill?.phone ?? "",
    website: "",
    buildTarget: "",
    budgetRange: "",
    idealStartDate: "",
    teamSize: "",
  });

  useEffect(() => {
    try {
      setTimezone(
        Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata"
      );
    } catch {
      setTimezone("Asia/Kolkata");
    }
    if (headingLevel === "h1" || headingLevel === "h2") {
      trackBookCallOpen("/schedule-call");
    }
  }, [headingLevel]);

  useEffect(() => {
    if (!selectedDate) {
      setSlots([]);
      return;
    }
    const dateStr = format(selectedDate, "yyyy-MM-dd");
    let cancelled = false;

    setLoadingSlots(true);
    setSlotsError(null);
    getScheduleCallAvailability(dateStr)
      .then((res) => {
        if (!cancelled) setSlots(res.slots);
      })
      .catch((err) => {
        if (cancelled) return;
        track.failed(err);
        setSlots([]);
        setSlotsError(
          err.code === "CALENDAR_UNAVAILABLE"
            ? "Booking is temporarily unavailable. Please try again shortly."
            : "Couldn't load available times. Please try another date."
        );
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedDate, track]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = startOfMonth(currentDate);
  const startDayOfWeek = getDay(firstDayOfMonth);
  const daysInMonth = getDaysInMonth(currentDate);

  const prevMonth = () => {
    const today = new Date();
    if (year === today.getFullYear() && month <= today.getMonth()) {
      return;
    }
    setCurrentDate(subMonths(currentDate, 1));
  };

  const nextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handleDateSelect = (day: number) => {
    const selected = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isBefore(selected, today)) return;
    track.use("date");
    setSelectedDate(selected);
    setSelectedSlot(null);
  };

  const handleTimeSelect = (slot: AvailabilitySlot) => {
    if (!slot.available) return;
    track.use("time");
    setSelectedSlot(slot);
    setStep(2);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    track.use(e.target.name);
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const refreshSlots = async () => {
    if (!selectedDate) return;
    try {
      const res = await getScheduleCallAvailability(
        format(selectedDate, "yyyy-MM-dd")
      );
      setSlots(res.slots);
    } catch {
      /* handled by step 1 error state */
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) return;
    setSubmitting(true);
    setSubmitError(null);

    try {
      const normalizedWebsite = formData.website
        ? formData.website.startsWith("http://") ||
          formData.website.startsWith("https://")
          ? formData.website
          : `https://${formData.website}`
        : undefined;

      const utms = getUtmParams();

      const result = await bookScheduleCall({
        name: formData.name,
        email: formData.email,
        phone: `${countryCode} ${formData.phone}`.trim(),
        website: normalizedWebsite,
        buildTarget: formData.buildTarget,
        budgetRange: formData.budgetRange,
        idealStartDate: formData.idealStartDate,
        institutionType: formData.buildTarget,
        annualLeadVolume: formData.budgetRange,
        teamSize: formData.teamSize,
        startTime: selectedSlot.startTime,
        timezone,
        utmSource: utms.utmSource,
        utmMedium: utms.utmMedium,
        utmCampaign: utms.utmCampaign,
        utmTerm: utms.utmTerm,
        utmContent: utms.utmContent,
        referrer: utms.referrer,
        // Which button opened the scheduler, so the booking arrives tagged in the CRM.
        ...(context
          ? {
              form: "scheduler",
              cta: context.cta,
              ctaLabel: context.ctaLabel,
              page: page ?? window.location.pathname,
              interest: context.interest,
            }
          : {}),
      });

      setMeetLink(result.booking.meetLink);
      setBooked(result.booked);
      setStep(3);

      trackGenerateLead({
        lead_type: "call_booked",
        form: "scheduler",
        cta: context?.cta,
      });
      track.sent();
    } catch (err: unknown) {
      const eObj = err as { code?: string; message?: string };
      track.failed(err);
      console.error("Failed to submit scheduled call:", err);
      if (eObj.code === "SLOT_TAKEN") {
        setSelectedSlot(null);
        setSubmitError(null);
        setStep(1);
        await refreshSlots();
        setSlotsError("That time was just taken. Please choose another slot.");
      } else {
        setSubmitError(
          eObj.message || "Something went wrong. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const isPastDate = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dateToCheck = new Date(year, month, day);
    return isBefore(dateToCheck, today);
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    );
  };

  const isWeekend = (day: number) => {
    const weekday = new Date(year, month, day).getDay();
    return weekday === 0 || weekday === 6;
  };

  const blanks = Array(startDayOfWeek).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const tempCells = [...blanks, ...days];
  const postBlanks = Array(Math.max(0, 42 - tempCells.length)).fill(null);
  const calendarCells = [...tempCells, ...postBlanks];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 12 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white/95 backdrop-blur-sm border border-gray-200/80 rounded-3xl w-full max-w-6xl shadow-[0_28px_70px_-34px_rgba(11,15,25,0.22)] relative flex flex-col md:flex-row text-[#0B0F19] overflow-hidden md:min-h-[620px]"
    >
      {/* Left Column: Event Metadata Info — Sleek Dark Panel */}
      <div className="w-full md:w-[32%] bg-[#0B0F19] text-white p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10 flex flex-col justify-between select-none">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-white border border-white/15 p-1 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src="/images/photos/RhinonLabs_Transparent.png"
                alt="Rhinon Labs"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="font-label text-[10px] font-semibold text-[#8FB3FF] tracking-[0.16em] uppercase leading-none mb-1">
                ORGANIZER
              </p>
              <p className="font-display text-sm font-bold text-white">
                Rhinon Labs
              </p>
            </div>
          </div>

          <Heading className="font-display text-xl md:text-2xl font-extrabold tracking-[-0.02em] text-white mb-3">
            {step === 3
              ? "Call Scheduled!"
              : "See Rhinon Labs in Action"}
          </Heading>
          <p className="text-white/75 text-sm leading-relaxed mb-6">
            Walk through your product roadmap, AI integrations, or MVP build with a senior engineer and get a practical scope.
          </p>
          {context?.interest && (
            <p className="-mt-2 mb-6 flex items-baseline gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-xs text-white/85">
              <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[#8FB3FF] shrink-0">About</span>
              <span>{context.interest}</span>
            </p>
          )}

          <div className="space-y-3.5 pt-6 border-t border-white/10">
            {selectedDate && selectedSlot && (
              <div className="flex items-start gap-3 text-sm text-white rounded-2xl bg-white/[0.06] border border-white/15 p-3.5">
                <Calendar size={22} className="text-[#8FB3FF] mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white block">
                    {format(selectedDate, "eeee, MMMM d, yyyy")}
                  </span>
                  <span className="text-xs text-white/65 tabular-nums">
                    {slotLabel(selectedSlot.startTime, timezone, is24h)} –{" "}
                    {slotLabel(selectedSlot.endTime, timezone, is24h)}
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 text-sm text-white/80">
              <Clock size={22} className="text-[#8FB3FF] shrink-0" />
              <span>30 min Discovery Call</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <CheckCircle2 size={22} className="text-[#8FB3FF] shrink-0" />
              <span>Google Meet / Video Call</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white/80">
              <Globe size={22} className="text-[#8FB3FF] shrink-0" />
              <span className="truncate">{timezone}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/55">
          NDA available on request · No obligation
        </div>
      </div>

      {/* Right Column: Dynamic Steps */}
      <div className="flex-1 p-6 md:p-8 flex flex-col justify-center overflow-y-auto bg-white/95">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="flex flex-col lg:flex-row gap-6 lg:gap-10 w-full items-stretch"
            >
              {/* Calendar Panel */}
              <div className="flex-[2.2] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-7">
                    <span className="font-display font-bold text-lg text-[#0B0F19]">
                      {format(currentDate, "MMMM yyyy")}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={prevMonth}
                        aria-label="Previous month"
                        className="p-2.5 rounded-xl bg-[#F2F5FC] border border-gray-200/80 hover:border-[#002C70]/50 hover:text-[#002C70] transition-all text-[#4A5670] disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                        disabled={
                          year === new Date().getFullYear() &&
                          month <= new Date().getMonth()
                        }
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={nextMonth}
                        aria-label="Next month"
                        className="p-2.5 rounded-xl bg-[#F2F5FC] border border-gray-200/80 hover:border-[#002C70]/50 hover:text-[#002C70] transition-all text-[#4A5670] cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Grid Header */}
                  <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5 text-center font-label text-[10px] font-semibold text-[#6B7891] uppercase tracking-[0.14em] mb-3.5">
                    <span>Sun</span>
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                  </div>

                  {/* Calendar Days */}
                  <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
                    {calendarCells.map((cell, idx) => {
                      if (cell === null) {
                        return (
                          <div
                            key={`empty-${idx}`}
                            className="w-full aspect-square"
                          />
                        );
                      }

                      const active = !isPastDate(cell) && !isWeekend(cell);
                      const selected = isSelected(cell);

                      return (
                        <button
                          key={`day-${cell}`}
                          type="button"
                          onClick={() => active && handleDateSelect(cell)}
                          disabled={!active}
                          className={`w-full aspect-square rounded-xl text-sm sm:text-base font-bold tabular-nums flex items-center justify-center transition-all ${
                            selected
                              ? "bg-[#002C70] text-white shadow-md shadow-[#002C70]/25 scale-[1.04] cursor-pointer"
                              : active
                              ? "bg-[#F2F5FC] border border-gray-200/80 text-[#0B0F19] hover:bg-[#EEF2FF] hover:border-[#002C70]/60 hover:text-[#002C70] active:scale-95 cursor-pointer"
                              : "text-[#0B0F19]/20 bg-transparent border border-transparent cursor-not-allowed"
                          }`}
                        >
                          {cell}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Time Slots Panel */}
              <div
                className={`w-full lg:w-72 flex-col border-t lg:border-t-0 lg:border-l border-gray-200/80 pt-6 lg:pt-0 lg:pl-8 ${
                  selectedDate ? "flex" : "hidden lg:flex"
                }`}
              >
                <div className="flex items-center justify-between mb-4 border-b border-gray-200/80 pb-3">
                  <span className="font-display font-bold text-sm text-[#0B0F19]">
                    {selectedDate
                      ? format(selectedDate, "eeee, d MMMM")
                      : "Select Date"}
                  </span>
                  {selectedDate && (
                    <div className="flex items-center gap-1 bg-[#F2F5FC] p-1 rounded-lg border border-gray-200/80 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setIs24h(false)}
                        className={`px-2 py-0.5 rounded-md font-semibold transition-all cursor-pointer ${
                          !is24h
                            ? "bg-[#002C70] text-white"
                            : "text-[#6B7891] hover:text-[#0B0F19]"
                        }`}
                      >
                        12h
                      </button>
                      <button
                        type="button"
                        onClick={() => setIs24h(true)}
                        className={`px-2 py-0.5 rounded-md font-semibold transition-all cursor-pointer ${
                          is24h
                            ? "bg-[#002C70] text-white"
                            : "text-[#6B7891] hover:text-[#0B0F19]"
                        }`}
                      >
                        24h
                      </button>
                    </div>
                  )}
                </div>

                <div className="h-[360px] lg:h-[400px] overflow-y-auto space-y-2 pr-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {selectedDate ? (
                    (() => {
                      if (loadingSlots) {
                        return (
                          <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                            <Loader2 className="w-6 h-6 text-[#002C70] animate-spin mb-3" />
                            <p className="text-xs text-[#4A5670]">
                              Checking availability…
                            </p>
                          </div>
                        );
                      }

                      if (slotsError) {
                        return (
                          <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                            <Clock className="w-8 h-8 text-[#002C70]/30 mb-3" />
                            <p className="text-xs text-[#4A5670] max-w-[190px]">
                              {slotsError}
                            </p>
                          </div>
                        );
                      }

                      if (slots.length === 0) {
                        return (
                          <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                            <Clock className="w-8 h-8 text-[#002C70]/30 mb-3" />
                            <p className="text-xs text-[#4A5670] max-w-[170px]">
                              No slots on this date. Please pick another day.
                            </p>
                          </div>
                        );
                      }

                      if (slots.every((s) => !s.available)) {
                        return (
                          <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                            <Clock className="w-8 h-8 text-[#002C70]/30 mb-3" />
                            <p className="text-xs text-[#4A5670] max-w-[180px]">
                              Fully booked on this date. Please pick another day.
                            </p>
                          </div>
                        );
                      }

                      return slots.map((slot) => (
                        <button
                          key={slot.startTime}
                          type="button"
                          onClick={() => handleTimeSelect(slot)}
                          disabled={!slot.available}
                          title={slot.available ? undefined : "Already booked"}
                          className={`w-full py-3 px-4 rounded-xl border text-sm font-semibold tabular-nums text-center transition-all duration-200 ${
                            slot.available
                              ? "border-gray-200/80 bg-[#F2F5FC] hover:bg-[#002C70] hover:border-[#002C70] text-[#0B0F19] hover:text-white active:scale-[0.98] cursor-pointer"
                              : "border-gray-200/60 bg-gray-50 text-gray-400 line-through cursor-not-allowed"
                          }`}
                        >
                          {slotLabel(slot.startTime, timezone, is24h)}
                        </button>
                      ));
                    })()
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                      <Calendar className="w-8 h-8 text-[#002C70]/30 mb-3" />
                      <p className="text-xs text-[#4A5670] max-w-[180px]">
                        Select a date from the calendar to view available slots.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="w-full max-w-lg mx-auto"
            >
              <form
                onSubmit={handleFormSubmit}
                onInvalid={(e) => track.invalid((e.target as HTMLInputElement).name)}
                className="space-y-4"
              >
                {submitError && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs font-medium rounded-xl">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-semibold text-[#0B0F19]"
                    >
                      Your name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      required
                      placeholder="Full name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 focus:outline-none rounded-xl text-sm text-[#0B0F19] transition-all placeholder:text-gray-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-semibold text-[#0B0F19]"
                    >
                      Email address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-white border border-gray-200 focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 focus:outline-none rounded-xl text-sm text-[#0B0F19] transition-all placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="phone"
                    className="text-xs font-semibold text-[#0B0F19] flex items-center gap-1.5"
                  >
                    Phone Number *
                    <span
                      className="w-5 h-5 rounded-full border border-gray-300 text-[10px] flex items-center justify-center font-bold text-[#6B7891]"
                      title="For calendar and meeting notifications"
                    >
                      i
                    </span>
                  </label>
                  <div className="flex rounded-xl border border-gray-200 bg-white focus-within:border-[#002C70] focus-within:ring-2 focus-within:ring-[#002C70]/15 transition-all overflow-hidden">
                    <div className="relative flex items-center bg-[#F2F5FC] border-r border-gray-200">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="bg-transparent text-xs font-semibold text-[#0B0F19] pl-3 pr-6 py-2.5 focus:outline-none cursor-pointer appearance-none"
                      >
                        <option value="+91">IN (+91)</option>
                        <option value="+1">US (+1)</option>
                        <option value="+44">UK (+44)</option>
                        <option value="+61">AU (+61)</option>
                        <option value="+49">DE (+49)</option>
                        <option value="+65">SG (+65)</option>
                        <option value="+971">AE (+971)</option>
                      </select>
                      <span className="absolute right-2 pointer-events-none text-[9px] text-[#6B7891]">
                        ▼
                      </span>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      required
                      placeholder="Phone number"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="flex-1 px-3.5 py-2.5 bg-transparent focus:outline-none text-sm text-[#0B0F19] placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* Website / LinkedIn */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="website"
                    className="text-xs font-semibold text-[#0B0F19]"
                  >
                    Website or LinkedIn
                  </label>
                  <input
                    type="text"
                    name="website"
                    id="website"
                    placeholder="e.g. yourcompany.com or linkedin.com/in/..."
                    value={formData.website}
                    onChange={handleInputChange}
                    className="w-full px-3.5 py-2.5 bg-white border border-gray-200 focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 focus:outline-none rounded-xl text-sm text-[#0B0F19] transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* What do you want to build? */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="buildTarget"
                    className="text-xs font-semibold text-[#0B0F19]"
                  >
                    What do you want to build? *
                  </label>
                  <CustomSelect
                    id="buildTarget"
                    required
                    value={formData.buildTarget}
                    onChange={(val) => {
                      track.use("buildTarget");
                      setFormData((prev) => ({ ...prev, buildTarget: val }));
                    }}
                    placeholder="Select an option"
                    options={[
                      { value: "MVP", label: "MVP" },
                      { value: "AI agent", label: "AI agent" },
                      { value: "Workflow automation", label: "Workflow automation" },
                      { value: "Internal dashboard", label: "Internal dashboard" },
                      { value: "Website", label: "Website" },
                      { value: "Mobile app", label: "Mobile app" },
                      { value: "Not sure yet", label: "Not sure yet" },
                    ]}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="budgetRange"
                      className="text-xs font-semibold text-[#0B0F19]"
                    >
                      Budget Range
                    </label>
                    <CustomSelect
                      id="budgetRange"
                      value={formData.budgetRange}
                      onChange={(val) => {
                        track.use("budgetRange");
                        setFormData((prev) => ({ ...prev, budgetRange: val }));
                      }}
                      placeholder="Select range"
                      options={[
                        { value: "Under 10k", label: "Under 10k" },
                        { value: "10k - 50k", label: "10k - 50k" },
                        { value: "50k - 100k", label: "50k - 100k" },
                        { value: "Above 100k", label: "Above 100k" },
                        { value: "Not sure yet", label: "Not sure yet" },
                      ]}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="idealStartDate"
                      className="text-xs font-semibold text-[#0B0F19]"
                    >
                      Ideal Start Date
                    </label>
                    <CustomSelect
                      id="idealStartDate"
                      value={formData.idealStartDate}
                      onChange={(val) => {
                        track.use("idealStartDate");
                        setFormData((prev) => ({ ...prev, idealStartDate: val }));
                      }}
                      placeholder="Select timeframe"
                      options={[
                        {
                          value: "Immediately (within 1-2 weeks)",
                          label: "Immediately (within 1-2 weeks)",
                        },
                        { value: "Within 1 month", label: "Within 1 month" },
                        { value: "1 - 3 months", label: "1 - 3 months" },
                        {
                          value: "Just exploring options",
                          label: "Just exploring options",
                        },
                      ]}
                    />
                  </div>
                </div>

                {/* Team Size */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="teamSize"
                    className="text-xs font-semibold text-[#0B0F19]"
                  >
                    Team Size
                  </label>
                  <CustomSelect
                    id="teamSize"
                    value={formData.teamSize}
                    onChange={(val) => {
                      track.use("teamSize");
                      setFormData((prev) => ({ ...prev, teamSize: val }));
                    }}
                    placeholder="Select option"
                    options={[
                      { value: "Just me (1)", label: "Just me (1)" },
                      { value: "2 - 10", label: "2 - 10" },
                      { value: "11 - 50", label: "11 - 50" },
                      { value: "50 - 100", label: "50 - 100" },
                      { value: "100+", label: "100+" },
                    ]}
                  />
                </div>

                {/* Terms and Bottom Buttons */}
                <div className="pt-5 flex flex-col gap-4 border-t border-gray-200/80 mt-5">
                  <p className="text-xs text-[#6B7891] leading-relaxed">
                    By proceeding, you agree to Rhinon Labs&apos;{" "}
                    <Link
                      href="/privacy-terms"
                      className="font-semibold text-[#002C70] hover:underline"
                    >
                      Terms
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy-terms"
                      className="font-semibold text-[#002C70] hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>

                  <div className="flex items-center justify-end gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      disabled={submitting}
                      className="px-5 py-2.5 rounded-full bg-[#F2F5FC] hover:bg-gray-200/80 border border-gray-200 text-[#0B0F19] font-semibold text-sm transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-7 py-2.5 rounded-full bg-[#002C70] hover:bg-[#001F52] text-white font-semibold text-sm transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Confirming...
                        </>
                      ) : (
                        <>
                          Confirm Booking
                          <ArrowUpRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md mx-auto text-center py-12 px-4 flex flex-col items-center justify-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#EEF2FF] border border-[#002C70]/20 flex items-center justify-center text-[#002C70] mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#0B0F19] mb-2">
                {booked ? "Booking Confirmed!" : "Request Received"}
              </h3>
              <p className="text-[#4A5670] text-sm mb-6 leading-relaxed max-w-sm">
                {booked
                  ? "Your discovery call is scheduled. Check your inbox for the calendar invite and meeting link."
                  : "We've got your request and will email you a confirmation shortly."}
              </p>

              {booked && selectedSlot && (
                <p className="text-[#0B0F19] text-sm font-semibold tabular-nums mb-5 px-4 py-2 rounded-full bg-[#F2F5FC] border border-gray-200/80">
                  {format(new Date(selectedSlot.startTime), "eeee, MMMM d")} ·{" "}
                  {slotLabel(selectedSlot.startTime, timezone, is24h)} –{" "}
                  {slotLabel(selectedSlot.endTime, timezone, is24h)}
                </p>
              )}

              {meetLink && (
                <a
                  href={meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#002C70] hover:bg-[#001F52] text-sm font-semibold text-white transition-colors"
                >
                  Join with Google Meet
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              )}

              {onClose ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-7 py-2.5 rounded-full border border-gray-200 bg-[#F2F5FC] hover:bg-gray-200/70 text-sm font-semibold text-[#0B0F19] transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              ) : (
                <Link
                  href="/"
                  className="px-7 py-2.5 rounded-full border border-gray-200 bg-[#F2F5FC] hover:bg-gray-200/70 text-sm font-semibold text-[#0B0F19] transition-colors"
                >
                  Back to Home
                </Link>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
