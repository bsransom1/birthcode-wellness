# Mariya Wellness Consultancy

A conversion-optimized wellness consultancy website built with Next.js 14, Tailwind CSS, Stripe, Resend, and Calendly.

## Getting Started

```bash
npm install
cp .env.local.example .env.local
# Fill in your API keys (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.local.example` to `.env.local` and configure:

| Variable | Description |
|----------|-------------|
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_PRICE_ID` | Price ID for $75 consultation |
| `STRIPE_WEBHOOK_SECRET` | Webhook signing secret (production) |
| `NEXT_PUBLIC_BASE_URL` | App URL (`http://localhost:3000` locally) |
| `RESEND_API_KEY` | Resend API key |
| `FROM_EMAIL` | Verified sender email in Resend |
| `CALENDLY_LINK` | Calendly event URL |
| `NEXT_PUBLIC_CALENDLY_LINK` | Same URL for client embed |

## Stripe Setup

1. Create product "Initial Wellness Consultation" at $75
2. Copy the Price ID to `STRIPE_PRICE_ID`
3. After deploy, add webhook at `/api/webhook` for `checkout.session.completed`

## Deploy to Vercel

1. Push to GitHub and import in Vercel
2. Add all environment variables
3. Set `NEXT_PUBLIC_BASE_URL` to your production domain
4. Configure Stripe webhook with production URL

## Pages

- `/` — Homepage
- `/about` — About Mariya
- `/blog` — Blog index
- `/blog/[slug]` — Blog posts
- `/book` — Stripe checkout
- `/success` — Post-payment + Calendly
- `/contact` — Contact form
