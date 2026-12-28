# ORoX Website

**Live Demo:** [https://orox-website.vercel.app](https://orox-website.vercel.app)

Production website for **ORoX** (*"A tiny desk buddy that actually feels."*).

![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Vercel](https://img.shields.io/badge/Hosted-Vercel-000000?style=flat-square&logo=vercel)

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + custom ORoX dark/light design tokens
- Framer Motion + Web Audio API chirp synthesizer
- Zod validation + rate-limited API routes (`/api/waitlist`, `/api/contact`, `/api/weather-demo`)
- Vitest (unit tests) + Playwright (E2E smoke test)

## Local Setup
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

## Environment Variables
Create `.env.local` (all optional for local development; local `.data/` JSON fallback is used if Supabase/Resend are omitted):
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=ORoX <hello@your-domain.com>
CONTACT_TO_EMAIL=hello@your-domain.com
STRIPE_SECRET_KEY=sk_test_...
```

## Stripe Test Checkout
1. Add `STRIPE_SECRET_KEY=sk_test_...` to `.env.local` (or Vercel Environment Variables).
2. Without `STRIPE_SECRET_KEY`, `/shop/orox` checkout stays in preview mode and displays a friendly toast notification.

## Verification Commands
```bash
npx tsc --noEmit
npm test
npm run build
```

## Deploy to Vercel
1. Push repository to GitHub.
2. Import project in Vercel (framework preset: Next.js).
3. Add the environment variables above in Project Settings.
4. Deploy.
