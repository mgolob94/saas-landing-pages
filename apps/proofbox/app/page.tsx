import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "The receipt taped to the box",
    body: "Popular tip: tape the receipt to the box and write the return deadline on it. That's the system most of us have.",
    source: "r/LifeProTips",
  },
  {
    title: "Photograph every serial number",
    body: "Take photos of the serial numbers of your bike, laptop and TV now, before you need them for theft or a claim.",
    source: "r/LifeProTips",
  },
  {
    title: "Your card already extends warranties",
    body: "Many credit cards extend manufacturer warranties, but only if you can show the receipt and the original terms.",
    source: "r/LifeProTips",
  },
  {
    title: "Read the warranty before you claim",
    body: "A 'lifetime' mattress warranty claim was refused over a clause nobody remembered agreeing to.",
    source: "r/BuyItForLife",
  },
];

const steps = [
  {
    n: "1",
    title: "Connect your inbox (or forward)",
    body: "Link Gmail or Outlook with read-only access to order emails, or simply forward receipts to your private Proofbox address.",
  },
  {
    n: "2",
    title: "Purchases appear automatically",
    body: "Product, price, store, date and order number are extracted and grouped. Snap paper receipts with your phone.",
  },
  {
    n: "3",
    title: "Deadlines are tracked for you",
    body: "Return windows, manufacturer warranty, card-extended warranty and price-protection periods, calculated per item.",
  },
  {
    n: "4",
    title: "Claim in two taps",
    body: "When something breaks, Proofbox gives you the receipt, warranty terms, serial number and a pre-filled claim message.",
  },
];

const features = [
  {
    title: "Return-window alerts",
    body: "A nudge a few days before you can no longer send it back, so impulse buys don't become permanent.",
  },
  {
    title: "Warranty tracker",
    body: "Know what's still covered, by whom and until when, including the extra year many credit cards add.",
  },
  {
    title: "Home inventory",
    body: "Photos, serial numbers and values for everything you own, ready for insurance after a theft, fire or flood.",
  },
  {
    title: "Warranty fine print",
    body: "The key conditions of each warranty in plain language, so you don't void it by accident.",
  },
  {
    title: "Claim helper",
    body: "Pre-filled claim emails with proof attached, and a log of every reply until it's resolved.",
  },
  {
    title: "Private by design",
    body: "Read-only access, only to purchase emails. Your data is encrypted, never sold, and exportable any time.",
  },
];

const plans = [
  {
    name: "Free",
    price: "€0",
    period: "",
    desc: "Get organised.",
    items: ["Up to 50 purchases", "Forward-to-save email address", "Return-window alerts"],
    highlight: false,
  },
  {
    name: "Plus",
    price: "€3",
    period: "/month",
    desc: "Everything automatic.",
    items: [
      "Unlimited purchases",
      "Automatic inbox import",
      "Warranty and card-protection tracking",
      "Claim helper",
    ],
    highlight: true,
  },
  {
    name: "Household",
    price: "€49",
    period: "/year",
    desc: "For the whole home.",
    items: ["Up to 5 members and inboxes", "Full home inventory with photos", "Insurance-ready export"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Can Proofbox read all my email?",
    a: "No. We request the narrowest access the provider allows and only process messages that look like orders, receipts or shipping confirmations. You can also skip inbox access entirely and just forward receipts.",
  },
  {
    q: "How does it know the warranty length?",
    a: "From the product and brand, the store's return policy and your card's benefits. When something is uncertain, we show it as an estimate and link the source so you can check.",
  },
  {
    q: "What about paper receipts?",
    a: "Take a photo. Proofbox reads it, saves a clean copy and treats it like any other purchase. Faded thermal receipts are safe once they're captured.",
  },
  {
    q: "Which countries and stores are supported?",
    a: "Proofbox works with receipts from any store. Return-window and consumer-law defaults start with the US, UK and EU, including the EU's two-year legal guarantee.",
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
              ✓
            </span>
            Proofbox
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
              Receipts, warranties and returns on autopilot
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Never lose a receipt,{" "}
              <span className="text-brand-600">a warranty or a refund again.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Proofbox pulls every purchase from your inbox, tracks return windows and warranties, keeps
              serial numbers safe, and has the proof ready the moment something breaks.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Purchases preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Your purchases</p>
                  <p className="font-semibold">143 items · €8,920 covered</p>
                </div>
                <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
                  Auto-synced
                </span>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Running shoes</p>
                    <p className="text-xs text-slate-500">Bought 26 Nov · €129</p>
                  </div>
                  <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-semibold text-red-700">
                    Return closes in 3 days
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Laptop</p>
                    <p className="text-xs text-slate-500">S/N saved · €1,349</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    Warranty to Mar 2028
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Robot vacuum</p>
                    <p className="text-xs text-slate-500">Bought Feb 2025 · €399</p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                    +1 yr via your card
                  </span>
                </li>
              </ul>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                🧾 Vacuum stopped charging? Your claim is ready: receipt, S/N and terms attached.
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
            The most upvoted advice on keeping receipts and warranties is still tape, photos and good
            memory. There should be a better way.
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
          <h2 className="text-3xl font-bold tracking-tight">How Proofbox works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Your purchases, finally organised</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Money is lost not because coverage doesn't exist, but because the proof can't be found in time.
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
            One rescued warranty claim pays for years. Early-access members get 6 months of Plus free.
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
          <h2 className="text-3xl font-bold tracking-tight">Keep the proof. Get what you paid for.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get 6 months of Plus free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Proofbox. Warranty details are guidance; the manufacturer&apos;s terms always apply.
      </footer>
    </main>
  );
}
