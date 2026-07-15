import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { SavedGrid } from "@/components/saved/saved-grid";

export const metadata: Metadata = {
  title: "Saved homes",
  description:
    "Your shortlist of verified homes — saved on this device, private to you, never shared with brokers.",
};

export default function SavedPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Your shortlist
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            Saved homes
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            Kept privately on your device — compare with family on your own
            time. No login, nothing shared with brokers.
          </p>
          <SavedGrid />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
