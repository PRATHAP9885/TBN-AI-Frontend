"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-store";
import { defaultRouteForRole, type Role } from "@/lib/auth/types";
import { Logo } from "@/components/patterns/logo";
import { Button } from "@/components/ui/button";

/**
 * Client-side guard for a protected area. Middleware already blocks
 * unauthenticated access at the edge; this adds role enforcement and a graceful
 * fallback (e.g. cookie present but session cleared).
 */
export function RoleGate({
  roles,
  children,
}: {
  roles?: Role[];
  children: React.ReactNode;
}) {
  const { user, status } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace(`/sign-in?next=${encodeURIComponent(pathname)}`);
    }
  }, [status, pathname, router]);

  if (status === "loading" || status === "unauthenticated") {
    return (
      <div className="grid min-h-svh place-items-center">
        <Loader2 className="size-6 animate-spin text-muted-foreground" aria-hidden />
      </div>
    );
  }

  if (roles && user && !roles.includes(user.role)) {
    return (
      <main className="flex min-h-svh flex-col items-center justify-center px-4 py-10 text-center">
        <Link href="/" aria-label="The Bharat Nivas — home" className="mb-8">
          <Logo />
        </Link>
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <ShieldAlert className="size-7" />
        </span>
        <h1 className="mt-5 font-display text-h2 font-semibold text-foreground">
          You don&rsquo;t have access to this area
        </h1>
        <p className="mt-2 max-w-md text-muted-foreground">
          This workspace is for{" "}
          {roles.map((r) => r).join(" and ")} accounts. You&rsquo;re signed in as
          a {user.role}.
        </p>
        <Button asChild className="mt-6">
          <Link href={defaultRouteForRole(user.role)}>Go to your dashboard</Link>
        </Button>
      </main>
    );
  }

  return <>{children}</>;
}
