import { AccordionTrainer } from "@/components/AccordionTrainer";
import { YouTubePlayAlong } from "@/components/YouTubePlayAlong";

const FACTS = [
  {
    title: "En gumb, dva tona",
    text: "Diatonična harmonika je izmenična: isti gumb ob stisku meha zveni drugače kot ob potegu. Zato je smer meha del melodije.",
  },
  {
    title: "Tri vrste: B, Es, As",
    text: "Vsaka vrsta je svoja durova lestvica. Ob stisku dobiš tone osnovnega akorda, ob potegu ostale tone lestvice.",
  },
  {
    title: "Basi za levo roko",
    text: "Bas in akord se prav tako menjata s smerjo meha. Pri valčku igraš bas na prvo dobo in akord na drugo in tretjo.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-3 pb-12 pt-4 sm:px-6 sm:pt-8">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tight text-red-800 sm:text-2xl">Frajtonarica</span>
          <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900">
            Demo
          </span>
        </div>
        <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl">Zaigraj svoj prvi valček na diatonični harmoniki</h1>
        <p className="max-w-2xl text-sm text-stone-600 sm:text-base">
          Virtualna trivrstna frajtonarica v uglasitvi B-Es-As. Utripajoči gumb pokaže, kaj pritisniti, oznaka na mehu pa,
          ali stisneš ali raztegneš. Najbolje zveni s slušalkami.
        </p>
      </header>

      <AccordionTrainer />

      <YouTubePlayAlong videoId="mUF8UW8yU0g" title="Trmoglavka" artist="Modrijani" />

      <section className="grid gap-3 sm:grid-cols-3">
        {FACTS.map((f) => (
          <div key={f.title} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <h2 className="mb-1 font-bold">{f.title}</h2>
            <p className="text-sm text-stone-600">{f.text}</p>
          </div>
        ))}
      </section>

      <footer className="text-center text-xs text-stone-500">
        Demo prototip. Postavitev tonov je poenostavljena in sledi logiki diatoničnih vrst; prave harmonike se med
        izdelovalci razlikujejo. Zvok nastaja sproti v brskalniku (Web Audio).
      </footer>
    </main>
  );
}
