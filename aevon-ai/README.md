# AEVON AI — Global AI Automation SaaS

A branded, multi-tenant SaaS application starter for AEVON AI. The app includes a public marketing site, Supabase authentication and organization workspaces, six AI content/analysis agents, execution history, managed-service requests, and Stripe subscription checkout/webhook foundations.

> **Honest launch status:** this is deployable source code, not a hosted/live SaaS. No domain has been purchased, no cloud accounts have been connected, and no API secrets are included. It cannot accept real customers or payments until the setup and production checklist below is completed.

## Product capabilities in this build

- Responsive AEVON AI public website with custom gradient logo, brand colors and dashboard preview.
- Email/password signup and login using Supabase Auth.
- Business workspace onboarding and tenant-scoped data protected by Supabase Row Level Security.
- Six OpenAI-powered assistants: Customer Support, Sales, Marketing, Business Analyst, AI Receptionist and Workflow Planner.
- Agent executions recorded in the organization's activity history.
- Managed automation request submission.
- Stripe Checkout subscription session creation and signed webhook receiver for checkout/subscription lifecycle events.
- Server-only secrets for OpenAI, Stripe and Supabase service-role access.

## Important limitations — do not market these as completed features

- Agents currently generate drafts, plans and analysis. They do **not** send email, publish social posts, update CRMs, issue refunds, book appointments or execute other third-party actions.
- OAuth integrations, credential vault, workflow scheduler/queue/workers, retry handling and external tool execution are not implemented.
- Usage metering, quotas, plan entitlement enforcement, rate limiting, staff admin console, team invitations/roles, MFA polish, audit export and automated tests are not implemented.
- Stripe webhook processing is a foundation. Before live billing, add durable idempotency/event storage, invoice payment-failure handling, cancellation-at-period-end logic, customer portal and entitlement reconciliation.
- Legal documents, privacy/data retention controls, incident response, security review and compliance work remain required.

## Technology

- Next.js 15 App Router + TypeScript + React 19
- Supabase Auth + PostgreSQL + Row Level Security
- Google Gemini API (server-side REST integration)
- Stripe Checkout + webhooks

## Run locally

Requirements: Node.js 20.9+ and npm.

1. Create a Supabase project and a Gemini API key from Google AI Studio. Create a Stripe account only if enabling paid plans.
2. In Supabase SQL Editor, run `supabase/schema.sql`.
3. In Supabase Auth settings, set Site URL to `http://localhost:3000` and allow `http://localhost:3000/auth/callback`.
4. Copy `.env.example` to `.env.local` and fill in your own values. Never commit `.env.local`.
5. Install and run:

   ```bash
   npm install
   npm run dev
   ```

6. Visit `http://localhost:3000`, create an account, verify email if enabled, and create a workspace.

## Environment variables

See `.env.example`. Required for the main product: Supabase URL, anon key, service role key and Gemini API key. Stripe variables and recurring Price IDs are required only when enabling subscriptions. Keep all secret keys server-side.

## Stripe setup

Create recurring monthly Prices in Stripe and set `STRIPE_STARTER_PRICE_ID` and `STRIPE_GROWTH_PRICE_ID`. Configure a webhook at `https://YOUR_DOMAIN/api/stripe/webhook` for:

- `checkout.session.completed`
- `customer.subscription.updated`
- `customer.subscription.deleted`

Set `STRIPE_WEBHOOK_SECRET`. Test with Stripe test mode first. Before live billing, implement the missing billing controls listed above and verify every subscription state transition.

## Deploy and connect `aevon.ai`

1. Push this project to a private GitHub repository.
2. Create a Vercel project and import the repository.
3. Add environment variables in the Vercel project settings; use separate staging and production credentials.
4. Deploy to the temporary Vercel URL and test signup, login, onboarding, agent execution, managed requests and Stripe test mode.
5. In Vercel, add `aevon.ai` and `www.aevon.ai`; follow the DNS records Vercel displays at your registrar. Do not guess DNS values.
6. Set the canonical `NEXT_PUBLIC_APP_URL=https://aevon.ai`, update Supabase Auth Site URL/redirect allowlist, and configure the production Stripe webhook URL.
7. Verify HTTPS, redirects, email delivery, backups, monitoring, access controls and restore procedures before public launch.

Recommended URLs: `aevon.ai` (marketing site), `app.aevon.ai` (future dedicated app hostname), and `support@aevon.ai` (after domain email is configured). This code currently serves the app and marketing pages from one origin; the app subdomain is a later routing/deployment choice.

## Before public launch

- [ ] Register `aevon.ai` and enable registrar account security, domain lock and auto-renew.
- [ ] Configure production Supabase, Gemini and Stripe accounts/secrets.
- [ ] Add rate limits, usage quotas and abuse controls to AI endpoints.
- [ ] Add external integrations with OAuth consent, encrypted token storage and revocation.
- [ ] Build background workflow execution with retries, dead-letter handling and human approval gates.
- [ ] Add billing portal, invoice/payment-failure handling and webhook idempotency.
- [ ] Test tenant isolation with multiple unrelated organizations and users.
- [ ] Add automated unit/integration/e2e tests, monitoring, backups and security headers review.
- [ ] Publish accurate Terms, Privacy Policy, refund/cancellation terms and support contact.
- [ ] Complete legal, tax, privacy and security review for the countries and industries served.

## Brand assets

- `public/aevon-mark.svg` — standalone scalable symbol.
- `public/aevon-wordmark.svg` — horizontal logo lockup.
- `public/brand-presentation.png` — visual brand presentation board used on the landing page.

Brand palette: Deep Navy `#0B1020`, Electric Blue `#00D4FF`, Violet `#8B5CF6`, Sky Cyan `#22D3EE`.
