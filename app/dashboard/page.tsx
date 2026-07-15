import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { DashboardContent } from "@/components/dashboard/dashboard-content";

export const metadata: Metadata = {
  title: "Your dashboard",
  description:
    "Your saved homes, recent views and property alerts — private to you, in one place.",
};

export default function DashboardPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Your space
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            Welcome back
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            Everything you&rsquo;re tracking, in one private place — no login
            needed, nothing shared with brokers.
          </p>
          <DashboardContent />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
