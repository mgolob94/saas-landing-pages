# SaaS landing pages

One landing page per validated B2C problem. Each folder in `apps/` is a standalone Next.js (App Router, TypeScript, Tailwind v4) project and its own Vercel project (Root Directory = `apps/<name>`).

| Date | App | Problem | Live |
| --- | --- | --- | --- |
| 2026-12-13 | [`apps/rightback`](apps/rightback) | Consumer disputes: wrong online orders, withheld deposits, unknown charges | https://rightback-sigma.vercel.app |
| 2026-12-13 | [`apps/quotewise`](apps/quotewise) | Is this contractor quote fair? (home improvement) | https://quotewise-kappa.vercel.app |
| 2026-12-14 | [`apps/fairvet`](apps/fairvet) | Is this vet estimate fair? (pet owners) | https://fairvet-theta.vercel.app |
| 2026-12-14 | [`apps/kidbridge`](apps/kidbridge) | Co-parenting app for separated parents (court-ordered apps are poorly rated) | https://kidbridge.vercel.app |
| 2026-12-15 | [`apps/proofbox`](apps/proofbox) | Receipts, warranties and return windows tracked automatically | https://proofbox-amber.vercel.app |
| 2026-12-17 | [`apps/avtonet-demo`](apps/avtonet-demo) | avto4.0: demo car marketplace with dummy listings (not a landing page) | https://avto4-demo.vercel.app |

Waitlist signups are currently written to Vercel runtime logs (`event: waitlist_signup`).
