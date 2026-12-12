-- AVEON permissions repair for existing Supabase projects.
-- Safe to run repeatedly. RLS policies remain responsible for row-level access.
grant usage on schema public to authenticated;
grant select on public.organizations, public.memberships, public.agent_runs, public.workflows, public.managed_requests to authenticated;
grant update on public.organizations to authenticated;
grant insert, update on public.agent_runs to authenticated;
grant insert, update, delete on public.workflows to authenticated;
grant insert on public.managed_requests to authenticated;
grant execute on function public.is_org_member(uuid) to authenticated;
grant execute on function public.create_organization(text,text,text) to authenticated;

-- Workflow run history is created by migration 002. Grant only when it exists.
do $$ begin
 if to_regclass('public.workflow_runs') is not null then
   execute 'grant select, insert, update on public.workflow_runs to authenticated';
 end if;
end $$;
