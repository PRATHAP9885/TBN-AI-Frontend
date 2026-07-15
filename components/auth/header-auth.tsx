"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LayoutDashboard, LogOut, User as UserIcon } from "lucide-react";
import { useAuth } from "@/lib/auth/auth-store";
import { defaultRouteForRole } from "@/lib/auth/types";
import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

/** Desktop header auth: a Sign in link, or a user menu with sign out. */
export function HeaderAuth({ solid }: { solid: boolean }) {
  const { user, status, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onDown(e: PointerEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (status !== "authenticated" || !user) {
    return (
      <Link
        href="/sign-in"
        className={cn(
          "rounded-lg px-3 py-2 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          solid
            ? "text-muted-foreground hover:text-foreground"
            : "text-primary-foreground/90 hover:text-primary-foreground",
        )}
      >
        Sign in
      </Link>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          "flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          solid ? "hover:bg-secondary" : "hover:bg-white/10",
        )}
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-caption font-semibold text-primary-foreground">
          {user.name.charAt(0).toUpperCase()}
        </span>
        <span
          className={cn(
            "hidden max-w-[7rem] truncate text-small font-medium xl:block",
            solid ? "text-foreground" : "text-primary-foreground",
          )}
        >
          {user.name.split(" ")[0]}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-pop"
        >
          <div className="border-b px-4 py-3">
            <p className="truncate font-medium text-foreground">{user.name}</p>
            <p className="truncate text-caption text-muted-foreground">
              {user.email}
            </p>
            <span className="mt-1.5 inline-block rounded-full bg-secondary px-2 py-0.5 text-caption font-medium capitalize text-primary">
              {user.role}
            </span>
          </div>
          <div className="p-1">
            <Link
              role="menuitem"
              href={defaultRouteForRole(user.role)}
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-small text-foreground transition-colors hover:bg-secondary/60"
            >
              <LayoutDashboard className="size-4 text-muted-foreground" aria-hidden />
              Dashboard
            </Link>
            <Link
              role="menuitem"
              href="/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-small text-foreground transition-colors hover:bg-secondary/60"
            >
              <UserIcon className="size-4 text-muted-foreground" aria-hidden />
              Profile &amp; preferences
            </Link>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                signOut();
                setOpen(false);
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-small text-foreground transition-colors hover:bg-secondary/60"
            >
              <LogOut className="size-4 text-muted-foreground" aria-hidden />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/** Mobile (sheet) auth: full-width sign in, or user block with sign out. */
export function MobileAuth() {
  const { user, status, signOut } = useAuth();

  if (status === "authenticated" && user) {
    return (
      <div className="flex flex-col gap-2">
        <div className="px-1 pb-1">
          <p className="truncate font-medium text-foreground">{user.name}</p>
          <p className="truncate text-caption text-muted-foreground">
            {user.email}
          </p>
        </div>
        <SheetClose asChild>
          <Button asChild variant="outline" className="w-full">
            <Link href={defaultRouteForRole(user.role)}>Dashboard</Link>
          </Button>
        </SheetClose>
        <Button className="w-full" onClick={signOut}>
          <LogOut className="size-4" />
          Sign out
        </Button>
      </div>
    );
  }

  return (
    <SheetClose asChild>
      <Button asChild variant="outline" className="w-full">
        <Link href="/sign-in">Sign in</Link>
      </Button>
    </SheetClose>
  );
}
