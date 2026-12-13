# SaaS landing pages

One landing page per validated B2C problem. Each folder in `apps/` is a standalone Next.js (App Router, TypeScript, Tailwind v4) project and its own Vercel project (Root Directory = `apps/<name>`).

| Date | App | Problem | Live |
| --- | --- | --- | --- |
| 2026-12-13 | [`apps/rightback`](apps/rightback) | Consumer disputes: wrong online orders, withheld deposits, unknown charges | see Vercel project `rightback` |

Waitlist signups are currently written to Vercel runtime logs (`event: waitlist_signup`).
