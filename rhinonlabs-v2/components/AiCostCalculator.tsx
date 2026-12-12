"use client";

import { useState, type FormEvent } from "react";

const fields = [
  { name: "requests", label: "Requests per month", step: "1" },
  { name: "inputTokens", label: "Average input tokens per request", step: "1" },
  { name: "outputTokens", label: "Average output tokens per request", step: "1" },
  { name: "inputRate", label: "Input price in USD per million tokens", step: "any" },
  { name: "outputRate", label: "Output price in USD per million tokens", step: "any" },
] as const;

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function AiCostCalculator() {
  const [estimate, setEstimate] = useState<number | null>(null);
  const [error, setError] = useState("");

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const [requests, inputTokens, outputTokens, inputRate, outputRate] = fields.map(({ name }) => Number(form.get(name)));
    const total = (requests / 1_000_000) * (inputTokens * inputRate + outputTokens * outputRate);
    setEstimate(Number.isFinite(total) ? total : null);
    setError(Number.isFinite(total) ? "" : "Enter smaller values to calculate an estimate.");
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
      <form onSubmit={calculate} onChange={() => { setEstimate(null); setError(""); }} className="max-w-3xl rounded-2xl border border-[#E3E8F2] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold">Estimate monthly model usage cost</h2>
        <p className="mt-3 text-[#4A5670]">Enter forecast usage and your provider’s prices. The estimate covers input and output tokens.</p>
        <div className="my-6 grid gap-4 sm:grid-cols-2">
          {fields.map(({ name, label, step }) => (
            <label key={name} className="grid gap-2 text-sm font-semibold">
              {label}
              <input name={name} type="number" required min="0" step={step} className="rounded-lg border border-[#CCD6E8] px-3 py-2" />
            </label>
          ))}
        </div>
        <button type="submit" className="rounded-full bg-[#1C2BFF] px-5 py-2.5 font-semibold text-white">Calculate estimate</button>
        <p role="status" className="mt-4 font-semibold">{error || (estimate === null ? "" : `${currency.format(estimate)} per month`)}</p>
      </form>
    </section>
  );
}
