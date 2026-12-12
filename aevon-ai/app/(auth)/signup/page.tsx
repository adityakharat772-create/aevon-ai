"use client";
import Link from "next/link";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    const sb = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
    const { data, error } = await sb.auth.signUp({ email, password });
    setBusy(false);

    if (error) {
      setMsg(error.message);
      return;
    }

    if (data.session) {
      window.location.href = "/onboarding";
      return;
    }

    setMsg("Email confirmation is still enabled for this Supabase project. Turn off Confirm email in Supabase Authentication settings to allow instant sign-in after sign-up.");
  }

  return (
    <main className="shell auth">
      <section className="card authbox">
        <Link className="brand" href="/"><span className="mark">A</span>AEVON AI</Link>
        <h1 style={{ fontFamily: "Manrope" }}>Create your workspace</h1>
        <p className="muted">Create your account with your email and password.</p>
        <form onSubmit={submit}>
          <label className="label">Email</label>
          <input className="field" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
          <label className="label">Password (at least 8 characters)</label>
          <input className="field" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} />
          <button className="btn" disabled={busy} style={{ width: "100%" }}>{busy ? "Creating account…" : "Create account"}</button>
          {msg && <p className="error">{msg}</p>}
        </form>
        <p className="muted">Already registered? <Link href="/login">Sign in</Link></p>
      </section>
    </main>
  );
}
