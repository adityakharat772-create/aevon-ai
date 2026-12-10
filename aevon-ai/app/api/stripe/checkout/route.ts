import { NextResponse } from "next/server";
import Stripe from "stripe";
import { z } from "zod";
import { requireOrganization } from "@/lib/auth";
const schema = z.object({ plan: z.enum(["starter", "growth"]) });
export async function POST(req: Request) {
  try {
    const { supabase, user, organizationId } = await requireOrganization();
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return NextResponse.json({ error: "Choose a valid plan." }, { status: 400 });
    const price = parsed.data.plan === "starter" ? process.env.STRIPE_STARTER_PRICE_ID : process.env.STRIPE_GROWTH_PRICE_ID;
    if (!process.env.STRIPE_SECRET_KEY || !price || price.includes("REPLACE_ME")) return NextResponse.json({ error: "Billing is not configured yet. Please contact the AEVON AI team." }, { status: 503 });
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { data: org, error } = await supabase.from("organizations").select("name,stripe_customer_id").eq("id", organizationId).single();
    if (error) throw error;
    const session = await stripe.checkout.sessions.create({
      mode: "subscription", customer: org.stripe_customer_id || undefined,
      customer_email: org.stripe_customer_id ? undefined : user.email,
      line_items: [{ price, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing?cancelled=1`,
      client_reference_id: organizationId,
      metadata: { organization_id: organizationId, plan: parsed.data.plan },
      subscription_data: { metadata: { organization_id: organizationId, plan: parsed.data.plan } }
    });
    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to start checkout.";
    return NextResponse.json({ error: message }, { status: message === "UNAUTHORIZED" ? 401 : 400 });
  }
}
