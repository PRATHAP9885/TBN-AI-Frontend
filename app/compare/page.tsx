import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { CompareView } from "@/components/compare/compare-view";

export const metadata: Metadata = {
  title: "Compare homes",
  description:
    "Compare your saved verified homes side by side — price, verification, size and value, honestly.",
};

export default function ComparePage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            Decide with confidence
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            Compare your shortlist
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            Your saved homes, side by side — real prices, verification level and
            value per square foot. No spin, nothing hidden.
          </p>
          <CompareView />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
