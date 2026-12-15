# Orbit — Digital Subscription Hub

Persian RTL marketplace and management workspace for AI and digital subscriptions.

[Live demo on Vercel ↗](https://orbit-subscriptions-bay.vercel.app/) · [Documentation](https://orbit-subscriptions-bay.vercel.app/docs)

## Stack
- Next.js App Router, React, TypeScript/JavaScript
- Fumadocs MDX for product and engineering documentation
- Tailwind CSS v4 + custom responsive RTL styles
- Node.js test runner

## Local development
Requires Node.js 22+.

```bash
npm install
npm test
npm run dev
```

Open:
- `/` — interactive product demo
- `/docs` — Fumadocs documentation
- `/api/catalog` — demo catalog API

## Current scope
- Product catalog, search, filters and sorting
- Product comparison
- Budget-based subscription recommendations
- Demo cart and local subscription dashboard
- AI workspace UI and team budget estimator
- Fumadocs product, architecture, data model, API, roadmap, security and deployment docs

## Important limitations
This is an MVP/demo, not a live subscription store. Prices and initial subscriptions are illustrative. Checkout does not charge money or provision any third-party subscription. AI requests are not sent to real providers. User demo state is stored in browser local storage.

Before commercial launch, integrate authorized suppliers, server-side orders, payment verification, authentication, database persistence, provider APIs, audit logs and customer support/refund workflows. Verify provider terms and applicable regional restrictions before listing or selling any plan.

## Deployment
Deploy as a Next.js project on Vercel. Build command:

```bash
npm run test && npm run build
```

Do not commit secrets. Add provider and payment credentials only through protected Vercel environment variables.
