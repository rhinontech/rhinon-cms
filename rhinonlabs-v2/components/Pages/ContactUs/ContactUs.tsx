"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { FAQ } from "@/components/Common/FAQ/FAQ";
import { CustomXIcon } from "@/components/Common/Footer/Footer";
import { EyebrowPill } from "@/components/ui/eyebrow-pill";
import {
  Mail,
  Headphones,
  User,
  Instagram,
  Linkedin,
  CheckCircle2,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import {
  trackGenerateLead,
  trackClickPhone,
  getUtmParams,
} from "@/lib/analytics-events";

// Rhinon Tech backend (admin-panel reads leads from the same API). Override via NEXT_PUBLIC_API_URL.
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.rhinontech.in";
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    company: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      const utms = getUtmParams();
      const res = await fetch(`${API_BASE}/public/web-leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp,
          company: formData.company,
          message: formData.message,
          source: "Contact Us",
          utmSource: utms.utmSource,
          utmMedium: utms.utmMedium,
          utmCampaign: utms.utmCampaign,
          utmTerm: utms.utmTerm,
          utmContent: utms.utmContent,
          referrer: utms.referrer,
        }),
      });

      if (res.ok) {
        setSuccess(true);
        trackGenerateLead({
          lead_type: "contact_submitted",
          source: utms.utmSource || "contact-us",
          category: formData.company || "general_inquiry",
        });
        setFormData({
          name: "",
          email: "",
          whatsapp: "",
          company: "",
          message: "",
        });
      } else {
        setError("Failed to submit. Please try again.");
      }
    } catch {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="overflow-hidden text-[#0B0F19]">
      {/* Hero Section */}
      <section className="relative pt-14 sm:pt-20 pb-12 sm:pb-16 px-5 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 68% 60% at 72% 0%, rgba(28,43,255,0.09) 0%, transparent 64%)",
          }}
        />
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="mb-5 flex justify-center"
          >
            <EyebrowPill>CONTACT</EyebrowPill>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] text-[#0B0F19] max-w-4xl mx-auto leading-[1.04]"
          >
            We’d love to hear{" "}
            <span className="serif-accent text-[1.08em]">from you!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-[#4A5670] max-w-xl mx-auto leading-relaxed"
          >
            Contact us for inquiries, support, or feedback. We&apos;re here to assist you every step of the way.
          </motion.p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Email Us Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="flex-1 p-8 rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 flex flex-col justify-between transition-all duration-300 hover:border-[#1C2BFF]/50 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.24)]"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#1C2BFF] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                    Email Us
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-[#4A5670] leading-relaxed mb-7">
                  Facing technical challenges or product concerns? We&apos;re here to assist
                </p>
              </div>
              <a
                href="mailto:upasana@rhinon.tech"
                className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <span>Send us an email</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </motion.div>

            {/* Contact Sales Card — Sleek High-Contrast Dark Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
              className="flex-1 p-8 rounded-3xl bg-[#0B0F19] border border-white/10 text-white flex flex-col justify-between shadow-[0_28px_60px_-34px_rgba(11,15,25,0.55)]"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1C2BFF]/20 border border-[#1C2BFF]/40 text-[#8EA2FF] flex items-center justify-center shrink-0">
                    <User className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-xl font-extrabold tracking-[-0.02em] text-white">
                    Contact Sales
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6">
                  Let&apos;s collaborate on custom solutions or discuss product insights
                </p>
                <div className="flex items-center gap-3 mb-7">
                  <a
                    href="https://x.com/RhinonLabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Rhinon Labs on X"
                    className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/15 hover:bg-white/15 hover:border-white/30 text-white flex items-center justify-center transition-colors"
                  >
                    <CustomXIcon />
                  </a>
                  <a
                    href="https://www.instagram.com/rhinonlabs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Rhinon Labs on Instagram"
                    className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/15 hover:bg-white/15 hover:border-white/30 text-white flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/rhinonlabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Rhinon Labs on LinkedIn"
                    className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/15 hover:bg-white/15 hover:border-white/30 text-white flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <a
                href="tel:+918249291789"
                onClick={() => trackClickPhone("contact_us_page")}
                className="group inline-flex w-fit items-center gap-2 rounded-full bg-white hover:bg-[#F2F5FC] px-6 py-2.5 text-sm font-semibold text-[#0B0F19] transition-colors"
              >
                <span>Book a call</span>
                <ArrowUpRight className="w-4 h-4 text-[#1C2BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-white/95 backdrop-blur-sm border border-gray-200/80 shadow-[0_24px_60px_-36px_rgba(11,15,25,0.2)] flex flex-col"
          >
            <div className="flex items-center gap-3.5 mb-8 pb-6 border-b border-gray-200/70">
              <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#1C2BFF] flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
                Send us your query
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 rounded-2xl bg-[#F2F5FC] border border-[#1C2BFF]/20 text-center space-y-4 my-auto"
                >
                  <div className="w-12 h-12 rounded-full bg-[#EEF2FF] text-[#1C2BFF] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B0F19]">
                    Message sent successfully!
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 rounded-full bg-white border border-gray-200 text-sm font-semibold text-[#0B0F19] hover:border-[#1C2BFF] transition-colors cursor-pointer"
                  >
                    Send Your Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-sm font-semibold text-[#0B0F19]">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-sm font-semibold text-[#0B0F19]">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="whatsapp" className="text-sm font-semibold text-[#0B0F19]">
                          WhatsApp (Optional)
                        </label>
                        <input
                          id="whatsapp"
                          name="whatsapp"
                          type="text"
                          value={formData.whatsapp}
                          onChange={handleChange}
                          placeholder="Enter your WhatsApp number"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="company" className="text-sm font-semibold text-[#0B0F19]">
                          Company (Optional)
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Enter your company name"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-sm font-semibold text-[#0B0F19]">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Enter your message"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#1C2BFF] focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all resize-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p className="text-sm text-red-600 font-medium bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
                  >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{loading ? "Sending..." : "Send Your Message"}</span>
                    {!loading && (
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <FAQ />
    </main>
  );
};

export default ContactUs;
