"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { BODIES, BRANDS, FUELS, GEARBOXES } from "@/lib/data";

export type SearchFormValues = Partial<
  Record<
    "znamka" | "model" | "cenaOd" | "cenaDo" | "letnikOd" | "letnikDo" | "kmDo" | "gorivo" | "menjalnik" | "oblika" | "sort",
    string
  >
>;

const YEARS = Array.from({ length: 2026 - 2005 + 1 }, (_, i) => String(2026 - i));
const PRICES = ["2000", "5000", "7500", "10000", "15000", "20000", "25000", "30000", "40000", "50000", "75000"];
const KMS = ["10000", "30000", "50000", "75000", "100000", "150000", "200000"];
const nf = new Intl.NumberFormat("sl-SI");

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</span>
      {children}
    </label>
  );
}

export default function SearchForm({
  initial = {},
  variant = "hero",
  resultCount,
}: {
  initial?: SearchFormValues;
  variant?: "hero" | "sidebar";
  resultCount?: number;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [brand, setBrand] = useState(initial.znamka ?? "");
  const models = brand ? BRANDS[brand]?.models ?? [] : [];

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    for (const [k, v] of data.entries()) {
      if (typeof v === "string" && v.trim()) params.set(k, v.trim());
    }
    if (initial.sort) params.set("sort", initial.sort);
    const qs = params.toString();
    startTransition(() => router.push(`/rezultati${qs ? `?${qs}` : ""}`));
  }

  const sidebar = variant === "sidebar";

  return (
    <form
      onSubmit={onSubmit}
      className={sidebar ? "flex flex-col gap-4" : "grid grid-cols-2 gap-3 md:grid-cols-4"}
    >
      <Field label="Znamka">
        <select
          name="znamka"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        >
          <option value="">Vse znamke</option>
          {Object.keys(BRANDS)
            .sort((a, b) => a.localeCompare(b, "sl"))
            .map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
        </select>
      </Field>
      <Field label="Model">
        <select
          key={brand}
          name="model"
          defaultValue={brand === initial.znamka ? initial.model ?? "" : ""}
          disabled={!brand}
          className="disabled:bg-slate-50 disabled:text-slate-400"
        >
          <option value="">{brand ? "Vsi modeli" : "Najprej izberi znamko"}</option>
          {models.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </Field>

      <div className={sidebar ? "grid grid-cols-2 gap-2" : "contents"}>
        <Field label="Letnik od">
          <select name="letnikOd" defaultValue={initial.letnikOd ?? ""}>
            <option value="">Vsi</option>
            {[...YEARS].reverse().map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Letnik do">
          <select name="letnikDo" defaultValue={initial.letnikDo ?? ""}>
            <option value="">Vsi</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className={sidebar ? "grid grid-cols-2 gap-2" : "contents"}>
        <Field label="Cena od">
          <select name="cenaOd" defaultValue={initial.cenaOd ?? ""}>
            <option value="">Brez omejitve</option>
            {PRICES.map((p) => (
              <option key={p} value={p}>
                {nf.format(Number(p))} €
              </option>
            ))}
          </select>
        </Field>
        <Field label="Cena do">
          <select name="cenaDo" defaultValue={initial.cenaDo ?? ""}>
            <option value="">Brez omejitve</option>
            {PRICES.map((p) => (
              <option key={p} value={p}>
                {nf.format(Number(p))} €
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Gorivo">
        <select name="gorivo" defaultValue={initial.gorivo ?? ""}>
          <option value="">Vsa goriva</option>
          {FUELS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Menjalnik">
        <select name="menjalnik" defaultValue={initial.menjalnik ?? ""}>
          <option value="">Vsi</option>
          {GEARBOXES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Prevoženih največ">
        <select name="kmDo" defaultValue={initial.kmDo ?? ""}>
          <option value="">Brez omejitve</option>
          {KMS.map((k) => (
            <option key={k} value={k}>
              {nf.format(Number(k))} km
            </option>
          ))}
        </select>
      </Field>
      {sidebar ? (
        <Field label="Oblika">
          <select name="oblika" defaultValue={initial.oblika ?? ""}>
            <option value="">Vse oblike</option>
            {BODIES.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      ) : null}

      <div className={sidebar ? "flex flex-col gap-2 pt-1" : "col-span-2 flex items-end md:col-span-1"}>
        <button
          type="submit"
          disabled={pending}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-accent-600 disabled:opacity-70"
        >
          {pending ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M8.5 2a6.5 6.5 0 0 1 5.17 10.44l4.2 4.2-1.42 1.42-4.2-4.2A6.5 6.5 0 1 1 8.5 2Zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" />
            </svg>
          )}
          {sidebar && resultCount !== undefined ? `Prikaži zadetke (${resultCount})` : "Išči vozila"}
        </button>
        {sidebar ? (
          <button
            type="button"
            onClick={() => {
              setBrand("");
              startTransition(() => router.push("/rezultati"));
            }}
            className="text-sm font-medium text-brand-600 hover:underline"
          >
            Počisti filtre
          </button>
        ) : null}
      </div>
    </form>
  );
}
