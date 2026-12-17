// Dummy listings for the demo. Generated deterministically so every build
// and every request sees the same 40 cars. No real listings are used.

export type Fuel = "bencin" | "dizel" | "hibrid" | "elektrika" | "plin";
export type Gearbox = "ročni" | "avtomatski";
export type Body =
  | "limuzina"
  | "kombilimuzina"
  | "karavan"
  | "SUV"
  | "kupe"
  | "kabriolet"
  | "enoprostorec";

export interface Listing {
  id: string;
  brand: string;
  model: string;
  version: string;
  year: number;
  firstRegistration: string;
  km: number;
  price: number;
  oldPrice?: number;
  fuel: Fuel;
  gearbox: Gearbox;
  body: Body;
  powerKw: number;
  engineCcm: number;
  color: string;
  colorHex: string;
  doors: number;
  seats: number;
  owners: number;
  location: string;
  seller: { name: string; type: "trgovec" | "zasebnik"; phone: string };
  publishedDaysAgo: number;
  features: string[];
  description: string;
  highlighted: boolean;
}

export const BRANDS: Record<string, { models: string[] }> = {
  Audi: { models: ["A3", "A4", "A6", "Q3", "Q5"] },
  BMW: { models: ["Serija 1", "Serija 3", "Serija 5", "X1", "X3"] },
  "Mercedes-Benz": { models: ["A-razred", "C-razred", "E-razred", "GLC"] },
  Volkswagen: { models: ["Golf", "Passat", "Polo", "Tiguan", "T-Roc", "ID.3"] },
  Škoda: { models: ["Octavia", "Fabia", "Superb", "Kodiaq", "Enyaq"] },
  Renault: { models: ["Clio", "Mégane", "Captur", "Austral"] },
  Peugeot: { models: ["208", "308", "2008", "3008"] },
  Toyota: { models: ["Yaris", "Corolla", "C-HR", "RAV4"] },
  Tesla: { models: ["Model 3", "Model Y"] },
  Hyundai: { models: ["i20", "i30", "Tucson", "Kona"] },
  Kia: { models: ["Ceed", "Sportage", "Niro"] },
  Dacia: { models: ["Sandero", "Duster", "Jogger"] },
};

export const FUELS: Fuel[] = ["bencin", "dizel", "hibrid", "elektrika", "plin"];
export const GEARBOXES: Gearbox[] = ["ročni", "avtomatski"];
export const BODIES: Body[] = ["limuzina", "kombilimuzina", "karavan", "SUV", "enoprostorec"];

const COLORS: [string, string][] = [
  ["črna", "#1f2937"],
  ["bela", "#f1f5f9"],
  ["srebrna", "#9ca3af"],
  ["siva", "#4b5563"],
  ["modra", "#1d4ed8"],
  ["rdeča", "#b91c1c"],
  ["temno modra", "#1e3a5f"],
  ["zelena", "#166534"],
];

const LOCATIONS = [
  "Ljubljana",
  "Maribor",
  "Celje",
  "Kranj",
  "Koper",
  "Novo mesto",
  "Velenje",
  "Nova Gorica",
  "Murska Sobota",
  "Ptuj",
  "Domžale",
  "Škofja Loka",
];

const DEALERS = [
  "Avto Center Demo d.o.o.",
  "Trgovina vozil Primer",
  "AutoHiša Vzorec",
  "Rabljena vozila Test s.p.",
  "Car Point Demo",
];

const PRIVATE_NAMES = ["Janez N.", "Maja K.", "Luka P.", "Nina H.", "Marko Z.", "Ana V."];

const FEATURE_POOL = [
  "klimatska naprava",
  "avtomatska klima",
  "navigacija",
  "tempomat",
  "prilagodljivi tempomat",
  "parkirni senzorji spredaj in zadaj",
  "vzvratna kamera",
  "LED žarometi",
  "ogrevani sedeži",
  "Apple CarPlay / Android Auto",
  "alu platišča",
  "brezključni vstop",
  "panoramska streha",
  "električna prtljažna vrata",
  "pomoč pri ohranjanju voznega pasu",
  "zimske gume",
  "servisna knjiga",
  "vlečna kljuka",
];

const TRIMS = ["Comfort", "Style", "Sport", "Elegance", "Business", "Premium"];
const EV_TRIMS = ["Long Range", "Pro", "Standard Range", "Performance"];
const FUEL_TAG: Record<Fuel, string> = {
  bencin: "Turbo",
  dizel: "Diesel",
  hibrid: "Hybrid",
  elektrika: "",
  plin: "LPG",
};

const SUV_MODELS = new Set([
  "Q3", "Q5", "X1", "X3", "GLC", "Tiguan", "T-Roc", "Kodiaq", "Enyaq", "Captur", "Austral",
  "2008", "3008", "C-HR", "RAV4", "Model Y", "Tucson", "Kona", "Sportage", "Niro", "Duster",
]);
const SEDAN_MODELS = new Set(["A4", "A6", "Serija 3", "Serija 5", "C-razred", "E-razred", "Passat", "Superb", "Model 3", "Corolla"]);

function bodyFor(model: string, roll: number): Body {
  if (SUV_MODELS.has(model)) return "SUV";
  if (model === "Jogger") return "enoprostorec";
  if (SEDAN_MODELS.has(model)) return roll < 0.5 ? "limuzina" : "karavan";
  return roll < 0.75 ? "kombilimuzina" : "karavan";
}

// Small seeded PRNG (mulberry32) so data is stable across builds.
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generate(): Listing[] {
  const r = rng(4242);
  const pick = <T,>(arr: T[]) => arr[Math.floor(r() * arr.length)];
  const int = (min: number, max: number) => Math.floor(r() * (max - min + 1)) + min;
  const brands = Object.keys(BRANDS);
  const currentYear = 2026;
  const list: Listing[] = [];

  for (let i = 0; i < 40; i++) {
    const brand = brands[i % brands.length];
    const { models } = BRANDS[brand];
    const model = pick(models);
    let fuel: Fuel;
    if (brand === "Tesla" || model === "ID.3" || model === "Enyaq") fuel = "elektrika";
    else if (brand === "Toyota") fuel = r() < 0.75 ? "hibrid" : "bencin";
    else fuel = pick<Fuel>(["bencin", "bencin", "dizel", "dizel", "hibrid", "plin"]);
    if (fuel === "plin" && brand !== "Dacia" && brand !== "Renault" && brand !== "Škoda") fuel = "bencin";

    const year = int(2012, currentYear);
    const age = currentYear - year;
    const km = age === 0 ? int(5, 9000) : Math.round((age * int(9000, 22000)) / 100) * 100;
    const premium = ["Audi", "BMW", "Mercedes-Benz", "Tesla"].includes(brand) ? 1.6 : 1;
    const base = (fuel === "elektrika" ? 42000 : 28000) * premium;
    const price = Math.max(2900, Math.round((base * Math.pow(0.87, age) * (1 - km / 900000)) / 100) * 100 - 10);
    const gearbox: Gearbox =
      fuel === "elektrika" || fuel === "hibrid" || (premium > 1 && r() < 0.8) || r() < 0.3 ? "avtomatski" : "ročni";
    const [color, colorHex] = pick(COLORS);
    const isDealer = r() < 0.65;
    const features = FEATURE_POOL.filter(() => r() < 0.45);
    const month = int(1, 12);
    const engineCcm =
      fuel === "elektrika" ? 0 : fuel === "dizel" ? pick([1498, 1598, 1968, 1995]) : pick([999, 1199, 1398, 1498, 1598, 1968, 1995]);
    const powerKw = fuel === "elektrika" ? int(110, 250) : Math.round(engineCcm / 15 + int(0, 50));
    const body = bodyFor(model, r());
    const owners = age < 2 ? 1 : int(1, 3);

    list.push({
      id: String(100231 + i * 37),
      brand,
      model,
      version:
        fuel === "elektrika"
          ? pick(EV_TRIMS)
          : `${(engineCcm / 1000).toFixed(1)} ${FUEL_TAG[fuel]} ${pick(TRIMS)}`,
      year,
      firstRegistration: `${String(month).padStart(2, "0")}/${year}`,
      km,
      price,
      oldPrice: r() < 0.2 ? Math.round((price * 1.08) / 100) * 100 - 10 : undefined,
      fuel,
      gearbox,
      body,
      powerKw,
      engineCcm,
      color,
      colorHex,
      doors: body === "kupe" ? 3 : 5,
      seats: body === "enoprostorec" ? 7 : 5,
      owners,
      location: pick(LOCATIONS),
      seller: isDealer
        ? { name: pick(DEALERS), type: "trgovec", phone: `01 ${int(100, 999)} ${int(10, 99)} ${int(10, 99)}` }
        : { name: pick(PRIVATE_NAMES), type: "zasebnik", phone: `041 ${int(100, 999)} ${int(100, 999)}` },
      publishedDaysAgo: int(0, 45),
      features,
      description:
        `${brand} ${model} v ${color} barvi, ${owners === 1 ? "prvi lastnik" : `${owners}. lastnik`}, ` +
        `redno servisiran${features.includes("servisna knjiga") ? " s servisno knjigo" : ""}. ` +
        `Vozilo je brez poškodb, notranjost ohranjena. Možen ogled po dogovoru v kraju ${pick(LOCATIONS)}. ` +
        `To je izmišljen demo oglas, vozilo ne obstaja.`,
      highlighted: r() < 0.2,
    });
  }
  return list;
}

export const LISTINGS: Listing[] = generate();

export function getListing(id: string): Listing | undefined {
  return LISTINGS.find((l) => l.id === id);
}

export const fmtPrice = (n: number) =>
  new Intl.NumberFormat("sl-SI", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

export const fmtKm = (n: number) => `${new Intl.NumberFormat("sl-SI").format(n)} km`;

export const fmtPower = (kw: number) => `${kw} kW (${Math.round(kw * 1.36)} KM)`;

export function fmtPublished(days: number) {
  if (days === 0) return "danes";
  if (days === 1) return "včeraj";
  return `pred ${days} dnevi`;
}
