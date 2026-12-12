# AVEON — SaaS buyer and transfer readiness

## Product summary

AVEON is an early-stage AI workflow SaaS for businesses. Its current product foundation includes Supabase email/password authentication, organization workspaces, six task-focused Gemini agents, workflow records, manual workflow execution and run history.

## What a buyer can inspect today

- Source repository: `adityakharat772-create/aevon-ai`
- Production project: Vercel project `aevon-ai`
- Current deployment: the latest production deployment is linked from the project dashboard.
- Database migrations: `supabase/001_core_setup.sql` and `supabase/002_workflow_runs.sql`
- Application stack: Next.js 15, React 19, TypeScript, Supabase and Gemini.

## Implemented versus not yet delivered

### Implemented in source
- Authentication and workspace onboarding flow.
- Organization-scoped database access policies.
- AI agent API endpoint and six agent instruction profiles.
- Workflow CRUD/status controls.
- Manual workflow execution and execution history endpoints/UI.

### Requires setup or verification
- Supabase migrations must be applied and checked in the connected project.
- Production Gemini API key is currently empty and must be configured securely.
- End-to-end signup, workspace, agent and workflow execution tests have not been independently completed.
- Production domain ownership and customer-facing support setup are not confirmed.

### Not implemented as a live feature
- Scheduled triggers and background workflow workers.
- Automatic retries, queue/dead-letter handling and monitoring.
- Gmail, HubSpot, Shopify and QuickBooks OAuth integrations or external actions.
- Subscription checkout, customer portal, entitlement enforcement and verified paid billing.
- Usage quotas, cost metering, full audit tooling and automated test suite.

## Evidence a serious buyer will request

1. A live demonstration using a dedicated test account.
2. A successful AI agent execution with a configured Gemini key.
3. Signup, login, logout, workspace creation and password recovery tests.
4. Tenant-isolation tests proving one organization cannot access another organization's records.
5. Build/typecheck results and a list of known defects.
6. Itemized infrastructure and API costs.
7. Revenue, customer and retention records, if any. Do not claim revenue without records.
8. Proof of ownership or transferable rights for the repository, name, logo, domain and third-party assets.
9. A list of all dependencies, environment variables and external services.
10. A secure transfer and post-sale support plan.

## Suggested next build milestones

1. Complete Supabase setup and production AI configuration.
2. Run and document end-to-end tests.
3. Add rate limiting, quotas, observability and error handling.
4. Build a real workflow engine with scheduled triggers, background execution, retries and approval gates.
5. Add the first real OAuth integration with encrypted token storage and revocation.
6. Add tested subscription billing and plan entitlements.
7. Complete security, privacy, legal and operational documentation.

## Sale and transfer safeguards

- Keep the source repository private until a deliberate sale/listing decision.
- Never place API keys, passwords, access tokens or customer data in the repository or buyer demo.
- Transfer ownership through each provider's supported transfer process; do not hand over personal login credentials.
- Inventory all third-party licenses and assets before promising that they transfer.
- A buyer should receive documented setup instructions, a clean source snapshot, database migration files, environment-variable names (not secret values), and a verified handover plan.
- Any actual sale, account transfer or binding agreement should be handled with an adult/guardian and appropriate professional advice.
