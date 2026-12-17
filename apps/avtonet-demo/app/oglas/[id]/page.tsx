import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import PhoneReveal from "@/components/PhoneReveal";
import { ListingTile } from "@/components/ListingCard";
import { LISTINGS, fmtKm, fmtPower, fmtPrice, fmtPublished, getListing } from "@/lib/data";

type Params = Promise<{ id: string }>;

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const l = getListing((await params).id);
  return { title: l ? `${l.brand} ${l.model} ${l.version}, ${l.year}` : "Oglas ne obstaja" };
}

export default async function ListingPage({ params }: { params: Params }) {
  const l = getListing((await params).id);
  if (!l) notFound();

  const title = `${l.brand} ${l.model}`;
  const similar = LISTINGS.filter((o) => o.id !== l.id && (o.brand === l.brand || o.body === l.body))
    .sort((a, b) => Math.abs(a.price - l.price) - Math.abs(b.price - l.price))
    .slice(0, 4);

  const specs: [string, string][] = [
    ["Prva registracija", l.firstRegistration],
    ["Prevoženi km", fmtKm(l.km)],
    ["Gorivo", l.fuel],
    ["Menjalnik", l.gearbox],
    ["Moč motorja", fmtPower(l.powerKw)],
    ["Prostornina", l.engineCcm ? `${l.engineCcm} ccm` : "n/a (električno)"],
    ["Oblika", l.body],
    ["Barva", l.color],
    ["Št. vrat / sedežev", `${l.doors} / ${l.seats}`],
    ["Št. lastnikov", String(l.owners)],
    ["Kraj ogleda", l.location],
    ["ID oglasa", l.id],
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-3 flex flex-wrap gap-1 text-xs text-slate-500">
        <Link href="/" className="hover:underline">
          Domov
        </Link>
        /
        <Link href="/rezultati" className="hover:underline">
          Osebna vozila
        </Link>
        /
        <Link href={`/rezultati?znamka=${encodeURIComponent(l.brand)}`} className="hover:underline">
          {l.brand}
        </Link>
        / <span className="text-slate-700">{l.model}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <Gallery color={l.colorHex} body={l.body} title={title} />
          </div>

          {/* Price box shows here on mobile, in the sidebar on desktop */}
          <PriceBox l={l} className="lg:hidden" />

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-lg font-bold">Osnovni podatki</h2>
            <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-slate-100 py-2 text-sm">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {l.features.length > 0 ? (
            <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold">Oprema</h2>
              <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                {l.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-green-100 text-xs text-green-700">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-lg font-bold">Opis</h2>
            <p className="text-sm leading-relaxed text-slate-700">{l.description}</p>
          </section>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <PriceBox l={l} />
          </div>
        </aside>
      </div>

      {similar.length > 0 ? (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">Podobna vozila</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((s) => (
              <ListingTile key={s.id} l={s} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function PriceBox({ l, className = "" }: { l: NonNullable<ReturnType<typeof getListing>>; className?: string }) {
  const monthly = Math.round((l.price * 0.8 * (1 + 0.069 * 5)) / 60);
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-extrabold leading-tight text-brand-800">
          {l.brand} {l.model}
        </h1>
        <p className="text-sm text-slate-500">{l.version}</p>
        <div className="mt-4 flex items-end gap-3">
          <p className="text-3xl font-black">{fmtPrice(l.price)}</p>
          {l.oldPrice ? <p className="pb-1 text-sm text-slate-400 line-through">{fmtPrice(l.oldPrice)}</p> : null}
        </div>
        <p className="mt-1 text-xs text-slate-500">
          Informativno od {fmtPrice(monthly)}/mesec (60 mesecev, 20 % polog)
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-lg bg-slate-50 p-2">
            <p className="text-slate-500">Letnik</p>
            <p className="font-bold">{l.year}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-2">
            <p className="text-slate-500">Km</p>
            <p className="font-bold">{new Intl.NumberFormat("sl-SI").format(l.km)}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-2">
            <p className="text-slate-500">Moč</p>
            <p className="font-bold">{l.powerKw} kW</p>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {l.seller.type === "trgovec" ? "Trgovec" : "Zasebni prodajalec"}
        </p>
        <p className="mt-1 font-bold">{l.seller.name}</p>
        <p className="text-sm text-slate-500">📍 {l.location}</p>
        <div className="mt-4">
          <PhoneReveal phone={l.seller.phone} />
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">
          Objavljeno {fmtPublished(l.publishedDaysAgo)} · demo številka, ne kliči
        </p>
      </div>
    </div>
  );
}
