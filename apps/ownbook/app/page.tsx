import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "Charged for my own client",
    body: "A regular I brought in myself booked through the app's marketplace, and I paid a 'new client' commission on her.",
    source: "App Store reviews",
  },
  {
    title: "Ads for other salons",
    body: "The booking app sent my clients promotions for competing salons nearby. My own client list, used against me.",
    source: "App Store reviews",
  },
  {
    title: "Payouts held for days",
    body: "Money from appointments held for five days, and support is a bot that never answers the actual question.",
    source: "App Store reviews",
  },
  {
    title: "Another price rise",
    body: "The subscription went up again this year. Every year it costs more and does less for a one-chair business.",
    source: "App Store reviews",
  },
];

const steps = [
  {
    n: "1",
    title: "Set up in 10 minutes",
    body: "Add your services, prices and hours. Import your client list from your current app with one CSV.",
  },
  {
    n: "2",
    title: "Share your booking link",
    body: "Put it in your Instagram bio, Google profile and text messages. Clients book in three taps, no app download.",
  },
  {
    n: "3",
    title: "Deposits and reminders run themselves",
    body: "Take a deposit on booking, send SMS reminders, and let clients reschedule within your rules.",
  },
  {
    n: "4",
    title: "Get paid on time",
    body: "Payouts go straight to your bank through Stripe on its normal schedule. We never hold your money.",
  },
];

const features = [
  {
    title: "Zero commission, ever",
    body: "No 'new client' fees, no marketplace cut. One flat monthly price, whether you take 20 bookings or 400.",
  },
  {
    title: "Your clients stay yours",
    body: "No marketplace, no competitor promotions. Export your full client list and history whenever you like.",
  },
  {
    title: "No-show protection",
    body: "Deposits or card-on-file with your own cancellation policy, applied automatically.",
  },
  {
    title: "SMS reminders included",
    body: "Reminders and rebooking nudges included in the price, not sold as an add-on bundle.",
  },
  {
    title: "Rebook prompts",
    body: "Automatic 'time for your next cut?' messages based on each service's usual interval.",
  },
  {
    title: "A real human on support",
    body: "Reply from a person, by chat or email, within one business day. Built for solo pros, not chains.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "€0",
    period: "",
    desc: "For trying it out.",
    items: ["Up to 30 bookings per month", "Booking link and calendar", "Email reminders"],
    highlight: false,
  },
  {
    name: "Solo",
    price: "€15",
    period: "/month",
    desc: "For one chair.",
    items: ["Unlimited bookings", "Deposits and no-show fees", "SMS reminders included", "Rebook prompts"],
    highlight: true,
  },
  {
    name: "Studio",
    price: "€35",
    period: "/month",
    desc: "For up to 5 pros.",
    items: ["Everything in Solo", "Separate calendars per pro", "Shared client list with permissions"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "How do you make money without commissions?",
    a: "From the flat monthly subscription only. Card payments go through Stripe at its standard processing rate, which we pass through without a markup.",
  },
  {
    q: "Can I move my clients from my current app?",
    a: "Yes. Export a CSV from your current booking app and import it. We'll help you do it, and future appointments can be re-created in a few clicks.",
  },
  {
    q: "Do my clients need to download an app?",
    a: "No. They book on a simple web page from your Instagram bio, Google profile or a text message link.",
  },
  {
    q: "Will you show my clients other businesses?",
    a: "Never. There is no marketplace. Your booking page shows only you.",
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
              ✂
            </span>
            Ownbook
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
              For independent stylists, barbers and beauty pros
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Your clients. Your bookings.{" "}
              <span className="text-brand-600">Zero commission.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Online booking, deposits and reminders for one flat monthly price. No new-client fees, no
              marketplace sending your clients to competitors, and payouts that arrive on time.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Booking preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">This month</p>
                  <p className="text-2xl font-bold">€4,320 booked</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  €0 in commissions
                </span>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">10:00 · Balayage</p>
                    <p className="text-xs text-slate-500">Ana · €30 deposit paid</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">
                    Reminder sent
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">13:30 · Cut &amp; style</p>
                    <p className="text-xs text-slate-500">New client from Instagram</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    No new-client fee
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">16:00 · Beard trim</p>
                    <p className="text-xs text-slate-500">Marko · 6 weeks since last visit</p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                    Rebooked by prompt
                  </span>
                </li>
              </ul>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                💸 Payout of €1,180 sent to your bank today.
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
            Independent beauty pros keep describing the same problems with the big booking platforms.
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
          <h2 className="text-3xl font-bold tracking-tight">How Ownbook works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Everything a solo pro needs, nothing that works against you</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            The big platforms grow by taking a cut of your clients. Ownbook grows only if you do.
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
            Usually less than one commission fee per month. Early-access pros get 3 months of Solo free.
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
          <h2 className="text-3xl font-bold tracking-tight">Keep every euro you earn.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get 3 months of Solo free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Ownbook. Booking software for independent beauty pros.
      </footer>
    </main>
  );
}
