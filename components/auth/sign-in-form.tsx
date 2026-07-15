"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-store";
import { defaultRouteForRole } from "@/lib/auth/types";
import { Button } from "@/components/ui/button";
import { authInputClass, AuthField } from "./auth-shell";
import { GoogleButton } from "./google-button";

export function SignInForm({ next }: { next?: string }) {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const result = await signIn({ email, password, remember });
    setLoading(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.replace(next || defaultRouteForRole(result.session.user.role));
  }

  const signUpHref = next
    ? `/sign-up?next=${encodeURIComponent(next)}`
    : "/sign-up";

  return (
    <div className="flex flex-col gap-5">
      <GoogleButton onError={setError} onSuccess={() => router.replace(next || "/dashboard")} />

      <div className="flex items-center gap-3 text-caption text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or
        <span className="h-px flex-1 bg-border" />
      </div>

      {error ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-small text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
          {error}
        </p>
      ) : null}

      <form onSubmit={submit} className="flex flex-col gap-4">
        <AuthField label="Email" htmlFor="signin-email">
          <input
            id="signin-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className={authInputClass}
          />
        </AuthField>

        <AuthField
          label="Password"
          htmlFor="signin-password"
          hint={
            <Link
              href="/forgot-password"
              className="text-small font-medium text-primary hover:underline"
            >
              Forgot?
            </Link>
          }
        >
          <input
            id="signin-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={authInputClass}
          />
        </AuthField>

        <label className="flex cursor-pointer items-center gap-2 text-small text-muted-foreground">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="size-4 cursor-pointer accent-[var(--primary)]"
          />
          Remember me for 30 days
        </label>

        <Button type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? <Loader2 className="size-4 animate-spin" /> : null}
          Sign in
        </Button>
      </form>

      <p className="text-center text-small text-muted-foreground">
        New to The Bharat Nivas?{" "}
        <Link href={signUpHref} className="font-medium text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
