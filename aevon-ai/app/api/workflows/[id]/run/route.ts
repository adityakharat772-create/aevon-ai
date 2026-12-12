import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOrganization } from "@/lib/auth";
import { runAgent, type AgentId } from "@/lib/agents";

const schema = z.object({
  agentId: z.enum(["support", "sales", "marketing", "analyst", "receptionist", "workflow"]),
  task: z.string().trim().min(5).max(5000),
  context: z.string().max(5000).optional().default("")
});

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  let runId: string | undefined;
  try {
    const { supabase, user, organizationId } = await requireOrganization();
    const { id } = await params;
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Provide a valid AI task and agent." }, { status: 400 });

    const { data: workflow, error: workflowError } = await supabase
      .from("workflows").select("id,status").eq("id", id).eq("organization_id", organizationId).maybeSingle();
    if (workflowError) throw workflowError;
    if (!workflow) return NextResponse.json({ error: "Workflow not found." }, { status: 404 });
    if (workflow.status !== "active") return NextResponse.json({ error: "Activate this workflow before running it." }, { status: 409 });

    const { agentId, task, context } = parsed.data;
    const { data: run, error: insertError } = await supabase.from("workflow_runs").insert({
      organization_id: organizationId, workflow_id: id, user_id: user.id,
      agent_id: agentId, task, status: "running"
    }).select("id").single();
    if (insertError) throw insertError;
    runId = run.id;

    try {
      const result = await runAgent(agentId as AgentId, task, context);
      const { error } = await supabase.from("workflow_runs").update({
        status: "succeeded", result, completed_at: new Date().toISOString()
      }).eq("id", run.id).eq("organization_id", organizationId);
      if (error) throw error;
      return NextResponse.json({ runId: run.id, status: "succeeded", result });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Workflow execution failed";
      await supabase.from("workflow_runs").update({
        status: "failed", error: message, completed_at: new Date().toISOString()
      }).eq("id", run.id).eq("organization_id", organizationId);
      return NextResponse.json({ runId: run.id, status: "failed", error: message }, { status: 502 });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to run workflow";
    const status = message === "UNAUTHORIZED" ? 401 : message.includes("GEMINI_API_KEY") ? 503 : 400;
    return NextResponse.json({ error: message, runId }, { status });
  }
}
