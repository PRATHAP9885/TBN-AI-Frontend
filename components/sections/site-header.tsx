"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Menu } from "lucide-react";
import { Logo } from "@/components/patterns/logo";
import { useSaved } from "@/lib/saved-store";
import { NotificationBell } from "@/components/notifications/notification-bell";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Buy", href: "/search?intent=buy" },
  { label: "Rent", href: "/search?intent=rent" },
  { label: "Sell", href: "/#transact" },
  { label: "Why TBN", href: "/#why" },
  { label: "Help", href: "/#faq" },
];

/**
 * `variant="overlay"` (default) lets the header sit transparently over the
 * dark homepage hero and turn to glass on scroll. `variant="solid"` forces
 * the opaque glass treatment from the top — for content pages like /search
 * that have no dark hero behind the bar.
 */
export function SiteHeader({
  variant = "overlay",
}: {
  variant?: "overlay" | "solid";
}) {
  const [scrolled, setScrolled] = useState(false);
  const solid = variant === "solid" || scrolled;
  const { count, hydrated } = useSaved();

  const savedLink = (
    <Link
      href="/saved"
      aria-label={
        hydrated && count > 0 ? `Saved homes, ${count}` : "Saved homes"
      }
      className={cn(
        "relative grid size-9 place-items-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        solid
          ? "text-foreground hover:bg-secondary"
          : "text-primary-foreground hover:bg-white/10",
      )}
    >
      <Heart className="size-5" aria-hidden />
      {hydrated && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 grid min-w-[1rem] place-items-center rounded-full bg-accent px-1 text-[0.625rem] font-semibold leading-4 text-accent-foreground">
          {count}
        </span>
      )}
    </Link>
  );

  useEffect(() => {
    if (variant === "solid") return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        solid
          ? "border-b border-border/70 bg-background/70 shadow-[0_1px_0_0_rgba(255,255,255,0.5)_inset,0_8px_30px_-12px_rgba(11,31,58,0.18)] backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-background/60"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="tbn-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="The Bharat Nivas — home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Logo onDark={!solid} />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-small font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                solid
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-primary-foreground/75 hover:text-primary-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <NotificationBell solid={solid} />
          {savedLink}
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              !solid &&
                "text-primary-foreground/90 hover:bg-white/10 hover:text-primary-foreground",
            )}
          >
            Sign in
          </Button>
          <Button
            size="sm"
            asChild
            className={cn(!solid && "bg-white text-primary hover:bg-white/90")}
          >
            <Link href="/#transact">List your property</Link>
          </Button>
        </div>

        {/* Mobile nav */}
        <div className="flex items-center gap-1 lg:hidden">
          <NotificationBell solid={solid} />
          {savedLink}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-2">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.label}>
                    <Link
                      href={link.href}
                      className="rounded-lg px-3 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 p-4">
                <Button variant="outline" className="w-full">
                  Sign in
                </Button>
                <SheetClose asChild>
                  <Button className="w-full" asChild>
                    <Link href="/#transact">List your property</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
