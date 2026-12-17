export default function Footer() {
  return (
    <footer className="mt-16 bg-brand-900 text-brand-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white">
            avto<span className="text-accent-400">4</span>.0
          </p>
          <p className="mt-2 text-sm">
            Demo koncept prenovljenega slovenskega avtomobilskega oglasnika. Ni povezan z nobenim obstoječim portalom.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Kupci</p>
          <ul className="mt-2 space-y-1">
            <li>Iskanje vozil</li>
            <li>Primerjava cen</li>
            <li>Nasveti za nakup</li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Opozorilo</p>
          <p className="mt-2">
            Vsi oglasi, cene, prodajalci in telefonske številke so izmišljeni in služijo samo predstavitvi dizajna.
          </p>
        </div>
      </div>
      <p className="border-t border-brand-800 py-4 text-center text-xs text-brand-300">© 2026 avto4.0 demo</p>
    </footer>
  );
}
