import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/patterns/logo";

export const authInputClass =
  "w-full rounded-lg border bg-background px-3 py-2.5 text-base text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground hover:border-accent/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";

export function AuthField({
  label,
  htmlFor,
  children,
  hint,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={htmlFor} className="text-small font-medium text-foreground">
          {label}
        </label>
        {hint}
      </div>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

/** Minimal, focused layout for authentication screens. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-secondary/30 px-4 py-10">
      <Link
        href="/"
        aria-label="The Bharat Nivas — home"
        className="mb-8 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <Logo />
      </Link>
      <div className="w-full max-w-md rounded-2xl border bg-card p-7 shadow-card sm:p-8">
        <h1 className="font-display text-h2 font-semibold text-foreground">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1.5 text-muted-foreground">{subtitle}</p>
        ) : null}
        <div className="mt-6">{children}</div>
      </div>
      {footer ? (
        <p className="mt-6 text-small text-muted-foreground">{footer}</p>
      ) : null}
    </main>
  );
}
