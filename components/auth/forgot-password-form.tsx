"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-store";
import { Button } from "@/components/ui/button";
import { authInputClass, AuthField } from "./auth-shell";

export function ForgotPasswordForm() {
  const { requestReset } = useAuth();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  /** Dev-only: the provider returns a token so we can show the link on-screen.
   *  In production the link is emailed and never returned here. */
  const [devToken, setDevToken] = useState<string | null>(null);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    const result = await requestReset(email);
    setLoading(false);
    setSent(true);
    setDevToken(result.token ?? null);
  }

  if (sent) {
    return (
      <div className="flex flex-col gap-4">
        <p className="flex items-start gap-2 rounded-lg border border-success/30 bg-success-subtle p-3 text-small text-success-strong">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
          If an account exists for {email}, a password-reset link is on its way.
        </p>
        {devToken ? (
          <p className="rounded-lg border border-[#f0c674] bg-[#fef3c7] p-3 text-small text-[#8a5a06]">
            <span className="font-semibold">Development:</span> emails aren&rsquo;t
            wired yet, so use this reset link directly —{" "}
            <Link
              href={`/reset-password?token=${devToken}`}
              className="font-medium underline"
            >
              reset your password
            </Link>
            .
          </p>
        ) : null}
        <Link
          href="/sign-in"
          className="text-center text-small font-medium text-primary hover:underline"
        >
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <AuthField label="Email" htmlFor="forgot-email">
        <input
          id="forgot-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className={authInputClass}
        />
      </AuthField>
      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? <Loader2 className="size-4 animate-spin" /> : null}
        Send reset link
      </Button>
      <Link
        href="/sign-in"
        className="text-center text-small font-medium text-primary hover:underline"
      >
        Back to sign in
      </Link>
    </form>
  );
}
