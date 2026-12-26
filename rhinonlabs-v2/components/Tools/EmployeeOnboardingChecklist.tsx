"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Download, Loader2, Mail, ArrowRight } from "lucide-react";
import { createPlatformLead } from "@/lib/api";
import { trackToolComplete, trackGenerateLead, getUtmParams } from "@/lib/analytics-events";
import { useFormTracking } from "@/lib/useFormTracking";

const CHECKLIST_ITEMS = [
  { phase: "Before Day 1", items: ["Send offer letter and get it signed", "Set up email and system accounts", "Order equipment and access cards", "Assign an onboarding buddy", "Send welcome package with company handbook"] },
  { phase: "Day 1", items: ["Greet the new hire and give office/remote tour", "Set up workstation and test all logins", "Introduce to the team (all-hands or Slack announcement)", "Walk through the org chart and reporting structure", "Review first-week schedule"] },
  { phase: "Week 1", items: ["Schedule 1:1s with key teammates", "Complete compliance and policy training", "Review role expectations and 90-day goals", "Walk through key tools and workflows", "Answer any open questions in a daily check-in"] },
  { phase: "Month 1", items: ["First performance feedback session", "Review progress on 30-day goals", "Confirm access to all needed tools and data", "Gather feedback on onboarding experience", "Assign first independent project or task"] },
  { phase: "Month 3", items: ["90-day review meeting", "Confirm role clarity and team fit", "Identify any skill gaps or training needs", "Set goals for next quarter", "Celebrate early wins"] },
];

const inputClass =
  "w-full mt-1.5 border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-[#0B0F19] placeholder:text-[#4A5670] focus:outline-none focus:border-gray-300 transition-colors bg-white";
const labelClass = "text-[14px] font-semibold text-[#0B0F19] opacity-60 tracking-wide";

export default function EmployeeOnboardingChecklist() {
  const [companyName, setCompanyName] = useState("");
  const [hires, setHires] = useState("");
  const [generated, setGenerated] = useState(false);
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const track = useFormTracking("employee_onboarding_checklist");

  function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!companyName.trim()) return;
    setGenerated(true);
    // Track tool completion (Audit H-08)
    trackToolComplete("employee_onboarding_checklist", {
      hires: hires || "1-5",
    });
  }

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSending(true);
    setError("");
    try {
      const utms = getUtmParams();
      await createPlatformLead({
        name: companyName,
        email: email.trim(),
        phone: "",
        website: "",
        institutionType: "startup",
        annualLeadVolume: hires || "1-5",
        message: `Requested Employee Onboarding Checklist. Company: ${companyName}, Hires: ${hires || "not specified"}`,
        source: "tools/employee-onboarding-checklist",
        utmSource: utms.utmSource,
        utmMedium: utms.utmMedium,
        utmCampaign: utms.utmCampaign,
        utmTerm: utms.utmTerm,
        utmContent: utms.utmContent,
        referrer: utms.referrer,
      });
      setSent(true);
      // Track lead generation from tool (Audit H-08)
      trackGenerateLead({
        lead_type: "tool_lead",
        form: "employee_onboarding_checklist",
      });
      track.sent();
    } catch (err) {
      track.failed(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="landing-polish relative flex flex-col selection:bg-[#002C70]/50 overflow-x-clip">
      {/* Hero */}
      <section className="relative overflow-hidden print:hidden">
        <motion.div
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="pt-40 max-sm:pt-28 pb-10 px-5 max-w-4xl mx-auto w-full flex flex-col items-center"
        >
          <div className="mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-[#F2F5FC] backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#002C70] animate-pulse" />
            <span className="text-xs font-medium tracking-widest text-[#002C70] uppercase font-sans">Free Tool</span>
          </div>
          <h1 className="text-[36px] text-center sm:text-5xl md:text-[56px] font-display font-extrabold leading-[1.06] tracking-[-0.04em] py-2 text-transparent bg-clip-text bg-linear-to-b from-[#0B0F19] to-[#4A5670] mb-6">
            Employee Onboarding <br className="hidden sm:block" />
            <span className="font-display font-bold">Checklist Generator</span>
          </h1>
          <p className="text-[#4A5670] text-center sm:text-lg max-w-2xl">
            Generate a complete, phase-by-phase onboarding checklist for your new hire in seconds. Free, no login required.
          </p>
        </motion.div>
      </section>

      <section className="pb-28 px-5 print:pb-0">
        <div className="mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            {!generated ? (
              <motion.form
                key="form"
                onSubmit={handleGenerate}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-8 rounded-3xl border border-[#E3E8F2] bg-white shadow-[0_24px_64px_-42px_rgba(11,15,25,0.35)] space-y-6"
              >
                <div className="space-y-1">
                  <label htmlFor="companyName" className={labelClass}>Company name</label>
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
                <div className="space-y-1">
                  <label htmlFor="hires" className={labelClass}>Number of new hires</label>
                  <select
                    id="hires"
                    value={hires}
                    onChange={(e) => setHires(e.target.value)}
                    className={`${inputClass} appearance-none [&>option]:bg-[#F2F5FC] text-[#002C70] [&>option]:text-[#0B0F19]`}
                  >
                    <option value="">Select…</option>
                    <option value="1">1 person</option>
                    <option value="2-5">2–5 people</option>
                    <option value="6-10">6–10 people</option>
                    <option value="10+">More than 10</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap px-4 py-4 text-sm sm:px-8 sm:text-base rounded-full bg-[#002C70] text-white font-bold hover:bg-[#001F52] transition-all shadow-lg shadow-[#002C70]/20"
                >
                  Generate My Checklist
                  <ArrowRight className="w-6 h-6 shrink-0" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="checklist"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div className="flex flex-col items-start gap-3 print:hidden sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <p className="text-sm text-[#4A5670]">
                    Onboarding checklist for <strong className="text-[#0B0F19]">{companyName}</strong>
                    {hires && ` · ${hires} ${hires === "1" ? "hire" : "hires"}`}
                  </p>
                  <button
                    onClick={handlePrint}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gray-300 px-6 py-2 text-sm font-medium whitespace-nowrap text-[#0B0F19] hover:border-white/40 hover:text-[#0B0F19] transition-all"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Print / Save PDF
                  </button>
                </div>

                {CHECKLIST_ITEMS.map((section) => (
                  <div
                    key={section.phase}
                    className="p-6 rounded-2xl border border-[#DCE3F2] bg-[#F0F3FA] text-[#0B0F19] print:border-black/20 print:shadow-none print:bg-white"
                  >
                    <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-[#002C70] print:text-black">
                      {section.phase}
                    </h2>
                    <ul className="space-y-3">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[15px] font-medium leading-relaxed text-[#0B0F19] print:text-black">
                          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#002C70] print:text-black" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Email capture — mirrors the home LeadMagnet card */}
                <div className="relative p-6 sm:p-8 rounded-2xl bg-linear-to-b from-[#002C70]/10 to-transparent border border-[#002C70]/20 overflow-hidden print:hidden">
                  <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#002C70]/5 blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                  {!sent ? (
                    <div className="relative z-10">
                      <p className="text-lg font-semibold text-[#0B0F19]">
                        Get this checklist in your inbox + a free automation audit
                      </p>
                      <p className="mt-2 text-sm text-[#1F2937] leading-relaxed max-w-md">
                        We&apos;ll send you a formatted PDF and show you how to automate 80% of this checklist.
                      </p>
                      <form onSubmit={handleEmail} className="mt-5 flex flex-col sm:flex-row gap-3">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => {
                      track.use("email");
                      setEmail(e.target.value);
                    }}
                          placeholder="your@email.com"
                          required
                          aria-label="Your email"
                          className="flex-1 border border-[#DCE3F2] rounded-full px-5 py-3 text-sm text-[#0B0F19] placeholder:text-[#4A5670] focus:outline-none focus:border-[#002C70] transition-colors bg-white"
                        />
                        <button
                          type="submit"
                          disabled={sending}
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#002C70] text-white font-bold text-sm hover:bg-[#001F52] transition-all disabled:opacity-50"
                        >
                          {sending ? <Loader2 className="h-6 w-6 animate-spin" /> : <><Mail className="h-6 w-6" /> Send</>}
                        </button>
                      </form>
                      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
                    </div>
                  ) : (
                    <div className="relative z-10 flex items-center gap-2.5 text-sm font-medium text-[#0B0F19]">
                      <CheckCircle2 className="h-6 w-6 text-[#002C70]" />
                      Sent! Check your inbox. We&apos;ll be in touch shortly.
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
