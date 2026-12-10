import { NextResponse } from "next/server";
import { z } from "zod";
import { requireOrganization } from "@/lib/auth";
import { agents, runAgent, type AgentId } from "@/lib/agents";

const schema = z.object({
  agentId: z.enum(["support", "sales", "marketing", "analyst", "receptionist", "workflow"]),
  task: z.string().trim().min(5).max(5000),
  context: z.string().max(5000).optional().default("")
});

export async function POST(req: Request) {
  try {
    const { supabase, user, organizationId } = await requireOrganization();
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Please provide a valid agent task." }, { status: 400 });
    const { agentId, task, context } = parsed.data;
    if (!agents.some((agent) => agent.id === agentId)) return NextResponse.json({ error: "Unknown AI employee." }, { status: 404 });
    const { data: run, error: insertError } = await supabase.from("agent_runs").insert({
      organization_id: organizationId, user_id: user.id, agent_id: agentId, task, status: "running"
    }).select("id").single();
    if (insertError) throw insertError;
    try {
      const result = await runAgent(agentId as AgentId, task, context);
      const { error } = await supabase.from("agent_runs").update({ status: "succeeded", result, completed_at: new Date().toISOString() }).eq("id", run.id);
      if (error) throw error;
      return NextResponse.json({ id: run.id, result });
    } catch (error) {
      await supabase.from("agent_runs").update({ status: "failed", error: error instanceof Error ? error.message : "Execution failed", completed_at: new Date().toISOString() }).eq("id", run.id);
      throw error;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Execution failed";
    const status = message === "UNAUTHORIZED" ? 401 : message.includes("GEMINI_API_KEY") ? 503 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
