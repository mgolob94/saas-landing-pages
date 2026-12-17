export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6" aria-busy="true" aria-label="Nalaganje oglasov">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <div className="hidden h-[520px] animate-pulse rounded-xl bg-white lg:block" />
        <div className="flex flex-col gap-4">
          <div className="h-10 w-56 animate-pulse rounded-lg bg-slate-200" />
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="flex h-44 animate-pulse overflow-hidden rounded-xl bg-white">
              <div className="w-64 bg-slate-200" />
              <div className="flex-1 space-y-3 p-4">
                <div className="h-5 w-1/2 rounded bg-slate-200" />
                <div className="h-4 w-1/3 rounded bg-slate-100" />
                <div className="h-4 w-2/3 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
