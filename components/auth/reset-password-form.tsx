"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-store";
import { Button } from "@/components/ui/button";
import { authInputClass, AuthField } from "./auth-shell";

export function ResetPasswordForm({ token }: { token?: string }) {
  const router = useRouter();
  const { resetPassword } = useAuth();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (!token) {
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-small text-destructive">
        This reset link is missing its token. Request a new one from{" "}
        <Link href="/forgot-password" className="font-medium underline">
          forgot password
        </Link>
        .
      </p>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const result = await resetPassword(token!, password);
    setLoading(false);
    if (!result.ok) {
      setError(result.error ?? "Could not reset password.");
      return;
    }
    setDone(true);
    setTimeout(() => router.replace("/sign-in"), 1600);
  }

  if (done) {
    return (
      <p className="flex items-start gap-2 rounded-lg border border-success/30 bg-success-subtle p-3 text-small text-success-strong">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
        Password updated. Taking you to sign in…
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {error ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-small text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}
      <AuthField label="New password" htmlFor="reset-password">
        <input
          id="reset-password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
          className={authInputClass}
        />
      </AuthField>
      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? <Loader2 className="size-4 animate-spin" /> : null}
        Set new password
      </Button>
    </form>
  );
}
