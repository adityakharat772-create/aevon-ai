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
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      setBusy(false);
      setMsg(error.message);
      return;
    }

    // Let the server-rendered onboarding page decide whether this user
    // already has a workspace. Avoid a client-side memberships query here:
    // RLS/schema errors previously trapped signed-in users on the login page.
    window.location.replace("/onboarding");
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
