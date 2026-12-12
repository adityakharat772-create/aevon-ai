import { NextResponse } from "next/server";
import { requireOrganization } from "@/lib/auth";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { supabase, organizationId } = await requireOrganization();
    const { id } = await params;
    const { data: workflow, error: workflowError } = await supabase
      .from("workflows").select("id").eq("id", id).eq("organization_id", organizationId).maybeSingle();
    if (workflowError) throw workflowError;
    if (!workflow) return NextResponse.json({ error: "Workflow not found." }, { status: 404 });
    const { data, error } = await supabase.from("workflow_runs")
      .select("id,status,agent_id,task,result,error,created_at,completed_at")
      .eq("workflow_id", id).eq("organization_id", organizationId)
      .order("created_at", { ascending: false }).limit(50);
    if (error) throw error;
    return NextResponse.json({ runs: data || [] });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to load workflow history";
    return NextResponse.json({ error: message }, { status: message === "UNAUTHORIZED" ? 401 : 400 });
  }
}
