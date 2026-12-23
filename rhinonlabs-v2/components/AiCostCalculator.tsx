"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const fields = [
  { name: "requestsPerMonth", label: "Requests per month", placeholder: "e.g. 50000", step: "1" },
  { name: "inputTokens", label: "Average input tokens / request", placeholder: "e.g. 800", step: "1" },
  { name: "outputTokens", label: "Average output tokens / request", placeholder: "e.g. 400", step: "1" },
  { name: "inputPricePerMillion", label: "Input price (USD / 1M tokens)", placeholder: "e.g. 2.50", step: "0.01" },
  { name: "outputPricePerMillion", label: "Output price (USD / 1M tokens)", placeholder: "e.g. 10.00", step: "0.01" },
] as const;

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const inputClass =
  "w-full border border-[#DCE3F2] rounded-full px-5 py-3.5 text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#002C70] transition-colors bg-[#F2F5FC]";

export default function AiCostCalculator() {
  const [estimate, setEstimate] = useState<number | null>(null);
  const [error, setError] = useState("");

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(fields.map(({ name }) => [name, Number(form.get(name))]));
    if (Object.values(values).some((value) => !Number.isFinite(value) || value < 0)) {
      setEstimate(null);
      setError("Enter zero or a positive number in every field.");
      return;
    }
    const inputCost = (values.requestsPerMonth * values.inputTokens * values.inputPricePerMillion) / 1_000_000;
    const outputCost = (values.requestsPerMonth * values.outputTokens * values.outputPricePerMillion) / 1_000_000;
    setError("");
    setEstimate(inputCost + outputCost);
  }

  return (
    <section className="mx-auto max-w-3xl px-2 py-4 sm:px-4">
      <div className="mb-8 text-center">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-[#002C70]">
          Monthly Token Estimate
        </span>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0B0F19] sm:text-3xl">
          Estimate monthly model usage cost
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#4A5670] sm:text-base">
          Enter your forecast request volume and provider pricing to calculate estimated input and
          output token spend.
        </p>
      </div>

      <form
        onSubmit={calculate}
        onChange={() => {
          setEstimate(null);
          setError("");
        }}
        className="space-y-6 rounded-3xl border border-[#E3E8F2] bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(({ name, label, placeholder, step }) => (
            <label
              key={name}
              className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-wide text-[#4A5670] last:sm:col-span-2"
            >
              <span>{label}</span>
              <input
                name={name}
                type="number"
                required
                min="0"
                step={step}
                placeholder={placeholder}
                className={inputClass}
              />
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#002C70] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#002C70]/20 transition-all hover:bg-[#001F52]"
        >
          <span>Calculate Estimate</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>

        {error && (
          <p role="status" className="text-center text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        {estimate !== null && !error && (
          <div
            role="status"
            className="rounded-2xl border border-[#002C70]/20 bg-[#EEF3FF] p-6 text-center"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#002C70]">
              Estimated Monthly Spend
            </p>
            <p className="mt-1 font-display text-3xl font-extrabold text-[#0B0F19] sm:text-4xl">
              {currency.format(estimate)}
              <span className="ml-1.5 text-base font-medium text-[#4A5670]">/ month</span>
            </p>
          </div>
        )}
      </form>
    </section>
  );
}
