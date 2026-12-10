import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!process.env.STRIPE_SECRET_KEY || !secret) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const signature = req.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  let event: Stripe.Event;
  try { event = stripe.webhooks.constructEvent(await req.text(), signature, secret); }
  catch { return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 }); }
  const admin = createAdminClient();
  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const orgId = session.metadata?.organization_id;
      if (orgId) await admin.from("organizations").update({ stripe_customer_id: typeof session.customer === "string" ? session.customer : null, stripe_subscription_id: typeof session.subscription === "string" ? session.subscription : null, plan: session.metadata?.plan || "starter" }).eq("id", orgId);
    }
    if (event.type === "customer.subscription.deleted") {
      const sub = event.data.object as Stripe.Subscription;
      const orgId = sub.metadata.organization_id;
      if (orgId) await admin.from("organizations").update({ plan: "free", stripe_subscription_id: null }).eq("id", orgId);
    }
    if (event.type === "customer.subscription.updated") {
      const sub = event.data.object as Stripe.Subscription;
      const orgId = sub.metadata.organization_id;
      if (orgId) await admin.from("organizations").update({ plan: sub.status === "active" || sub.status === "trialing" ? (sub.metadata.plan || "starter") : "free" }).eq("id", orgId);
    }
    return NextResponse.json({ received: true });
  } catch { return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 }); }
}
