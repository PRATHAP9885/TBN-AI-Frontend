import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { AlertsList } from "@/components/alerts/alerts-list";

export const metadata: Metadata = {
  title: "Property alerts",
  description:
    "Your saved searches — check back for new verified matches. Private to you, no spam.",
};

export default function AlertsPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Stay in the loop
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            Property alerts
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            Saved searches you care about — with a live count of verified homes
            that match right now.
          </p>
          <AlertsList />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
