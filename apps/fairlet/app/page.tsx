import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "Account suspended, no reason given",
    body: "My landlord account was suspended out of nowhere, with rent payments in the middle of processing.",
    source: "App Store reviews",
  },
  {
    title: "Tenants paying hidden fees",
    body: "My tenants were charged 'convenience fees' adding up to thousands just to pay rent through the app.",
    source: "App Store reviews",
  },
  {
    title: "Upsell after upsell",
    body: "Every screen pushes a paid add-on, and cancelling the subscription simply doesn't work.",
    source: "App Store reviews",
  },
  {
    title: "Just want fillable forms",
    body: "I'm looking for streamlined application and leasing software, or at least digitally fillable forms.",
    source: "r/Landlord",
  },
];

const steps = [
  {
    n: "1",
    title: "Add your units",
    body: "Address, rent, deposit and lease dates. Import from a spreadsheet if you already track them.",
  },
  {
    n: "2",
    title: "Sign the lease online",
    body: "Start from a state- or country-specific template, edit it, and collect e-signatures from every tenant.",
  },
  {
    n: "3",
    title: "Collect rent the fair way",
    body: "Free bank transfers for tenants, automatic reminders and receipts, and late fees only if you turn them on.",
  },
  {
    n: "4",
    title: "Document everything",
    body: "Guided move-in and move-out photo reports, plus a maintenance log, so deposit decisions are clear for both sides.",
  },
];

const features = [
  {
    title: "No hidden tenant fees",
    body: "Tenants pay rent by bank transfer for free. Card payments show the processor's cost up front, with no markup.",
  },
  {
    title: "Move-in / move-out reports",
    body: "Room-by-room photos with timestamps that both landlord and tenant sign. The end of 'that damage was already there'.",
  },
  {
    title: "Maintenance that gets done",
    body: "Tenants submit requests with photos. You assign, track and close them, with a full history per unit.",
  },
  {
    title: "Leases and notices",
    body: "Templates for leases, renewals and common notices, with e-signatures and a record of when each was delivered.",
  },
  {
    title: "Income and expenses",
    body: "Rent, repairs and bills per property, with a year-end export ready for your accountant.",
  },
  {
    title: "Your data, your account",
    body: "No surprise suspensions. Clear terms, a human to talk to, and a full export of your data any time.",
  },
];

const plans = [
  {
    name: "One unit",
    price: "€0",
    period: "",
    desc: "For accidental landlords.",
    items: ["1 unit", "Rent tracking and reminders", "Move-in / move-out report"],
    highlight: false,
  },
  {
    name: "Landlord",
    price: "€12",
    period: "/month",
    desc: "For 2 to 10 units.",
    items: ["Up to 10 units", "Online leases and e-signatures", "Maintenance requests", "Income and expense export"],
    highlight: true,
  },
  {
    name: "Portfolio",
    price: "€29",
    period: "/month",
    desc: "For growing portfolios.",
    items: ["Unlimited units", "Co-owner and manager access", "Priority support"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Do tenants pay anything?",
    a: "No. Tenants use Fairlet for free and can pay rent by bank transfer at no cost. If a tenant chooses to pay by card, the card processor's fee is shown before they pay, with nothing added by us.",
  },
  {
    q: "Are the lease templates legally valid?",
    a: "Templates are based on publicly available forms and common practice for each region, but they're a starting point, not legal advice. For anything unusual, have a local lawyer review your lease.",
  },
  {
    q: "Why do move-in and move-out reports matter?",
    a: "Most deposit disputes come down to what condition the unit was in. Timestamped photos that both sides sign make the outcome clear and fair.",
  },
  {
    q: "Can I switch from another app?",
    a: "Yes. Export your tenants, leases and payment history as CSV and import them. We'll help with the move.",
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
              ⌂
            </span>
            Fairlet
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
              For landlords with 1 to 10 units
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Property software that&apos;s{" "}
              <span className="text-brand-600">fair to you and your tenants.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Leases, rent collection, maintenance and move-in/move-out photo reports in one simple app.
              One flat price, no hidden fees for tenants, and no surprise account suspensions.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Portfolio preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">December rent</p>
                  <p className="text-2xl font-bold">€5,400 of €6,250</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  €0 tenant fees
                </span>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Flat 2A · Maple St</p>
                    <p className="text-xs text-slate-500">€1,250 · paid 1 Dec</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    Paid
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">House · Oak Lane</p>
                    <p className="text-xs text-slate-500">€850 · due 5 Dec</p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                    Reminder sent
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Flat 1B · Maple St</p>
                    <p className="text-xs text-slate-500">Leaking tap · reported with 2 photos</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">
                    Plumber booked
                  </span>
                </li>
              </ul>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                📸 Move-out report for Flat 3C signed by both sides. Deposit decision ready.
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
            Small landlords and their tenants describe the same frustrations with today&apos;s rental apps.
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
          <h2 className="text-3xl font-bold tracking-tight">How Fairlet works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Everything a small landlord needs</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Built for people who own a few units, not for property-management companies.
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
            Free for one unit, flat price after that. Early-access landlords get 3 months free.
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
          <h2 className="text-3xl font-bold tracking-tight">Good records make good tenancies.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get 3 months of Landlord free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Fairlet. Templates are not legal advice.
      </footer>
    </main>
  );
}
