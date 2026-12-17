import Link from "next/link";
import CarImage from "./CarImage";
import { fmtKm, fmtPower, fmtPrice, fmtPublished, type Listing } from "@/lib/data";

function Spec({ children }: { children: React.ReactNode }) {
  return <li className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">{children}</li>;
}

/** Horizontal result row, like a classic listings portal, but cleaner. */
export function ListingRow({ l }: { l: Listing }) {
  return (
    <Link
      href={`/oglas/${l.id}`}
      className={`group flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:flex-row ${
        l.highlighted ? "border-accent-400 ring-1 ring-accent-400/40" : "border-slate-200"
      }`}
    >
      <div className="relative aspect-[16/10] w-full shrink-0 sm:aspect-auto sm:w-64">
        <CarImage color={l.colorHex} body={l.body} variant={Number(l.id) % 5} label={`${l.brand} ${l.model}`} />
        {l.highlighted ? (
          <span className="absolute left-2 top-2 rounded bg-accent-500 px-2 py-0.5 text-[11px] font-bold uppercase text-white">
            Izpostavljeno
          </span>
        ) : null}
        <span className="absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[11px] text-white">📷 5</span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-bold text-brand-800 group-hover:text-brand-600">
              {l.brand} {l.model}
            </h3>
            <p className="truncate text-sm text-slate-500">
              {l.version} · {l.body}
            </p>
          </div>
          <div className="text-right">
            {l.oldPrice ? <p className="text-xs text-slate-400 line-through">{fmtPrice(l.oldPrice)}</p> : null}
            <p className="text-xl font-extrabold text-ink">{fmtPrice(l.price)}</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          <Spec>1. reg. {l.firstRegistration}</Spec>
          <Spec>{fmtKm(l.km)}</Spec>
          <Spec>{l.fuel}</Spec>
          <Spec>{l.gearbox}</Spec>
          <Spec>{fmtPower(l.powerKw)}</Spec>
        </ul>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span>
            📍 {l.location} · {l.seller.type === "trgovec" ? l.seller.name : "zasebni prodajalec"}
          </span>
          <span>Objavljeno {fmtPublished(l.publishedDaysAgo)}</span>
        </div>
      </div>
    </Link>
  );
}

/** Compact vertical card for grids (home page, similar listings). */
export function ListingTile({ l }: { l: Listing }) {
  return (
    <Link
      href={`/oglas/${l.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="aspect-[16/10]">
        <CarImage color={l.colorHex} body={l.body} variant={Number(l.id) % 5} label={`${l.brand} ${l.model}`} />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="truncate font-bold text-brand-800 group-hover:text-brand-600">
          {l.brand} {l.model}
        </h3>
        <p className="truncate text-xs text-slate-500">
          {l.year} · {fmtKm(l.km)} · {l.fuel}
        </p>
        <p className="mt-auto pt-1 text-lg font-extrabold">{fmtPrice(l.price)}</p>
      </div>
    </Link>
  );
}
