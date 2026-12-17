import Link from "next/link";
import SearchForm from "@/components/SearchForm";
import { ListingTile } from "@/components/ListingCard";
import { BRANDS, LISTINGS } from "@/lib/data";

const QUICK = [
  { label: "Električna vozila", href: "/rezultati?gorivo=elektrika", icon: "⚡" },
  { label: "Hibridi", href: "/rezultati?gorivo=hibrid", icon: "🍃" },
  { label: "SUV", href: "/rezultati?oblika=SUV", icon: "🚙" },
  { label: "Karavani", href: "/rezultati?oblika=karavan", icon: "🧳" },
  { label: "Do 10.000 €", href: "/rezultati?cenaDo=10000&sort=cena-asc", icon: "💶" },
  { label: "Avtomatski menjalnik", href: "/rezultati?menjalnik=avtomatski", icon: "⚙️" },
];

export default function HomePage() {
  const latest = [...LISTINGS].sort((a, b) => a.publishedDaysAgo - b.publishedDaysAgo).slice(0, 8);
  const highlighted = LISTINGS.filter((l) => l.highlighted).slice(0, 4);
  const brandCounts = Object.keys(BRANDS)
    .map((b) => ({ brand: b, count: LISTINGS.filter((l) => l.brand === b).length }))
    .sort((a, b) => a.brand.localeCompare(b.brand, "sl"));

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 pb-24 pt-10 sm:pt-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4">
          <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Najdi svoj naslednji avto. Hitreje.
          </h1>
          <p className="mt-2 max-w-xl text-brand-100">
            {LISTINGS.length} izmišljenih oglasov za preizkus novega iskalnika. Filtriraj po znamki, letniku, ceni in
            gorivu.
          </p>
        </div>
      </section>

      <section className="relative mx-auto -mt-20 max-w-7xl px-4">
        <div className="rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-200 sm:p-6">
          <div className="mb-4 flex gap-2 text-sm font-semibold">
            <span className="rounded-full bg-brand-600 px-3 py-1 text-white">Osebna vozila</span>
            <span className="rounded-full px-3 py-1 text-slate-400">Motorji</span>
            <span className="rounded-full px-3 py-1 text-slate-400">Gospodarska</span>
          </div>
          <SearchForm />
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-7xl px-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {QUICK.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-brand-800 shadow-sm transition hover:border-brand-300 hover:bg-brand-50"
            >
              <span aria-hidden className="text-lg">
                {q.icon}
              </span>
              {q.label}
            </Link>
          ))}
        </div>
      </section>

      {highlighted.length > 0 ? (
        <section className="mx-auto mt-10 max-w-7xl px-4">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="text-xl font-bold">Izpostavljeni oglasi</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlighted.map((l) => (
              <ListingTile key={l.id} l={l} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mx-auto mt-10 max-w-7xl px-4">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-bold">Najnovejši oglasi</h2>
          <Link href="/rezultati" className="text-sm font-semibold text-brand-600 hover:underline">
            Vsi oglasi →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((l) => (
            <ListingTile key={l.id} l={l} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-7xl px-4">
        <h2 className="mb-4 text-xl font-bold">Priljubljene znamke</h2>
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-4 lg:grid-cols-6">
          {brandCounts.map(({ brand, count }) => (
            <Link
              key={brand}
              href={`/rezultati?znamka=${encodeURIComponent(brand)}`}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-brand-50"
            >
              <span className="font-medium text-brand-800">{brand}</span>
              <span className="text-xs text-slate-400">{count}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
