"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { FAQ } from "@/components/Common/FAQ/FAQ";
import { CustomXIcon } from "@/components/Common/Footer/Footer";
import {
  Mail,
  Phone,
  Headphones,
  User,
  Instagram,
  Linkedin,
  CheckCircle2,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import { trackGenerateLead, getUtmParams } from "@/lib/analytics-events";
import { useFormTracking } from "@/lib/useFormTracking";
import { journeyDetails } from "@/lib/visitJourney";
import { ScrollRevealText } from "@/components/motion/ScrollRevealText";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "https://api.rhinontech.in";
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/** `source` tells the CRM which page the enquiry came from (/contact-us or /get-a-proposal). */
const ContactUs = ({ heading, source = "contact_us_page" }: { heading?: string; source?: string } = {}) => {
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
  const track = useFormTracking(source);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    track.use(e.target.name);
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
      const utm = getUtmParams();
      const res = await fetch(`${API_BASE}/public/web-leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          whatsapp: formData.whatsapp || undefined,
          company: formData.company || undefined,
          message: formData.message,
          source,
          details: journeyDetails(),
          ...utm,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw Object.assign(new Error(data.message || "Something went wrong. Please try again."), { status: res.status });
      }

      trackGenerateLead({ lead_type: "contact_submitted", form: source });
      track.sent();
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        whatsapp: "",
        company: "",
        message: "",
      });
    } catch (err: unknown) {
      track.failed(err);
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="landing-polish bg-white text-[#0B0F19]">
      {/* Hero Section */}
      <section className="max-w-8xl box-content mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2F5FC] border border-[#002C70]/15 text-[#002C70] mb-6"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-label text-[11px] uppercase tracking-[0.14em] font-semibold">
            Contact Us
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0B0F19] max-w-3xl mx-auto leading-[1.1]"
        >
          {heading ?? <>Let&apos;s build something <span className="text-[#002C70]">extraordinary</span> together.</>}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
          className="mt-4 text-base sm:text-lg text-[#4A5670] max-w-2xl mx-auto leading-relaxed"
        >
          Tell us about your product, AI workflow, or engineering goals. A senior
          architect will respond within 12 hours — NDA first if you prefer.
        </motion.p>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-8xl box-content mx-auto px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="p-7 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#002C70]/30 transition-all"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2F5FC] border border-[#002C70]/15 text-[#002C70] flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" aria-hidden="true" />
                </div>
                <ScrollRevealText as="h2" text="Email Us" className="font-display text-xl font-bold text-[#0B0F19]" />
              </div>
              <p className="text-sm sm:text-base text-[#4A5670] leading-relaxed mb-5">
                Facing technical challenges or exploring a new build? Our engineering
                desk is ready to assist.
              </p>
              <a
                href="mailto:info@rhinonlabs.com"
                className="inline-flex sm:hidden items-center gap-1.5 text-sm font-semibold text-[#002C70] hover:underline"
              >
                <span>info@rhinonlabs.com</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=info@rhinonlabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#002C70] hover:underline"
              >
                <span>info@rhinonlabs.com</span>
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT }}
              className="p-7 rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#002C70]/30 transition-all"
            >
              <div className="flex items-center gap-3.5 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F2F5FC] border border-[#002C70]/15 text-[#002C70] flex items-center justify-center shrink-0">
                  <User className="w-6 h-6" aria-hidden="true" />
                </div>
                <ScrollRevealText as="h2" text="Contact Sales" className="font-display text-xl font-bold text-[#0B0F19]" />
              </div>
              <p className="text-sm sm:text-base text-[#4A5670] leading-relaxed mb-5">
                Let&apos;s collaborate on custom AI agents, MVPs, or dedicated
                engineering pods.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://x.com/rhinonlabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rhinon Labs on X"
                  className="w-10 h-10 rounded-full bg-[#F2F5FC] border border-gray-200 hover:border-[#002C70] text-[#0B0F19] hover:text-[#002C70] flex items-center justify-center transition-colors"
                >
                  <CustomXIcon />
                </a>
                <a
                  href="https://www.instagram.com/rhinonlabs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rhinon Labs on Instagram"
                  className="w-10 h-10 rounded-full bg-[#F2F5FC] border border-gray-200 hover:border-[#002C70] text-[#0B0F19] hover:text-[#002C70] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/rhinon-labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rhinon Labs on LinkedIn"
                  className="w-10 h-10 rounded-full bg-[#F2F5FC] border border-gray-200 hover:border-[#002C70] text-[#0B0F19] hover:text-[#002C70] flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-white border border-gray-200 shadow-xl"
          >
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-[#F2F5FC] border border-[#002C70]/15 text-[#002C70] flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <ScrollRevealText as="h2" text="Send us your query" className="font-display text-2xl font-bold text-[#0B0F19]" />
                <p className="text-sm text-[#6B7891]">
                  Response guaranteed within 12 hours.
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 rounded-2xl bg-[#F2F5FC] border border-[#002C70]/20 text-center space-y-4"
                >
                  <div className="w-12 h-12 rounded-full bg-[#002C70]/10 text-[#002C70] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B0F19]">
                    Message received!
                  </h3>
                  <p className="text-sm text-[#4A5670] max-w-md mx-auto">
                    Thank you for reaching out. One of our senior engineers will
                    review your message and reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 rounded-full bg-white border border-gray-200 text-sm font-semibold text-[#0B0F19] hover:border-[#002C70] transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  onInvalid={(e) => track.invalid((e.target as HTMLInputElement).name)}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-sm font-semibold text-[#0B0F19]">
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-semibold text-[#0B0F19]">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 transition-all"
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
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 transition-all"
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
                        placeholder="Your company name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-sm font-semibold text-[#0B0F19]">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, timeline, and goals..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-[#0B0F19] placeholder:text-gray-400 focus:outline-none focus:border-[#002C70] focus:ring-2 focus:ring-[#002C70]/15 transition-all resize-none"
                    />
                  </div>

                  {error && (
                    <p className="text-sm text-red-600 font-medium">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-full bg-[#002C70] hover:bg-[#001F52] text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
                  >
                    {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                    <span>{loading ? "Sending..." : "Send Message"}</span>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <FAQ />
    </div>
  );
};

export default ContactUs;
