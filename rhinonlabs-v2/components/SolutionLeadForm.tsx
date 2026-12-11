'use client';

import { useState } from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.rhinontech.in';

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
      <div className="p-6 text-center space-y-2">
        <h3 className="text-lg font-bold text-[#0B0F19]">Request received!</h3>
        <p className="text-sm text-[#4A5670]">A senior engineer will reply within 12 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-bold text-[#0B0F19]">Scope your {current} project</h3>
      <input
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full name *"
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#0B0F19]"
      />
      <input
        required
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Work email *"
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#0B0F19]"
      />
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone / WhatsApp (optional)"
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#0B0F19]"
      />
      <textarea
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tell us what you are building..."
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-[#0B0F19] resize-none"
      />
      {err && <p className="text-xs text-red-600">{err}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
      >
        {loading ? 'Sending...' : 'Request Proposal'}
      </button>
    </form>
  );
}
