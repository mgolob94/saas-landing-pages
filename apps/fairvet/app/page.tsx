import { WaitlistForm } from "@/components/WaitlistForm";

const situations = [
  {
    title: "Is this dental estimate normal?",
    body: "Our vet quoted a dental cleaning with possible extractions and the range is huge. Is this a normal price?",
    source: "r/cats",
  },
  {
    title: "$800 here, $300 down the road",
    body: "Same procedure, two clinics, more than double the price. And a second opinion costs hundreds on its own.",
    source: "Hacker News",
  },
  {
    title: "Which tests actually matter?",
    body: "I'd like to know the odds that an expensive test changes the treatment before I agree to it.",
    source: "Hacker News",
  },
  {
    title: "Premium doubled, claim stuck",
    body: "Pet insurance premium doubled without warning, and filing a claim means emailing PDFs back and forth.",
    source: "App Store reviews",
  },
];

const steps = [
  {
    n: "1",
    title: "Upload the estimate",
    body: "Photo or PDF of the treatment plan. Add your pet's species, age and your postcode.",
  },
  {
    n: "2",
    title: "Every line explained",
    body: "Plain-language meaning of each item: what it is, why vets include it, and what it usually costs.",
  },
  {
    n: "3",
    title: "Urgent vs. can wait",
    body: "See which items are typically essential today and which are optional or can be scheduled later.",
  },
  {
    n: "4",
    title: "Talk to your vet with confidence",
    body: "A short, respectful list of questions, plus your options if the total is out of reach.",
  },
];

const features = [
  {
    title: "Typical price range",
    body: "Low, typical and high prices for each procedure in your area, built from published fee data and shared invoices.",
  },
  {
    title: "Essential or optional",
    body: "Pre-anaesthetic bloodwork, extra X-rays, take-home meds: know what's standard care and what's an add-on.",
  },
  {
    title: "Questions for your vet",
    body: "Specific, non-confrontational questions generated from your estimate, so the conversation stays on your pet.",
  },
  {
    title: "Insurance claim helper",
    body: "Turn the final invoice into a ready-to-submit claim for any insurer, and track it until it's paid.",
  },
  {
    title: "Premium watch",
    body: "Get warned when your pet insurance renewal jumps, with a comparison of what the same cover costs elsewhere.",
  },
  {
    title: "Pet health budget",
    body: "Plan for predictable costs like dental and vaccines, so the next estimate isn't a shock.",
  },
];

const plans = [
  {
    name: "Quick look",
    price: "€0",
    period: "",
    desc: "One estimate, the headline answer.",
    items: ["Overall verdict vs. typical prices", "Top items to ask about", "Urgent vs. optional summary"],
    highlight: false,
  },
  {
    name: "Full check",
    price: "€9",
    period: "per estimate",
    desc: "Everything for one treatment decision.",
    items: [
      "Line-by-line explanation and price ranges",
      "Questions for your vet",
      "Payment and financing options",
      "Insurance claim draft",
    ],
    highlight: true,
  },
  {
    name: "Pet plan",
    price: "€3",
    period: "/month",
    desc: "For multi-pet homes and older pets.",
    items: ["Unlimited estimate checks", "Premium watch", "Claim tracking for every pet"],
    highlight: false,
  },
];

const faqs = [
  {
    q: "Is Fairvet telling me my vet is overcharging?",
    a: "No. Prices vary for good reasons: equipment, staffing, emergency hours. Fairvet shows where your estimate sits and helps you ask the right questions. Your vet knows your pet; we help you understand the bill.",
  },
  {
    q: "Is this veterinary advice?",
    a: "No. Fairvet explains costs and common practice. Decisions about your pet's treatment should always be made with a licensed vet.",
  },
  {
    q: "Where do the price ranges come from?",
    a: "From published fee surveys, clinic price lists and anonymised invoices that owners choose to share. Each range shows how much data it is based on.",
  },
  {
    q: "Which countries are covered?",
    a: "We're starting with the US and UK, where vet prices have risen fastest, and adding EU countries based on early-access demand.",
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
              🐾
            </span>
            Fairvet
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
              For dog and cat owners
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Big vet estimate?{" "}
              <span className="text-brand-600">Understand it before you say yes.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Upload your pet's treatment estimate. Fairvet explains every line, compares it with
              typical local prices, shows what's urgent and what can wait, and gives you the questions to ask.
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
                  <p className="text-xs uppercase tracking-wide text-slate-500">Estimate check</p>
                  <p className="font-semibold">Dental cleaning + 2 extractions, cat</p>
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">
                  24% above typical
                </span>
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 p-4">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Low $650</span>
                  <span>Typical $1,050</span>
                  <span>High $1,600</span>
                </div>
                <div className="relative mt-2 h-2 rounded-full bg-gradient-to-r from-emerald-300 via-amber-300 to-red-300">
                  <span
                    className="absolute -top-1 h-4 w-1.5 rounded-full bg-ink"
                    style={{ left: "72%" }}
                    aria-hidden
                  />
                </div>
                <p className="mt-2 text-sm">
                  Your estimate: <strong>$1,310</strong>
                </p>
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                <li className="flex justify-between gap-3">
                  <span>Anaesthesia and monitoring</span>
                  <span className="font-medium text-emerald-700">fair</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Full-mouth dental X-rays</span>
                  <span className="font-medium text-amber-700">standard, keep</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Take-home pain meds</span>
                  <span className="font-medium text-red-600">1.9× typical</span>
                </li>
              </ul>

              <div className="mt-5 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
                ℹ 2 optional items could be done later or skipped. Ask about them.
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
            Pet owners ask strangers online every day whether an estimate is normal, usually while
            their pet is waiting for treatment.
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
          <h2 className="text-3xl font-bold tracking-tight">How Fairvet works</h2>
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
          <h2 className="text-3xl font-bold tracking-tight">Clarity when it matters most</h2>
          <p className="mt-3 max-w-2xl text-slate-300">
            Vet bills are rising fast and decisions are made under stress. Fairvet gives you the facts
            in minutes.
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
            Less than a single line on most estimates. Early-access members get their first full check
            free.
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
          <h2 className="text-3xl font-bold tracking-tight">Care for your pet. Understand the bill.</h2>
          <p className="mt-3 text-slate-600">
            Join early access and get your first full estimate check free when we launch.
          </p>
          <div className="mx-auto mt-8 max-w-lg text-left">
            <WaitlistForm compact />
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Fairvet. Not veterinary advice. Price ranges are estimates.
      </footer>
    </main>
  );
}
