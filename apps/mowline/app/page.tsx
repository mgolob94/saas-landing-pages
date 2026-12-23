import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "Forced onto their payment processor",
    body: "Our software was bought by a card processor. Now we have to use theirs, and the fees went up.",
    source: "Capterra reviews",
  },
  {
    title: "Three months trying to cancel",
    body: "I've been trying to cancel for three months and they're still charging $340 a month.",
    source: "Capterra reviews",
  },
  {
    title: "Quotes don't show up in the field",
    body: "The mobile app won't show the quote when the crew is standing on the property.",
    source: "Capterra reviews",
  },
  {
    title: "Software that wants to run everything",
    body: "Built my own dead-simple quoting tool, because the big apps try to run the whole company.",
    source: "r/lawncare",
  },
];

const steps = [
  {
    n: "1",
    title: "Add clients and properties",
    body: "Import from a spreadsheet or QuickBooks. Add lot size, gate codes, notes and photos per property.",
  },
  {
    n: "2",
    title: "Set recurring services",
    body: "Weekly mowing, monthly beds, seasonal cleanups. Mowline schedules every visit for the whole season.",
  },
  {
    n: "3",
    title: "Send crews the best route",
    body: "Daily routes in the crew app, with notes, before/after photos and check-off, even with weak signal.",
  },
  {
    n: "4",
    title: "Invoice and get paid",
    body: "Completed visits turn into invoices automatically. Clients pay through the processor you choose.",
  },
];

const features = [
  {
    title: "Your payment processor",
    body: "Stripe, Square or your bank's merchant account. We never force a processor or take a cut of payments.",
  },
  {
    title: "Seasonal contracts",
    body: "Fixed monthly plans or per-visit billing, with skips for rain weeks and drought handled in a tap.",
  },
  {
    title: "Crew app that works outside",
    body: "Big buttons, offline mode, quotes and notes visible on site. Built for gloves and sunlight.",
  },
  {
    title: "Quote to invoice",
    body: "Send a quote, get it accepted online, schedule the work, invoice when it's done. No double entry.",
  },
  {
    title: "QuickBooks sync that works",
    body: "Clients, invoices and payments synced both ways, with a clear log when anything needs attention.",
  },
  {
    title: "Cancel in one click",
    body: "Month to month. Leave whenever you like, and export every client, visit and invoice first.",
  },
];

const plans = [
  {
    name: "Solo",
    price: "€25",
    period: "/month",
    desc: "For owner-operators.",
    items: ["Up to 150 properties", "Recurring visits and routes", "Quotes and invoices"],
    highlight: false,
  },
  {
    name: "Crew",
    price: "€59",
    period: "/month",
    desc: "For teams up to 5.",
    items: ["Unlimited properties", "Crew app with offline mode", "QuickBooks sync", "Seasonal contracts"],
    highlight: true,
  },
  {
    name: "Company",
    price: "€119",
    period: "/month",
    desc: "For up to 15 people.",
    items: ["Everything in Crew", "Multiple crews and trucks", "Job costing per property"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Do I have to use your payment processor?",
    a: "No. Connect Stripe, Square or your existing merchant account. We charge only the flat monthly plan and never take a percentage of your payments.",
  },
  {
    q: "Is there a contract?",
    a: "No. Every plan is month to month, and you can cancel from settings in one click. Your data stays exportable after you leave.",
  },
  {
    q: "Can I move from my current software?",
    a: "Yes. Export clients, properties and recurring services as CSV and we'll import them, including your current season's schedule.",
  },
  {
    q: "Does the crew app work without signal?",
    a: "Yes. Routes, notes and quotes are stored on the phone, and photos and check-offs sync when the signal comes back.",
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
              ❦
            </span>
            Mowline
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
              For lawn care and landscaping crews
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Run your routes, not your software.{" "}
              <span className="text-brand-600">No lock-in.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Recurring visits, daily routes, quotes and invoices for teams of 1 to 15. Use your own payment
              processor, pay month to month, and cancel in one click.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Route preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Crew A · Tuesday</p>
                  <p className="text-2xl font-bold">14 stops · 5 h 40 min</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  Route optimised
                </span>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">1 · Weekly mow</p>
                    <p className="text-xs text-slate-500">Gate code in notes · 0.3 acre</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    Done · 2 photos
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">2 · Mow + edge</p>
                    <p className="text-xs text-slate-500">Seasonal plan · €120/mo</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">
                    In progress
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">3 · Quote: mulch beds</p>
                    <p className="text-xs text-slate-500">€680 · show client on site</p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                    Awaiting OK
                  </span>
                </li>
              </ul>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                🧾 9 visits invoiced automatically yesterday. Paid via your Stripe account.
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
            Lawn care owners describe the same problems with their field-service software, season after season.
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
          <h2 className="text-3xl font-bold tracking-tight">How Mowline works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Built for the way lawn care actually works</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Recurring work, tight routes and crews in the field. Nothing you don&apos;t need.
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
            Flat monthly price, no payment cut. Early-access businesses get the first 3 months free and free migration.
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
          <h2 className="text-3xl font-bold tracking-tight">Your clients. Your processor. Your data.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get 3 months free plus free migration when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Mowline. Software for lawn care and landscaping businesses.
      </footer>
    </main>
  );
}
