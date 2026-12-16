# Orbit — Digital Subscription Hub

Persian RTL marketplace and management workspace for AI and digital subscriptions.

[Live demo on Vercel ↗](https://orbit-subscriptions-bay.vercel.app/) · [Documentation](https://orbit-subscriptions-bay.vercel.app/docs)

## Stack
- Next.js App Router, React, TypeScript/JavaScript
- Fumadocs MDX for product and engineering documentation
- Tailwind CSS v4 + custom responsive RTL styles
- Node.js test runner

## Local development
Requires Node.js 24.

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
- Product catalog, search and filters
- Product comparison
- Budget-based subscription recommendations
- Demo cart and local subscription dashboard
- AI workspace UI and team budget estimator
- Fumadocs product, architecture, data model, API, roadmap, security and deployment docs

## Orbit typography

The storefront uses Vazirmatn Variable (SIL Open Font License 1.1; the license is included with the Fontsource package). Peyda is the preferred design face, but the redesign does not include or serve proprietary font files. Once the intended domains and web distribution license are confirmed, provide privately managed, licensed WOFF2 assets and define the CSS font family `Orbit Peyda` before the existing fallback in `app/globals.css`. Browser-served webfonts can be copied; do not use this path if the license forbids web distribution.

## Important limitations
This is an MVP/demo, not a live subscription store. Prices and initial subscriptions are illustrative. Checkout does not charge money or provision any third-party subscription. AI requests are not sent to real providers. User demo state is stored in browser local storage.

Before commercial launch, integrate authorized suppliers, server-side orders, payment verification, authentication, database persistence, provider APIs, audit logs and customer support/refund workflows. Verify provider terms and applicable regional restrictions before listing or selling any plan.

## Deployment
Deploy as a Next.js project on Vercel. Build command:

```bash
npm run test && npm run build
```

Do not commit secrets. Add provider and payment credentials only through protected Vercel environment variables.
