'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.rhinontech.in';

const inputClass =
  'w-full px-4 py-3.5 rounded-2xl border border-gray-200 bg-[#F8FAFF] text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#1C2BFF] focus:bg-white focus:ring-2 focus:ring-[#1C2BFF]/15 transition-all';

export default function SolutionLeadForm({ needs, current }: { needs: string[]; current: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErr('');
    try {
      const res = await fetch(`${API_BASE}/api/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          whatsapp: phone || undefined,
          message: message || `Interested in ${current}`,
          source: `solution_${current}`,
          needs,
        }),
      });
      if (!res.ok) throw new Error('Failed to submit. Please try again.');
      setDone(true);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-[#F2F5FC] border border-[#1C2BFF]/20 text-[#1C2BFF] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-xl font-extrabold text-[#0B0F19]">Request received!</h3>
        <p className="text-sm text-[#4A5670]">A senior engineer will reply within 12 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#1C2BFF]">
          Direct Engineer Reply
        </p>
        <h3 className="font-display text-xl font-extrabold tracking-[-0.02em] text-[#0B0F19]">
          Scope your {current} project
        </h3>
      </div>

      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full name *"
        className={inputClass}
      />
      <input
        required
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Work email *"
        className={inputClass}
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone / WhatsApp (optional)"
        className={inputClass}
      />
      <textarea
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell us what you are building..."
        className={`${inputClass} resize-none`}
      />

      {err && <p className="text-xs font-medium text-red-600">{err}</p>}

      <button
        type="submit"
        disabled={loading}
        className="group w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 shadow-[0_12px_28px_-14px_rgba(28,43,255,0.65)]"
      >
        <span>{loading ? 'Sending…' : 'Request Proposal'}</span>
        {!loading && (
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </button>
    </form>
  );
}
