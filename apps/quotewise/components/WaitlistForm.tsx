"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

const CASE_OPTIONS = [
  { value: "bathroom-kitchen", label: "Bathroom or kitchen remodel" },
  { value: "roof-windows-doors", label: "Roof, windows or doors" },
  { value: "hvac-plumbing-electrical", label: "Heating, plumbing or electrical" },
  { value: "repair", label: "Smaller repair job" },
  { value: "other", label: "Something else" },
] as const;

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [caseType, setCaseType] = useState<string>("bathroom-kitchen");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, caseType }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand-100 bg-brand-50 p-5 text-brand-700"
      >
        <p className="font-semibold">You&apos;re on the list.</p>
        <p className="mt-1 text-sm">
          We&apos;ll email you as soon as Quotewise can check your quote. No spam, ever.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <div className={compact ? "flex flex-col gap-3 sm:flex-row" : "flex flex-col gap-3"}>
        {!compact && (
          <label className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            What quote do you want checked?
            <select
              value={caseType}
              onChange={(e) => setCaseType(e.target.value)}
              className="h-12 rounded-xl border border-slate-300 bg-white px-3 text-base text-ink focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
            >
              {CASE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="sr-only" htmlFor={compact ? "email-compact" : "email"}>
          Email address
        </label>
        <input
          id={compact ? "email-compact" : "email"}
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base text-ink placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-12 rounded-xl bg-brand-600 px-6 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "loading" ? "Joining…" : "Get early access"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
      <p className="mt-2 text-xs text-slate-500">
        Free during early access. We only use your email to tell you when we launch.
      </p>
    </form>
  );
}
