# AVEON — AI workflow SaaS

AVEON is an early-stage, multi-tenant AI workflow product built with Next.js, Supabase and Google Gemini. It is intended to help small businesses create AI-assisted workflows, run tasks through specialist agents and review execution history.

## Current implemented product

- Email/password authentication through Supabase Auth.
- Business workspace onboarding and organization membership.
- Organization-scoped data access using Supabase Row Level Security (RLS).
- Six AI agents: Customer Support, Sales, Marketing, Business Analyst, AI Receptionist and Workflow Planner.
- Workflow creation, draft/active/paused status management, manual AI task execution and run history.
- Agent and workflow execution records with success/failure status.
- Responsive marketing site and authenticated application pages.

## Important: current limitations

This is **not yet a fully automated or commercially launched SaaS**. The current workflow feature runs a task manually when a user clicks the run button. Scheduled triggers, background workers, automatic retries and third-party app actions are not implemented.

Agents currently generate text, plans and analysis. They do not independently send emails, update a CRM, change Shopify inventory, issue refunds, publish content or make bookings.

The Gemini API key is currently not configured in the production environment. AI execution therefore requires server-side configuration before it can work in production. Supabase migrations also need to be applied and verified against the connected project.

No verified paying customers, revenue or live subscription billing are represented by this repository. Do not advertise integrations, automation, security certifications or billing as live until independently implemented and tested.

## Technology

- Next.js 15 App Router, React 19 and TypeScript
- Supabase Auth, PostgreSQL and RLS
- Google Gemini API, called server-side
- Vercel deployment

## Database setup

The current application uses these migration files:

1. `supabase/001_core_setup.sql` — organizations, memberships, agent runs, workflows, managed requests, helper functions and RLS policies.
2. `supabase/002_workflow_runs.sql` — workflow execution history, RLS policies and authenticated-role grants.
3. `supabase/003_permissions_repair.sql` — safe permissions repair for an existing project showing `permission denied` on `memberships`.

Apply them in order in the Supabase SQL Editor for the project connected to this app. For an existing project with the reported memberships permission error, run `003_permissions_repair.sql` after the earlier migrations. Review the SQL and take a database backup before applying changes to an existing production database. Do not share service-role keys or passwords.

## Environment configuration

Configure these values in the hosting provider's encrypted environment-variable settings:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `GEMINI_API_KEY`
- Optional: `GEMINI_MODEL` (defaults to `gemini-3.5-flash-lite`; legacy `gemini-2.5-flash` values are mapped to this model)
- Optional: `NEXT_PUBLIC_APP_URL`

Never commit `.env.local`, service-role keys, API keys, access tokens or customer data. Use separate credentials for development and production.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set the required environment values in `.env.local`, apply the database migrations to a development Supabase project, then open `http://localhost:3000`.

Before merging changes, run:

```bash
npm run typecheck
npm run build
```

## Production launch checklist

- [ ] Apply both SQL migrations to the intended Supabase project and verify all tables, functions and RLS policies.
- [ ] Configure Gemini API access in Vercel and test a real agent execution.
- [ ] Test signup, login, logout, workspace creation and recovery from expired sessions.
- [ ] Test tenant isolation using two unrelated test accounts and workspaces.
- [ ] Add rate limits, usage quotas, cost controls and abuse protection to AI endpoints.
- [ ] Implement real integrations using OAuth, encrypted token storage, least-privilege scopes and revocation.
- [ ] Implement scheduled/background workflow execution, retries, timeouts and human approval gates.
- [ ] Implement subscription billing, webhook idempotency, entitlement checks and a customer billing portal before charging customers.
- [ ] Add automated unit, integration and end-to-end tests, monitoring, backups and restore procedures.
- [ ] Publish accurate Terms of Service, Privacy Policy, cancellation/refund terms and support contact.
- [ ] Complete an independent security and privacy review before onboarding real customers.

## Transfer / acquisition preparation

Before selling or transferring AVEON, prepare a complete asset inventory, confirm ownership/licensing of code and brand assets, remove all secrets and customer data from the handover, document the deployment and database setup, and arrange a secure transfer of the hosting, domain and Supabase ownership. Do not transfer personal accounts or expose credentials in a repository.
