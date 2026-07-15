import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { ListingWizard } from "@/components/sell/listing-wizard";

export const metadata: Metadata = {
  title: "List your property",
  description:
    "List your home on The Bharat Nivas — honest, verified, and in front of serious, intent-led buyers.",
};

export default function NewListingPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
            <span className="h-px w-6 bg-accent" aria-hidden />
            For owners &amp; agents
          </p>
          <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
            List your property
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
            A few honest details put your home in front of verified, intent-led
            buyers — not a dozen brokers. Your progress saves as a draft
            automatically.
          </p>
          <ListingWizard />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
