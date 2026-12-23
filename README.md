# SaaS landing pages

One landing page per validated B2C problem. Each folder in `apps/` is a standalone Next.js (App Router, TypeScript, Tailwind v4) project and its own Vercel project (Root Directory = `apps/<name>`).

| Date | App | Problem | Live |
| --- | --- | --- | --- |
| 2026-12-13 | [`apps/rightback`](apps/rightback) | Consumer disputes: wrong online orders, withheld deposits, unknown charges | https://rightback-sigma.vercel.app |
| 2026-12-13 | [`apps/quotewise`](apps/quotewise) | Is this contractor quote fair? (home improvement) | https://quotewise-kappa.vercel.app |
| 2026-12-14 | [`apps/fairvet`](apps/fairvet) | Is this vet estimate fair? (pet owners) | https://fairvet-theta.vercel.app |
| 2026-12-14 | [`apps/kidbridge`](apps/kidbridge) | Co-parenting app for separated parents (court-ordered apps are poorly rated) | https://kidbridge.vercel.app |
| 2026-12-15 | [`apps/proofbox`](apps/proofbox) | Receipts, warranties and return windows tracked automatically | https://proofbox-amber.vercel.app |
| 2026-12-18 | [`apps/nudgely`](apps/nudgely) | Automatic quote and invoice follow-ups for small service businesses (B2B) | https://nudgely-rouge.vercel.app |
| 2026-12-19 | [`apps/ownbook`](apps/ownbook) | Commission-free booking for independent stylists and barbers (B2B) | https://ownbook-five.vercel.app |
| 2026-12-19 | [`apps/fairlet`](apps/fairlet) | Simple, fee-free software for landlords with 1-10 units (B2B) | https://fairlet-lyart.vercel.app |
| 2026-12-20 | [`apps/studiolo`](apps/studiolo) | Contract-free booking and memberships for small yoga, pilates and fitness studios (B2B) | https://studiolo-wheat.vercel.app |
| 2026-12-21 | [`apps/subsweep`](apps/subsweep) | Find and cancel subscriptions from a statement upload, no bank link, one-time price | https://subsweep-sandy.vercel.app |
| 2026-12-23 | [`apps/mowline`](apps/mowline) | Simple, no-lock-in software for lawn care and landscaping crews (B2B) | https://mowline-seven.vercel.app |

Waitlist signups are currently written to Vercel runtime logs (`event: waitlist_signup`).
