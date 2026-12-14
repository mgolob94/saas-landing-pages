import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "Paying because a judge said so",
    body: "We have to use the app by court order, and now it's no longer free. It feels predatory.",
    source: "App Store reviews",
  },
  {
    title: "Notifications never arrive",
    body: "Messages about pick-up changes don't show up until hours later, and then it's my fault for not answering.",
    source: "App Store reviews",
  },
  {
    title: "Locked out before a video call",
    body: "The app lost my subscription right before my scheduled video call with my child.",
    source: "App Store reviews",
  },
  {
    title: "Is there a free one?",
    body: "Is there a free co-parenting app out there? We just need something simple that both of us can use.",
    source: "Mumsnet",
  },
];

const steps = [
  {
    n: "1",
    title: "Invite your co-parent",
    body: "Each parent gets their own account. Nothing is shared until both of you have joined.",
  },
  {
    n: "2",
    title: "Talk about the kids, calmly",
    body: "Messages, schedule changes and requests in one place, with an optional tone check before you hit send.",
  },
  {
    n: "3",
    title: "Share the schedule and costs",
    body: "Parenting-time calendar, swap requests, and shared expenses with receipts and reimbursements.",
  },
  {
    n: "4",
    title: "Export when you need to",
    body: "A tamper-evident PDF of messages, calendar and payments, ready for your lawyer, mediator or the court.",
  },
];

const features = [
  {
    title: "Tamper-evident record",
    body: "Messages can't be edited or deleted. Every entry is time-stamped and shows when it was read.",
  },
  {
    title: "Notifications you can trust",
    body: "Push, email and SMS fallback, with a delivery log, so nobody can claim they never saw it.",
  },
  {
    title: "Search that works",
    body: "Find any message, swap or expense by date, child or keyword in seconds, across years of history.",
  },
  {
    title: "Tone check",
    body: "An optional nudge when a message might escalate, with a calmer rewrite you can accept or ignore.",
  },
  {
    title: "Shared expenses",
    body: "Log costs, attach receipts, split by your agreed ratio and track who owes what.",
  },
  {
    title: "Access for professionals",
    body: "Give your lawyer, mediator or guardian ad litem read-only access for a set period.",
  },
];

const plans = [
  {
    name: "Essentials",
    price: "€0",
    period: "",
    desc: "Everything two parents need day to day.",
    items: ["Unlimited messages", "Shared calendar and swaps", "Read receipts and reliable notifications"],
    highlight: false,
  },
  {
    name: "Family",
    price: "€59",
    period: "/year",
    desc: "One price covers both parents.",
    items: [
      "Court-ready PDF exports",
      "Shared expenses with receipts",
      "Tone check",
      "Professional access",
    ],
    highlight: true,
  },
  {
    name: "Professional",
    price: "€19",
    period: "/month",
    desc: "For lawyers and mediators.",
    items: ["Unlimited client families", "Read-only case view", "Bulk exports"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Will the court accept Kidbridge?",
    a: "Courts usually name specific apps or list approved providers. We are building the record-keeping features courts ask for and will apply to provider lists before launch. Until then, check with your lawyer or the court before switching from an app named in your order.",
  },
  {
    q: "Does each parent have to pay?",
    a: "No. The Family plan covers both parents with one payment, and either parent can pay it. The Essentials plan stays free.",
  },
  {
    q: "Can messages be edited or deleted?",
    a: "No. That's what makes the record trustworthy. You can add a follow-up message, but the original stays exactly as it was sent.",
  },
  {
    q: "Is my data private?",
    a: "Your data is visible only to you, your co-parent and any professional you explicitly invite, for as long as you choose. We never sell data or show ads.",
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
              ⌁
            </span>
            Kidbridge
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
              For separated and divorced parents
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Co-parenting communication{" "}
              <span className="text-brand-600">that just works.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Messages, schedule and shared costs in one calm place. A record you can trust in court,
              notifications that actually arrive, and one fair price for both parents.
            </p>
            <div id="join" className="mt-8 max-w-md scroll-mt-24">
              <WaitlistForm />
            </div>
          </div>

          {/* Conversation preview mock */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">Messages</p>
                  <p className="font-semibold">About: Mia &amp; Leo</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                  Record locked
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm">
                <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-2">
                  Can we swap this weekend for the next one? Leo has a tournament on Saturday.
                  <p className="mt-1 text-[11px] text-slate-500">Fri 18:02 · read 18:05</p>
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand-600 px-4 py-2 text-white">
                  Yes, that works. I&apos;ll pick them up Sunday at 5 instead.
                  <p className="mt-1 text-[11px] text-white/70">Fri 18:11 · delivered</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-3 text-sm text-brand-700">
                📅 Swap request accepted. Calendar updated for both parents.
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 p-3 text-sm">
                <span>Soccer fees, €80</span>
                <span className="font-medium text-slate-600">split 50/50 · awaiting €40</span>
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
            Thousands of parents are required to use a co-parenting app. Too many of them describe the
            experience like this.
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
          <h2 className="text-3xl font-bold tracking-tight">How Kidbridge works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Built for the hard conversations</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            When communication is evidence, reliability isn't a feature. It's the whole product.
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
            The basics are free forever. Early-access families get their first year of Family free.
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
          <h2 className="text-3xl font-bold tracking-tight">Less conflict. Better records. Happier kids.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get your first year of Family free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Kidbridge. Not a law firm and not legal advice.
      </footer>
    </main>
  );
}
