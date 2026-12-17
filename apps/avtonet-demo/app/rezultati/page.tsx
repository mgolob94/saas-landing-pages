import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import SearchForm from "@/components/SearchForm";
import FilterPanel from "@/components/FilterPanel";
import SortSelect from "@/components/SortSelect";
import { ListingRow } from "@/components/ListingCard";
import { parseFilters, search, withParams, type SearchParams } from "@/lib/search";

export const metadata: Metadata = { title: "Rezultati iskanja" };

const LABELS: Record<string, string> = {
  znamka: "Znamka",
  model: "Model",
  cenaOd: "Cena od",
  cenaDo: "Cena do",
  letnikOd: "Letnik od",
  letnikDo: "Letnik do",
  kmDo: "Km do",
  gorivo: "Gorivo",
  menjalnik: "Menjalnik",
  oblika: "Oblika",
  q: "Iskanje",
};

function zadetki(n: number) {
  const m = n % 100;
  if (m === 1) return "zadetek";
  if (m === 2) return "zadetka";
  if (m === 3 || m === 4) return "zadetki";
  return "zadetkov";
}

export default async function ResultsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const f = parseFilters(sp);
  const { items, total, pages } = search(f);
  const page = Math.min(f.stran, pages);

  const initial: Record<string, string> = {};
  for (const k of [...Object.keys(LABELS), "sort"]) {
    const v = sp[k];
    const s = Array.isArray(v) ? v[0] : v;
    if (s) initial[k] = s;
  }
  const active = Object.keys(LABELS).filter((k) => initial[k]);
  const title = [f.znamka, f.model].filter(Boolean).join(" ") || "Osebna vozila";

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-3 text-xs text-slate-500">
        <Link href="/" className="hover:underline">
          Domov
        </Link>{" "}
        / Rezultati
      </nav>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <FilterPanel activeCount={active.length}>
            <SearchForm key={JSON.stringify(initial)} initial={initial} variant="sidebar" resultCount={total} />
          </FilterPanel>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold">{title}</h1>
              <p className="text-sm text-slate-500">
                {total} {zadetki(total)}
                {pages > 1 ? ` · stran ${page} od ${pages}` : ""}
              </p>
            </div>
            <Suspense fallback={null}>
              <SortSelect value={f.sort} />
            </Suspense>
          </div>

          {active.length > 0 ? (
            <div className="mb-4 flex flex-wrap gap-2">
              {active.map((k) => (
                <Link
                  key={k}
                  href={`/rezultati${withParams(sp, { [k]: undefined, stran: undefined, ...(k === "znamka" ? { model: undefined } : {}) })}`}
                  className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100"
                >
                  {LABELS[k]}: {initial[k]} <span aria-hidden>✕</span>
                  <span className="sr-only">odstrani filter</span>
                </Link>
              ))}
            </div>
          ) : null}

          {items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="text-4xl" aria-hidden>
                🔍
              </p>
              <h2 className="mt-3 text-lg font-bold">Ni vozil, ki ustrezajo iskanju</h2>
              <p className="mt-1 text-sm text-slate-500">Poskusi razširiti cenovni razpon, letnik ali odstrani kakšen filter.</p>
              <Link
                href="/rezultati"
                className="mt-5 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
              >
                Prikaži vse oglase
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((l) => (
                <ListingRow key={l.id} l={l} />
              ))}
            </div>
          )}

          {pages > 1 ? (
            <nav className="mt-6 flex flex-wrap items-center justify-center gap-1" aria-label="Strani">
              {page > 1 ? (
                <Link
                  href={`/rezultati${withParams(sp, { stran: String(page - 1) })}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
                >
                  ← Nazaj
                </Link>
              ) : null}
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <Link
                  key={p}
                  href={`/rezultati${withParams(sp, { stran: p === 1 ? undefined : String(p) })}`}
                  aria-current={p === page ? "page" : undefined}
                  className={`min-w-10 rounded-lg border px-3 py-2 text-center text-sm ${
                    p === page
                      ? "border-brand-600 bg-brand-600 font-bold text-white"
                      : "border-slate-200 bg-white hover:bg-slate-50"
                  }`}
                >
                  {p}
                </Link>
              ))}
              {page < pages ? (
                <Link
                  href={`/rezultati${withParams(sp, { stran: String(page + 1) })}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm hover:bg-slate-50"
                >
                  Naprej →
                </Link>
              ) : null}
            </nav>
          ) : null}
        </section>
      </div>
    </div>
  );
}
