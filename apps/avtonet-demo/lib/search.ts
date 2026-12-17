import { LISTINGS, type Listing } from "./data";

export type SearchParams = Record<string, string | string[] | undefined>;

export const SORTS = {
  novi: "Najnovejši oglasi",
  "cena-asc": "Cena: od najnižje",
  "cena-desc": "Cena: od najvišje",
  "letnik-desc": "Letnik: od najnovejšega",
  "km-asc": "Kilometri: od najmanj",
} as const;

export type SortKey = keyof typeof SORTS;

export const PAGE_SIZE = 10;

export interface Filters {
  znamka?: string;
  model?: string;
  cenaOd?: number;
  cenaDo?: number;
  letnikOd?: number;
  letnikDo?: number;
  kmDo?: number;
  gorivo?: string;
  menjalnik?: string;
  oblika?: string;
  q?: string;
  sort: SortKey;
  stran: number;
}

const str = (v: string | string[] | undefined) => {
  const s = Array.isArray(v) ? v[0] : v;
  return s && s.trim() ? s.trim() : undefined;
};

const num = (v: string | string[] | undefined) => {
  const s = str(v);
  if (!s) return undefined;
  const n = Number(s.replace(/[^\d]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

export function parseFilters(sp: SearchParams): Filters {
  const sort = str(sp.sort);
  return {
    znamka: str(sp.znamka),
    model: str(sp.model),
    cenaOd: num(sp.cenaOd),
    cenaDo: num(sp.cenaDo),
    letnikOd: num(sp.letnikOd),
    letnikDo: num(sp.letnikDo),
    kmDo: num(sp.kmDo),
    gorivo: str(sp.gorivo),
    menjalnik: str(sp.menjalnik),
    oblika: str(sp.oblika),
    q: str(sp.q),
    sort: sort && sort in SORTS ? (sort as SortKey) : "novi",
    stran: Math.max(1, num(sp.stran) ?? 1),
  };
}

export function search(f: Filters): { items: Listing[]; total: number; pages: number } {
  const q = f.q?.toLowerCase();
  const filtered = LISTINGS.filter(
    (l) =>
      (!f.znamka || l.brand === f.znamka) &&
      (!f.model || l.model === f.model) &&
      (!f.cenaOd || l.price >= f.cenaOd) &&
      (!f.cenaDo || l.price <= f.cenaDo) &&
      (!f.letnikOd || l.year >= f.letnikOd) &&
      (!f.letnikDo || l.year <= f.letnikDo) &&
      (!f.kmDo || l.km <= f.kmDo) &&
      (!f.gorivo || l.fuel === f.gorivo) &&
      (!f.menjalnik || l.gearbox === f.menjalnik) &&
      (!f.oblika || l.body === f.oblika) &&
      (!q || `${l.brand} ${l.model} ${l.version}`.toLowerCase().includes(q)),
  );

  const sorted = [...filtered].sort((a, b) => {
    switch (f.sort) {
      case "cena-asc":
        return a.price - b.price;
      case "cena-desc":
        return b.price - a.price;
      case "letnik-desc":
        return b.year - a.year || a.km - b.km;
      case "km-asc":
        return a.km - b.km;
      default:
        return a.publishedDaysAgo - b.publishedDaysAgo || Number(b.id) - Number(a.id);
    }
  });

  const pages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const page = Math.min(f.stran, pages);
  return {
    items: sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    total: sorted.length,
    pages,
  };
}

/** Build a query string from the current params with some keys overridden. */
export function withParams(sp: SearchParams, patch: Record<string, string | undefined>) {
  const out = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    const s = str(v);
    if (s) out.set(k, s);
  }
  for (const [k, v] of Object.entries(patch)) {
    if (v) out.set(k, v);
    else out.delete(k);
  }
  const qs = out.toString();
  return qs ? `?${qs}` : "";
}
