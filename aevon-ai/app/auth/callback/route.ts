import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const authError =
    url.searchParams.get("error_description") ||
    url.searchParams.get("error");

  if (authError) {
    const destination = new URL("/login", url.origin);
    destination.searchParams.set("auth_error", authError);
    return NextResponse.redirect(destination);
  }

  if (!code) {
    const destination = new URL("/login", url.origin);
    destination.searchParams.set(
      "auth_error",
      "The confirmation link is missing its verification code. Please request a new confirmation email."
    );
    return NextResponse.redirect(destination);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    const destination = new URL("/login", url.origin);
    destination.searchParams.set("auth_error", error.message);
    return NextResponse.redirect(destination);
  }

  return NextResponse.redirect(new URL("/onboarding", url.origin));
}
