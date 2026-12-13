import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "The wrong item showed up",
    body: "Paid $1,200 on Black Friday, received a $350 model. The store keeps sending canned replies.",
    source: "r/personalfinance",
  },
  {
    title: "Deposit kept, no real reason",
    body: "Landlord withheld the deposit with photos that weren't even from my apartment.",
    source: "r/Renters",
  },
  {
    title: "A charge nobody recognises",
    body: "Mum has a $50/month charge on her card labelled with a cryptic name. No idea how to stop it.",
    source: "r/personalfinance",
  },
  {
    title: "“That's not what we sold you”",
    body: "The shop handed over the wrong order and now flatly denies it. Who do I even complain to?",
    source: "r/mildlyinfuriating",
  },
];

const steps = [
  {
    n: "1",
    title: "Tell us what happened",
    body: "Answer a few plain-language questions, or paste the order confirmation, lease or bank statement line.",
  },
  {
    n: "2",
    title: "Get your case file",
    body: "Rightback builds a timeline, lists the evidence you need (and what you're missing), and flags the deadlines that apply to you.",
  },
  {
    n: "3",
    title: "Send the right thing, in the right order",
    body: "Ready-to-send messages: first to the merchant or landlord, then a formal letter, then a chargeback or small-claims step if they ignore you.",
  },
  {
    n: "4",
    title: "We chase, you relax",
    body: "Reminders before each deadline and a suggested next move when a reply arrives, until the money is back.",
  },
];

const features = [
  {
    title: "Evidence checklist",
    body: "Photos, receipts, chat logs, delivery proof: know exactly what wins a dispute before you need it.",
  },
  {
    title: "Deadline tracker",
    body: "Chargeback windows, deposit-return deadlines and response periods, calculated from your dates.",
  },
  {
    title: "Escalation letters",
    body: "Polite first contact, firm formal demand, bank chargeback request. Written for your case, not a template dump.",
  },
  {
    title: "Charge decoder",
    body: "Paste a strange statement line and see who probably charged you and how to cancel it.",
  },
  {
    title: "One case, one place",
    body: "Every message, file and reply on a single timeline you can hand to your bank or a court.",
  },
  {
    title: "Works where you live",
    body: "Guidance adapted to your country's consumer and tenancy rules, starting with the US, UK and EU.",
  },
];

const plans = [
  {
    name: "Free",
    price: "€0",
    period: "",
    desc: "See if you have a case.",
    items: ["Case check for 1 dispute", "Evidence checklist", "Key deadlines"],
    highlight: false,
  },
  {
    name: "Per case",
    price: "€9",
    period: "one-off",
    desc: "Everything to win one dispute.",
    items: [
      "Full case file and timeline",
      "All escalation letters",
      "Chargeback request pack",
      "Deadline reminders",
    ],
    highlight: true,
  },
  {
    name: "Household",
    price: "€4",
    period: "/month",
    desc: "For families and frequent buyers.",
    items: ["Unlimited cases", "Charge decoder for the whole family", "Priority support"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Is this legal advice?",
    a: "No. Rightback is a guided self-help tool. It organises your evidence and drafts your messages; for complex or high-value cases we tell you when to talk to a lawyer or a consumer advice service.",
  },
  {
    q: "Do I have to connect my bank or email?",
    a: "No. You can paste or upload what's relevant to one case. Nothing is connected unless you choose to.",
  },
  {
    q: "What kinds of disputes does it cover?",
    a: "Wrong, damaged or missing online orders, withheld rental deposits, unrecognised or unwanted recurring charges, and services that were paid for but not delivered.",
  },
  {
    q: "What if I don't get my money back?",
    a: "On the per-case plan, if the merchant or landlord never responds and you followed every step, we refund the €9.",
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
              ↺
            </span>
            Rightback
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
              Your consumer-dispute co-pilot
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Wronged by a store, landlord or mystery charge?{" "}
              <span className="text-brand-600">Get your money back.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Rightback turns a frustrating dispute into a clear case: the evidence you need, the
              deadlines that matter, and ready-to-send messages that escalate until you&apos;re paid.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Case preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Case #1042</p>
                  <p className="font-semibold">Wrong TV delivered</p>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  Step 2 of 4
                </span>
              </div>
              <div className="mt-4 rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Amount at stake</p>
                <p className="text-2xl font-bold">$850.00</p>
              </div>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-[11px] text-white">✓</span>
                  Order confirmation and photos of the box label
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-[11px] text-white">✓</span>
                  First message to the retailer sent
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-brand-500" />
                  Formal demand letter <span className="text-slate-400">(ready to send)</span>
                </li>
                <li className="flex items-start gap-3 text-slate-400">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-slate-300" />
                  Chargeback request
                </li>
              </ul>
              <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                ⏰ Chargeback window closes in <strong>41 days</strong>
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
            Situations people describe again and again in online communities. Most give up because
            they don&apos;t know what to send, to whom, or by when.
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
          <h2 className="text-3xl font-bold tracking-tight">How Rightback works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="relative">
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
          <h2 className="text-3xl font-bold tracking-tight">Everything a dispute needs</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Banks and courts decide on evidence and timing. Rightback makes sure you have both.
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
            Pay only when you have a dispute. Early-access members get their first case free.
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
          <h2 className="text-3xl font-bold tracking-tight">Stop writing it off. Get it back.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get your first case free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Rightback. Not a law firm and not legal advice.
      </footer>
    </main>
  );
}
