"use client";

import type { ReactNode } from "react";

/**
 * Client-side app providers. The saved-homes store is a module-level external
 * store (no provider needed), but this wrapper is the home for future
 * client-context providers (toasts, preferences, etc.).
 */
export function Providers({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
