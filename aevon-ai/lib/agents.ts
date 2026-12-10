import OpenAI from "openai";
export const agents = [
  { id:"support", name:"Customer Support", category:"Customer experience", description:"Drafts helpful replies and classifies incoming customer requests.", icon:"✦", needsApproval:true },
  { id:"sales", name:"AI Sales Assistant", category:"Sales", description:"Researches lead context and prepares personalized follow-ups.", icon:"↗", needsApproval:true },
  { id:"marketing", name:"Marketing Studio", category:"Marketing", description:"Creates campaign concepts, social posts and email copy.", icon:"◈", needsApproval:true },
  { id:"analyst", name:"Business Analyst", category:"Operations", description:"Analyzes business data you provide and produces actionable reports.", icon:"▥", needsApproval:false },
  { id:"receptionist", name:"AI Receptionist", category:"Customer experience", description:"Prepares answers to common questions and appointment requests.", icon:"◎", needsApproval:true },
  { id:"workflow", name:"Workflow Planner", category:"Operations", description:"Turns repetitive processes into step-by-step automation plans.", icon:"⌘", needsApproval:true }
] as const;
export type AgentId = typeof agents[number]["id"];
const instructions: Record<AgentId,string> = {
 support:"You are a careful customer support assistant. Draft a clear, empathetic response. Never claim a refund, cancellation, shipment or account change has happened.",
 sales:"You are a sales assistant. Create a relevant, non-deceptive sales follow-up. Do not invent lead facts, discounts or commitments.",
 marketing:"You are a marketing strategist and copywriter. Create useful, truthful marketing assets. Do not invent testimonials or performance claims.",
 analyst:"You are a business analyst. Clearly separate supplied facts, calculations, assumptions and recommendations. Never fabricate data.",
 receptionist:"You are a virtual receptionist. Draft helpful responses and collect missing details. Never confirm a booking unless a connected booking system confirms it.",
 workflow:"You are an automation architect. Produce an implementable workflow with trigger, steps, safeguards, failure handling and approval points."
};
export async function runAgent(agentId: AgentId, task: string, context: string) {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY is not configured");
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await client.responses.create({
    model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    instructions: instructions[agentId],
    input: `Business context:\n${context || "No additional business context supplied."}\n\nUser task:\n${task}`,
    max_output_tokens: 1200
  });
  return response.output_text || "The AI did not return text. Please try again.";
}