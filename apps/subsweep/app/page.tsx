import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "It missed half my subscriptions",
    body: "The app didn't find my streaming services or my second music account, but showed some transactions twice.",
    source: "App Store reviews",
  },
  {
    title: "An anti-subscription app that's a subscription",
    body: "I signed up to cut subscriptions and ended up with another one, because every useful feature needs premium.",
    source: "App Store reviews",
  },
  {
    title: "It doesn't actually cancel anything",
    body: "It tells me what I'm paying for, but I still have to figure out how to cancel each one myself.",
    source: "App Store reviews",
  },
  {
    title: "A charge nobody recognises",
    body: "A cryptic monthly charge on an elderly parent's card, and no idea which company it is or how to stop it.",
    source: "r/personalfinance",
  },
];

const steps = [
  {
    n: "1",
    title: "Upload a statement",
    body: "Drop in a PDF or CSV from your bank or card. No bank login, no connection, nothing stored that you don't approve.",
  },
  {
    n: "2",
    title: "See every recurring charge",
    body: "Cryptic merchant names are decoded into real companies, grouped by service, with the yearly total for each.",
  },
  {
    n: "3",
    title: "Confirm what you keep",
    body: "Mark each one keep, cancel or check later. You stay in control, nothing happens automatically.",
  },
  {
    n: "4",
    title: "Cancel in minutes",
    body: "Direct cancel links and step-by-step guides for each service, plus a ready-to-send message when there's no button.",
  },
];

const features = [
  {
    title: "No bank connection",
    body: "Works from a statement you upload. Your banking login never leaves your hands.",
  },
  {
    title: "Charge decoder",
    body: "Turns 'PAYPAL *XYZ 4029357733' into the real company, what it is and how to stop it.",
  },
  {
    title: "Cancel guides",
    body: "Up-to-date steps and direct links for hundreds of services, including the ones that hide the button.",
  },
  {
    title: "Trial reminders",
    body: "Add a free trial in seconds and get a reminder two days before it turns into a charge.",
  },
  {
    title: "Yearly cost view",
    body: "See subscriptions as yearly totals. €9.99 a month is easier to ignore than €120 a year.",
  },
  {
    title: "Family check",
    body: "Help a parent or partner review their statement, with a clear list you can go through together.",
  },
];

const plans = [
  {
    name: "Free scan",
    price: "€0",
    period: "",
    desc: "See what you're paying for.",
    items: ["1 statement scan", "Recurring charges list", "Yearly total"],
    highlight: false,
  },
  {
    name: "Clean sweep",
    price: "€9",
    period: "one-time",
    desc: "Everything to cut the waste.",
    items: ["Unlimited scans for 12 months", "Charge decoder", "Cancel guides and messages", "Trial reminders"],
    highlight: true,
  },
  {
    name: "Family",
    price: "€19",
    period: "one-time",
    desc: "For up to 4 people.",
    items: ["Everything in Clean sweep", "Separate lists per person", "Shared review for parents"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Why no bank connection?",
    a: "Many people don't want to hand their bank login to a third party, and connections often miss or duplicate charges. A statement upload is simpler, safer and works with any bank in any country.",
  },
  {
    q: "Is it really a one-time payment?",
    a: "Yes. Pay once and use it for 12 months. We don't believe a tool for cutting subscriptions should be one.",
  },
  {
    q: "Will you cancel subscriptions for me?",
    a: "We give you the fastest way to cancel each one yourself: direct links, steps and pre-written messages. You stay in control of your accounts.",
  },
  {
    q: "What happens to my statement?",
    a: "It's processed to find recurring charges, and deleted after the scan unless you choose to keep it. We never sell or share your data.",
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
              €
            </span>
            Subsweep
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
              No bank login. No subscription.
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Find every subscription.{" "}
              <span className="text-brand-600">Cancel the ones you don&apos;t need.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Upload a bank or card statement and Subsweep finds every recurring charge, decodes the cryptic
              ones and walks you through cancelling. Pay once, keep your bank login to yourself.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Scan preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Statement scan · 3 months</p>
                  <p className="text-2xl font-bold">14 subscriptions · €1,086/yr</p>
                </div>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Streaming service #2</p>
                    <p className="text-xs text-slate-500">€13.99/mo · not used in 90 days?</p>
                  </div>
                  <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-semibold text-red-700">
                    Cancel · €168/yr
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">&ldquo;PAYPAL *CLDSTR&rdquo;</p>
                    <p className="text-xs text-slate-500">Decoded: cloud storage plan</p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">
                    Check later
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Music · Family plan</p>
                    <p className="text-xs text-slate-500">€17.99/mo</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    Keep
                  </span>
                </li>
              </ul>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                ✂ 4 cancellations ready. You&apos;ll save €412 a year.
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
            People keep paying for subscriptions they forgot, and the apps meant to help often make it worse.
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
          <h2 className="text-3xl font-bold tracking-tight">How Subsweep works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Everything to stop paying for nothing</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Built around one idea: a tool for cutting subscriptions shouldn&apos;t be another subscription.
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
            Cancel one forgotten subscription and it has paid for itself. Early-access members get Clean sweep free.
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
          <h2 className="text-3xl font-bold tracking-tight">Stop paying for things you don&apos;t use.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get Clean sweep free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Subsweep. Not affiliated with any bank or subscription service.
      </footer>
    </main>
  );
}
