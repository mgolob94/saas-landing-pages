import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "Locked into a contract I never agreed to",
    body: "Found out we were on an annual contract only when we tried to cancel. There was no way out.",
    source: "App Store reviews",
  },
  {
    title: "$300 a month for a calendar",
    body: "For a small studio we pay hundreds a month and mostly use it as a booking calendar.",
    source: "App Store reviews",
  },
  {
    title: "Updates break the basics",
    body: "After the latest update I can't edit appointments properly from my phone anymore.",
    source: "App Store reviews",
  },
  {
    title: "No support when it matters",
    body: "Class is in ten minutes, check-in isn't working, and there's nobody to talk to.",
    source: "App Store reviews",
  },
];

const steps = [
  {
    n: "1",
    title: "Set up your schedule",
    body: "Add classes, instructors, rooms and capacity. Import clients and memberships from your current system with a CSV.",
  },
  {
    n: "2",
    title: "Sell passes and memberships",
    body: "Drop-ins, class packs, unlimited monthly and intro offers, paid online with automatic renewals.",
  },
  {
    n: "3",
    title: "Clients book from their phone",
    body: "A clean booking page and app-free mobile experience, with waitlists and late-cancel rules applied automatically.",
  },
  {
    n: "4",
    title: "Run the studio from your phone",
    body: "Check clients in, edit classes, add notes and see today's numbers from anywhere, even with weak signal.",
  },
];

const features = [
  {
    title: "Month to month, always",
    body: "No annual contracts, no cancellation fees. Leave whenever you like and take every byte of your data with you.",
  },
  {
    title: "Memberships that renew themselves",
    body: "Recurring billing, failed-payment retries and freeze options, without chasing anyone.",
  },
  {
    title: "Waitlists and late-cancel rules",
    body: "Spots fill automatically from the waitlist, and your no-show policy is enforced fairly and consistently.",
  },
  {
    title: "Mobile-first for owners",
    body: "Client notes, check-in and schedule edits that work properly on your phone between classes.",
  },
  {
    title: "Instructor pay made easy",
    body: "Per-class or per-head pay rates calculated automatically, with an export for payroll.",
  },
  {
    title: "Humans on support",
    body: "A real person replies within hours, with priority help during class times.",
  },
];

const plans = [
  {
    name: "Solo",
    price: "€19",
    period: "/month",
    desc: "For one instructor.",
    items: ["Unlimited clients and classes", "Passes and memberships", "Online booking page"],
    highlight: false,
  },
  {
    name: "Studio",
    price: "€49",
    period: "/month",
    desc: "For up to 5 instructors.",
    items: ["Everything in Solo", "Waitlists and late-cancel fees", "Instructor pay reports", "Mobile check-in"],
    highlight: true,
  },
  {
    name: "Studio+",
    price: "€89",
    period: "/month",
    desc: "For multiple rooms or locations.",
    items: ["Up to 15 instructors", "Multiple rooms and locations", "Priority support"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Is there really no contract?",
    a: "Yes. Every plan is month to month. Cancel from your settings in two clicks, with no fees and no phone call.",
  },
  {
    q: "Can I move from my current booking system?",
    a: "Yes. Export clients, memberships and upcoming bookings as CSV and we'll import them for you, including active class packs.",
  },
  {
    q: "What do payments cost?",
    a: "Card payments go through Stripe at its standard rate, passed through without markup. We earn only from your flat monthly plan.",
  },
  {
    q: "Do my clients need an app?",
    a: "No. They book on a fast mobile web page, and can add it to their home screen if they like.",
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
              ◎
            </span>
            Studiolo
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
              For yoga, pilates and fitness studios
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Studio software{" "}
              <span className="text-brand-600">without the lock-in.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Class booking, passes and memberships for studios with up to 5 instructors. Month to month,
              a fair flat price, a mobile app that works, and real people on support.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Schedule preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Today</p>
                  <p className="text-2xl font-bold">4 classes · 52 booked</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  No contract
                </span>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">07:00 · Vinyasa Flow</p>
                    <p className="text-xs text-slate-500">Maja · 14/16 booked</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">
                    12 checked in
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">12:15 · Reformer Pilates</p>
                    <p className="text-xs text-slate-500">Tina · 8/8 booked</p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                    3 on waitlist
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">18:30 · Strength &amp; Mobility</p>
                    <p className="text-xs text-slate-500">Luka · 18/20 booked</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    2 spots left
                  </span>
                </li>
              </ul>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                🔁 23 memberships renewed this month. 1 failed payment retried successfully.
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
            Small studio owners describe the same frustrations with the biggest booking platform again and again.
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
          <h2 className="text-3xl font-bold tracking-tight">How Studiolo works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Built for small studios</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            You teach. Studiolo handles bookings, renewals and the admin in between.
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
            No setup fees, no contracts. Early-access studios get 3 months free and free migration.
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
          <h2 className="text-3xl font-bold tracking-tight">Your studio. Your clients. No lock-in.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get 3 months free plus free migration when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Studiolo. Booking software for small studios.
      </footer>
    </main>
  );
}
