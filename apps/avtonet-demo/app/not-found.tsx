import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-5xl" aria-hidden>🚗💨</p>
      <h1 className="mt-4 text-2xl font-extrabold">Oglas ne obstaja ali je bil odstranjen</h1>
      <p className="mt-2 text-slate-500">Vozilo je morda že prodano. Poglej druge oglase.</p>
      <Link href="/rezultati" className="mt-6 inline-block rounded-lg bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700">
        Na vse oglase
      </Link>
    </div>
  );
}
