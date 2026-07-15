"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-store";
import { defaultRouteForRole, ROLES, type Role } from "@/lib/auth/types";
import { Button } from "@/components/ui/button";
import { authInputClass, AuthField } from "./auth-shell";
import { GoogleButton } from "./google-button";

export function SignUpForm({ next }: { next?: string }) {
  const router = useRouter();
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("buyer");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const result = await signUp({ name, email, password, role, remember });
    setLoading(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.replace(next || defaultRouteForRole(result.session.user.role));
  }

  const signInHref = next
    ? `/sign-in?next=${encodeURIComponent(next)}`
    : "/sign-in";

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
        <AuthField label="Full name" htmlFor="signup-name">
          <input
            id="signup-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={authInputClass}
          />
        </AuthField>

        <AuthField label="Email" htmlFor="signup-email">
          <input
            id="signup-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className={authInputClass}
          />
        </AuthField>

        <AuthField label="Password" htmlFor="signup-password">
          <input
            id="signup-password"
            type="password"
            required
            autoComplete="new-password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            className={authInputClass}
          />
        </AuthField>

        <AuthField label="I'm joining as" htmlFor="signup-role">
          <select
            id="signup-role"
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className={`${authInputClass} cursor-pointer`}
          >
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label} — {r.description}
              </option>
            ))}
          </select>
        </AuthField>

        <label className="flex cursor-pointer items-center gap-2 text-small text-muted-foreground">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="size-4 cursor-pointer accent-[var(--primary)]"
          />
          Keep me signed in for 30 days
        </label>

        <Button type="submit" size="lg" disabled={loading} className="w-full">
          {loading ? <Loader2 className="size-4 animate-spin" /> : null}
          Create account
        </Button>
      </form>

      <p className="text-center text-small text-muted-foreground">
        Already have an account?{" "}
        <Link href={signInHref} className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
