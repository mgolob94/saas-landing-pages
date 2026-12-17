import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="avto4 domov">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-500 text-lg font-black text-white shadow-sm">
        4
      </span>
      <span className="text-xl font-extrabold tracking-tight text-white">
        avto<span className="text-accent-400">4</span>
        <span className="ml-1 align-top text-[10px] font-semibold uppercase tracking-wider text-brand-200">.0</span>
      </span>
    </Link>
  );
}

const NAV = [
  { href: "/rezultati", label: "Osebna vozila" },
  { href: "/rezultati?gorivo=elektrika", label: "Električna" },
  { href: "/rezultati?oblika=SUV", label: "SUV" },
  { href: "/rezultati?cenaDo=10000", label: "Do 10.000 €" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-brand-800 shadow-md">
      <div className="bg-accent-500 px-4 py-1 text-center text-xs font-medium text-white">
        DEMO: to ni prava spletna stran. Vsi oglasi so izmišljeni.
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-brand-100 transition hover:bg-brand-700 hover:text-white"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden text-sm text-brand-100 sm:inline">Prijava</span>
          <Link
            href="/rezultati"
            className="rounded-lg bg-accent-500 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-600"
          >
            Oddaj oglas
          </Link>
        </div>
      </div>
      <nav className="flex gap-1 overflow-x-auto border-t border-brand-700 px-2 py-1.5 md:hidden">
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className="shrink-0 rounded-full px-3 py-1 text-xs font-medium text-brand-100 hover:bg-brand-700"
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
