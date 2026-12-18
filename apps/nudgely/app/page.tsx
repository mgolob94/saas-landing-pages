import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "The quote that went quiet",
    body: "Clients ask for a quote, I send it, and they disappear. I keep a manual list to follow up, but on busy weeks it never happens.",
    source: "Jobber community",
  },
  {
    title: "Did they even open the invoice?",
    body: "I email a PDF invoice, have no idea if it was opened, and three weeks later I'm writing 'just bumping this to the top'.",
    source: "r/smallbusiness",
  },
  {
    title: "When do I chase without being rude?",
    body: "A client's invoice is past due and I don't know how or when to bring it up without hurting the relationship.",
    source: "r/smallbusiness",
  },
  {
    title: "Slow replies lose jobs",
    body: "In pressure washing, whoever follows up first usually wins the job. Most of us are on a roof when the lead comes in.",
    source: "r/sweatystartup",
  },
];

const steps = [
  {
    n: "1",
    title: "Send quotes and invoices as usual",
    body: "Keep your current tool, or just BCC your Nudgely address. Every quote and invoice is picked up automatically.",
  },
  {
    n: "2",
    title: "Pick a follow-up rhythm",
    body: "Start with a proven default (2 days, 1 week, 2 weeks) or set your own. Different rhythms for quotes and invoices.",
  },
  {
    n: "3",
    title: "Nudgely follows up for you",
    body: "Friendly messages by email and SMS, written in your tone, with a one-tap link to accept the quote or pay the invoice.",
  },
  {
    n: "4",
    title: "It stops the moment they reply",
    body: "Accepted, paid or answered? Follow-ups stop on their own and you get a notification. No awkward double messages.",
  },
];

const features = [
  {
    title: "Quote follow-ups",
    body: "Turn 'I'll think about it' into booked jobs with timely, polite reminders that don't sound automated.",
  },
  {
    title: "Overdue invoice chasing",
    body: "Escalating reminders from friendly to firm, with late-fee wording only if you switch it on.",
  },
  {
    title: "Opened and viewed tracking",
    body: "See when a client opened your quote or invoice, so you know who's actually considering it.",
  },
  {
    title: "Pay or accept by link",
    body: "Every reminder includes a link to accept the quote or pay by card, so saying yes takes seconds.",
  },
  {
    title: "Works with your tools",
    body: "BCC from any email, or connect QuickBooks, Xero, Stripe and Jobber. No need to switch software.",
  },
  {
    title: "Money-at-risk dashboard",
    body: "One screen with open quotes and unpaid invoices, sorted by value and age, so you know who to call first.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "€0",
    period: "",
    desc: "Try it on your next jobs.",
    items: ["10 tracked quotes or invoices per month", "Email follow-ups", "Opened tracking"],
    highlight: false,
  },
  {
    name: "Solo",
    price: "€19",
    period: "/month",
    desc: "For owner-operators.",
    items: [
      "Unlimited quotes and invoices",
      "Email and SMS follow-ups",
      "Pay and accept links",
      "Money-at-risk dashboard",
    ],
    highlight: true,
  },
  {
    name: "Crew",
    price: "€39",
    period: "/month",
    desc: "For teams up to 5.",
    items: ["Everything in Solo", "Integrations with QuickBooks, Xero, Jobber", "Team inbox and reporting"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Do I have to switch from my current software?",
    a: "No. Nudgely works next to whatever you use today. Most people start by BCC-ing their Nudgely address on quotes and invoices, then connect their accounting tool later.",
  },
  {
    q: "Won't automatic reminders annoy my clients?",
    a: "Reminders are short, polite and written in your tone. They stop as soon as the client replies, accepts or pays, and you can pause them for any client at any time.",
  },
  {
    q: "How is this different from reminders in Jobber or QuickBooks?",
    a: "Some tools include reminders only on their higher plans, and usually only for invoices. Nudgely covers quotes and invoices, by email and SMS, and works across tools for a fraction of the price.",
  },
  {
    q: "Is my client data safe?",
    a: "Client data is encrypted, used only to send your reminders, and never sold or shared. You can export or delete everything at any time.",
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
              ↻
            </span>
            Nudgely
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
              For trades and home-service businesses
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Win more quotes. Get paid faster.{" "}
              <span className="text-brand-600">Without chasing anyone.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Nudgely follows up on every quote and overdue invoice by email and SMS, on a rhythm you
              choose, and stops the moment the client replies or pays.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Dashboard preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Money at risk</p>
                  <p className="text-2xl font-bold">€7,840</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  €2,150 recovered this month
                </span>
              </div>

              <ul className="mt-4 divide-y divide-slate-100 text-sm">
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Quote · Deck cleaning</p>
                    <p className="text-xs text-slate-500">€1,200 · opened twice</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-700">
                    Follow-up 2 of 3 tomorrow
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Invoice #1043</p>
                    <p className="text-xs text-slate-500">€640 · 12 days overdue</p>
                  </div>
                  <span className="rounded-full bg-red-50 px-2 py-1 text-xs font-semibold text-red-700">
                    SMS sent today
                  </span>
                </li>
                <li className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">Quote · Bathroom refit</p>
                    <p className="text-xs text-slate-500">€4,800</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    Accepted ✓ follow-ups stopped
                  </span>
                </li>
              </ul>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                💬 &ldquo;Hi Sam, just checking you got the quote for the deck. Happy to answer any questions!&rdquo;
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
            Small service businesses lose jobs and wait weeks for money simply because nobody had time
            to follow up.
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
          <h2 className="text-3xl font-bold tracking-tight">How Nudgely works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Follow-up that runs itself</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            You're on the job all day. Nudgely does the paperwork chasing in the background.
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
            One extra booked job pays for a year. Early-access businesses get 3 months of Solo free.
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
          <h2 className="text-3xl font-bold tracking-tight">Stop leaving money in your outbox.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get 3 months of Solo free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Nudgely. Built for small service businesses.
      </footer>
    </main>
  );
}
