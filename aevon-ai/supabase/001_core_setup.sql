-- AVEON AI core database setup. Safe to run repeatedly in Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.organizations (
 id uuid primary key default gen_random_uuid(), name text not null,
 industry text not null default '', service_mode text not null default 'self_service'
 check (service_mode in ('self_service','managed','both')), plan text not null default 'free',
 stripe_customer_id text, stripe_subscription_id text, created_at timestamptz not null default now()
);
create table if not exists public.memberships (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid not null references public.organizations(id) on delete cascade,
 user_id uuid not null references auth.users(id) on delete cascade,
 role text not null default 'owner' check (role in ('owner','admin','member')),
 created_at timestamptz not null default now(), unique(organization_id,user_id)
);
create table if not exists public.agent_runs (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid not null references public.organizations(id) on delete cascade,
 user_id uuid not null references auth.users(id), agent_id text not null, task text not null,
 status text not null check (status in ('running','succeeded','failed')),
 result text, error text, created_at timestamptz not null default now(), completed_at timestamptz
);
create table if not exists public.workflows (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid not null references public.organizations(id) on delete cascade,
 name text not null, description text not null default '', definition jsonb not null default '{}'::jsonb,
 status text not null default 'draft' check (status in ('draft','active','paused')),
 created_at timestamptz not null default now()
);
create table if not exists public.managed_requests (
 id uuid primary key default gen_random_uuid(),
 organization_id uuid not null references public.organizations(id) on delete cascade,
 created_by uuid not null references auth.users(id), title text not null, details text not null,
 status text not null default 'submitted' check (status in ('submitted','reviewing','in_progress','completed','declined')),
 created_at timestamptz not null default now()
);
create index if not exists memberships_user_idx on public.memberships(user_id);
create index if not exists agent_runs_org_created_idx on public.agent_runs(organization_id,created_at desc);
create index if not exists workflows_org_idx on public.workflows(organization_id);
create index if not exists managed_requests_org_created_idx on public.managed_requests(organization_id,created_at desc);
create or replace function public.is_org_member(target_org uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.memberships where organization_id=target_org and user_id=auth.uid()); $$;
create or replace function public.create_organization(org_name text,org_industry text default '',org_service_mode text default 'self_service')
returns uuid language plpgsql security definer set search_path=public
as $$
declare new_id uuid;
begin
 if auth.uid() is null then raise exception 'Not authenticated'; end if;
 if length(trim(org_name))<2 then raise exception 'Business name too short'; end if;
 if org_service_mode not in ('self_service','managed','both') then raise exception 'Invalid service mode'; end if;
 insert into public.organizations(name,industry,service_mode)
 values(trim(org_name),coalesce(org_industry,''),org_service_mode) returning id into new_id;
 insert into public.memberships(organization_id,user_id,role) values(new_id,auth.uid(),'owner');
 return new_id;
end; $$;
revoke all on function public.create_organization(text,text,text) from public;
grant execute on function public.create_organization(text,text,text) to authenticated;
alter table public.organizations enable row level security;
alter table public.memberships enable row level security;
alter table public.agent_runs enable row level security;
alter table public.workflows enable row level security;
alter table public.managed_requests enable row level security;
drop policy if exists "members read their organizations" on public.organizations;
create policy "members read their organizations" on public.organizations for select to authenticated using(public.is_org_member(id));
drop policy if exists "members update their organizations" on public.organizations;
create policy "members update their organizations" on public.organizations for update to authenticated using(public.is_org_member(id)) with check(public.is_org_member(id));
drop policy if exists "members read memberships" on public.memberships;
create policy "members read memberships" on public.memberships for select to authenticated using(public.is_org_member(organization_id));
drop policy if exists "members read agent runs" on public.agent_runs;
create policy "members read agent runs" on public.agent_runs for select to authenticated using(public.is_org_member(organization_id));
drop policy if exists "members create agent runs" on public.agent_runs;
create policy "members create agent runs" on public.agent_runs for insert to authenticated with check(public.is_org_member(organization_id) and user_id=auth.uid());
drop policy if exists "members update agent runs" on public.agent_runs;
create policy "members update agent runs" on public.agent_runs for update to authenticated using(public.is_org_member(organization_id)) with check(public.is_org_member(organization_id));
drop policy if exists "members manage workflows" on public.workflows;
create policy "members manage workflows" on public.workflows for all to authenticated using(public.is_org_member(organization_id)) with check(public.is_org_member(organization_id));
drop policy if exists "members read managed requests" on public.managed_requests;
create policy "members read managed requests" on public.managed_requests for select to authenticated using(public.is_org_member(organization_id));
drop policy if exists "members create managed requests" on public.managed_requests;
create policy "members create managed requests" on public.managed_requests for insert to authenticated with check(public.is_org_member(organization_id) and created_by=auth.uid());


-- Supabase table privileges are separate from RLS policies. These grants
-- allow authenticated clients to reach the tables; RLS still restricts rows.
grant usage on schema public to authenticated;
grant select on public.organizations, public.memberships, public.agent_runs, public.workflows, public.managed_requests to authenticated;
grant update on public.organizations to authenticated;
grant insert, update on public.agent_runs to authenticated;
grant insert, update, delete on public.workflows to authenticated;
grant insert on public.managed_requests to authenticated;
grant execute on function public.is_org_member(uuid) to authenticated;
grant execute on function public.create_organization(text,text,text) to authenticated;
