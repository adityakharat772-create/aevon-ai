import { createClient } from "@/lib/supabase/server";
export async function requireUser() {
  const supabase = await createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) throw new Error("UNAUTHORIZED");
  return { supabase, user };
}
export async function requireOrganization() {
  const { supabase, user } = await requireUser();
  const { data: membership, error } = await supabase.from("memberships")
    .select("organization_id, role, organizations(id,name,plan)")
    .eq("user_id", user.id).limit(1).maybeSingle();
  if (error || !membership) throw new Error("ORGANIZATION_REQUIRED");
  return { supabase, user, membership, organizationId: membership.organization_id };
}