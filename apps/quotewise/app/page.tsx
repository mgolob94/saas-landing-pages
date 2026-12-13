import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "Is $12,000 for a front door normal?",
    body: "Got one quote for a new entry door and it's almost twelve grand. No idea if that's fair or a rip-off.",
    source: "r/HomeImprovement",
  },
  {
    title: "$750 to replace a hose spigot",
    body: "The plumber quoted $750 for an outdoor tap. Is this reasonable or should I walk away?",
    source: "r/HomeImprovement",
  },
  {
    title: "Half paid up front, then gone",
    body: "Contractor took a 50% deposit, tore out the bathroom and hasn't shown up for nine days.",
    source: "r/HomeImprovement",
  },
  {
    title: "Work done without approval",
    body: "They did extra work I never agreed to and now they're demanding payment for it.",
    source: "r/HomeImprovement",
  },
];

const steps = [
  {
    n: "1",
    title: "Upload the quote",
    body: "Snap a photo or drop in the PDF. Add your postcode and a few details about the job.",
  },
  {
    n: "2",
    title: "See it line by line",
    body: "Labour, materials, markup and vague catch-all lines, separated and explained in plain language.",
  },
  {
    n: "3",
    title: "Compare with a fair range",
    body: "Each line is checked against typical local price ranges, so you can see exactly what looks high.",
  },
  {
    n: "4",
    title: "Negotiate and sign safely",
    body: "Get the questions to ask, a fair payment schedule and the contract terms that protect you.",
  },
];

const features = [
  {
    title: "Fair price range",
    body: "Low, typical and high prices for your job in your area, not a national average that means nothing.",
  },
  {
    title: "Red-flag scanner",
    body: "Large upfront deposits, missing permits, vague scope, no warranty, cash-only: flagged before you sign.",
  },
  {
    title: "Side-by-side quotes",
    body: "Three quotes in three different formats, normalised into one comparison so you compare like with like.",
  },
  {
    title: "Questions to ask",
    body: "A short, specific list for each contractor, generated from what their quote leaves out.",
  },
  {
    title: "Payment milestones",
    body: "A suggested schedule that ties payments to finished work, so you're never far ahead of the job.",
  },
  {
    title: "Change-order log",
    body: "Record every extra the contractor proposes, with your written approval, so surprise invoices can't stick.",
  },
];

const plans = [
  {
    name: "Quick check",
    price: "€0",
    period: "",
    desc: "One quote, top-line verdict.",
    items: ["Overall fair / high / low verdict", "Top 3 red flags", "Basic questions to ask"],
    highlight: false,
  },
  {
    name: "Project",
    price: "€19",
    period: "per project",
    desc: "Everything for one job.",
    items: [
      "Unlimited quotes for one project",
      "Line-by-line breakdown and price ranges",
      "Side-by-side comparison",
      "Payment schedule and contract checklist",
    ],
    highlight: true,
  },
  {
    name: "Renovation",
    price: "€49",
    period: "per year",
    desc: "For bigger renovations and landlords.",
    items: ["Unlimited projects", "Change-order log", "Priority checks within 24 h"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Where do the price ranges come from?",
    a: "From published cost guides, supplier prices and anonymised quotes that users choose to share. Every range shows how much data it's based on, so you know how confident to be.",
  },
  {
    q: "Will the contractor know I used Quotewise?",
    a: "No. Nothing is sent to the contractor. You get a private report and decide what to ask or negotiate.",
  },
  {
    q: "Which jobs does it cover?",
    a: "At launch: bathrooms, kitchens, roofing, windows and doors, heating, plumbing and electrical work, plus common repairs. More trades follow based on what early users upload.",
  },
  {
    q: "Is this a replacement for a surveyor or lawyer?",
    a: "No. Quotewise helps you understand and compare quotes. For structural work or disputes over large sums, we'll tell you when a professional inspection or legal advice is worth it.",
  },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2 font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 text-white">
              ≈
            </span>
            Quotewise
          </a>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#how" className="hover:text-ink">How it works</a>
            <a href="#features" className="hover:text-ink">Features</a>
            <a href="#pricing" className="hover:text-ink">Pricing</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
          </nav>
          <a
            href="#join"
            className="rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Early access
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-brand-50 to-white" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 md:grid-cols-2 md:pt-24">
          <div>
            <p className="inline-flex rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-700">
              For homeowners and renters hiring a pro
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Is this contractor quote fair?{" "}
              <span className="text-brand-600">Know before you sign.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Upload any home-improvement quote. Quotewise breaks it down line by line, compares it
              with fair local prices, flags the risky bits and tells you exactly what to ask.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Report preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Quote check</p>
                  <p className="font-semibold">Bathroom remodel, 6 m²</p>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  18% above typical
                </span>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Low €9.8k</span>
                  <span>Typical €12.4k</span>
                  <span>High €15.1k</span>
                </div>
                <div className="relative mt-2 h-2 rounded-full bg-gradient-to-r from-emerald-300 via-amber-300 to-red-300">
                  <span
                    className="absolute -top-1 h-4 w-1.5 rounded-full bg-ink"
                    style={{ left: "72%" }}
                    aria-hidden
                  />
                </div>
                <p className="mt-2 text-sm">
                  Your quote: <strong>€14,650</strong>
                </p>
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex justify-between gap-3">
                  <span>Tiling labour</span>
                  <span className="font-medium text-emerald-700">fair</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>&ldquo;Miscellaneous materials&rdquo;</span>
                  <span className="font-medium text-amber-700">vague, ask for detail</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Waste removal</span>
                  <span className="font-medium text-red-600">2.1× typical</span>
                </li>
              </ul>

              <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                ⚠ 50% payment requested up front. Typical is 10–30%.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="border-y border-slate-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">Sound familiar?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Homeowners ask strangers online every day whether a quote is reasonable. Most never get a
            clear answer before they have to decide.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {situations.map((s) => (
              <figure key={s.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
                <p className="font-semibold">{s.title}</p>
                <blockquote className="mt-2 flex-1 text-sm text-slate-600">{s.body}</blockquote>
                <figcaption className="mt-4 text-xs text-slate-400">Paraphrased from {s.source}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">How Quotewise works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n}>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-600 font-bold text-white">
                  {s.n}
                </span>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20 bg-ink py-20 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">Hire with confidence</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Most bad renovation stories start with a quote nobody questioned. Quotewise questions it
            for you.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold text-brand-100">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">Simple pricing</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-600">
            A fraction of what one overpriced line item costs you. Early-access members get their
            first project free.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-3xl border p-7 ${
                  p.highlight
                    ? "border-brand-500 shadow-xl shadow-brand-100 ring-1 ring-brand-500"
                    : "border-slate-200"
                }`}
              >
                {p.highlight && (
                  <span className="mb-3 w-fit rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{p.desc}</p>
                <p className="mt-5">
                  <span className="text-4xl font-extrabold">{p.price}</span>
                  {p.period && <span className="ml-1 text-slate-500">{p.period}</span>}
                </p>
                <ul className="mt-6 flex-1 space-y-2 text-sm text-slate-700">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-brand-600">✓</span>
                      {i}
                    </li>
                  ))}
                </ul>
                <a
                  href="#join"
                  className={`mt-8 rounded-xl px-4 py-3 text-center font-semibold ${
                    p.highlight
                      ? "bg-brand-600 text-white hover:bg-brand-700"
                      : "border border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  Join the waitlist
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 border-t border-slate-100 bg-slate-50 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">Questions</h2>
          <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {f.q}
                  <span className="ml-4 text-slate-400 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">Don&apos;t sign a quote you can&apos;t read.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get your first project checked free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Quotewise. Price ranges are estimates, not professional valuations.
      </footer>
    </main>
  );
}
