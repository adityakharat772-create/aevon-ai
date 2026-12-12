"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const error = new URLSearchParams(window.location.search).get("auth_error");
    if (error) setMsg(error);
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");

    const sb = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      setBusy(false);
      setMsg(error?.message || "Could not sign in. Please try again.");
      return;
    }

    // New accounts may not have a workspace membership yet.
    // Send them to onboarding instead of the dashboard's login redirect.
    const { data: membership, error: membershipError } = await sb
      .from("memberships")
      .select("organization_id")
      .eq("user_id", data.user.id)
      .limit(1)
      .maybeSingle();

    setBusy(false);

    if (membershipError) {
      setMsg("You are signed in, but we couldn't check your workspace yet. Please refresh and try again.");
      return;
    }

    window.location.href = membership ? "/dashboard" : "/onboarding";
  }

  return (
    <main className="shell auth">
      <section className="card authbox">
        <Link className="brand" href="/"><span className="mark">A</span>AEVON AI</Link>
        <h1 style={{ fontFamily: "Manrope" }}>Welcome back</h1>
        <p className="muted">Sign in to your business workspace.</p>
        <form onSubmit={submit}>
          <label className="label">Email</label>
          <input className="field" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
          <label className="label">Password</label>
          <input className="field" type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
          <button className="btn" disabled={busy} style={{ width: "100%" }}>{busy ? "Signing in…" : "Sign in"}</button>
          {msg && <p className="error">{msg}</p>}
        </form>
        <p className="muted">New to AEVON AI? <Link href="/signup">Create an account</Link></p>
      </section>
    </main>
  );
}
