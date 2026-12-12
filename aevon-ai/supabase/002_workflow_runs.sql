-- AVEON workflow execution history. Safe to run repeatedly.
create table if not exists public.workflow_runs (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid not null references public.organizations(id) on delete cascade,
 workflow_id uuid not null references public.workflows(id) on delete cascade,
 user_id uuid not null references auth.users(id),
 status text not null default 'running' check (status in ('running','succeeded','failed')),
 agent_id text not null,
 task text not null,
 result text,
 error text,
 created_at timestamptz not null default now(),
 completed_at timestamptz
);
create index if not exists workflow_runs_org_created_idx on public.workflow_runs(organization_id,created_at desc);
create index if not exists workflow_runs_workflow_created_idx on public.workflow_runs(workflow_id,created_at desc);
alter table public.workflow_runs enable row level security;
drop policy if exists "members read workflow runs" on public.workflow_runs;
create policy "members read workflow runs" on public.workflow_runs for select to authenticated using(public.is_org_member(organization_id));
drop policy if exists "members create workflow runs" on public.workflow_runs;
create policy "members create workflow runs" on public.workflow_runs for insert to authenticated with check(public.is_org_member(organization_id) and user_id=auth.uid());
drop policy if exists "members update workflow runs" on public.workflow_runs;
create policy "members update workflow runs" on public.workflow_runs for update to authenticated using(public.is_org_member(organization_id)) with check(public.is_org_member(organization_id));


-- Authenticated table privileges; RLS policies above still restrict rows.
grant usage on schema public to authenticated;
grant select, insert, update on public.workflow_runs to authenticated;
