import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import OnboardingForm from "./form";

export default async function Onboarding() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect("/login");

  const { data: membership, error: membershipError } = await supabase
    .from("memberships")
    .select("organization_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  // Surface database/RLS errors instead of silently creating an onboarding loop.
  if (membershipError) {
    return (
      <main className="shell auth">
        <section className="card authbox">
          <div className="brand"><span className="mark">A</span>AEVON AI</div>
          <h1 style={{ fontFamily: "Manrope" }}>Workspace check failed</h1>
          <p className="muted">Your account is signed in, but AVEON could not check your workspace.</p>
          <p className="error">Database error: {membershipError.message}</p>
          <p className="muted">Apply the Supabase database setup script, then refresh this page.</p>
        </section>
      </main>
    );
  }

  if (membership) redirect("/dashboard");
  return (
    <main className="shell auth">
      <section className="card authbox">
        <div className="brand"><span className="mark">A</span>AEVON AI</div>
        <h1 style={{ fontFamily: "Manrope" }}>Set up your business</h1>
        <p className="muted">Create your secure workspace. Your data will be isolated from other businesses.</p>
        <OnboardingForm />
      </section>
    </main>
  );
}
