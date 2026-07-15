import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { MyListings } from "@/components/sell/my-listings";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Your listings",
  description:
    "Manage your property listings — drafts and published — on The Bharat Nivas.",
};

export default function SellPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-caption font-semibold uppercase tracking-[0.14em] text-accent-foreground/70">
                <span className="h-px w-6 bg-accent" aria-hidden />
                For owners &amp; agents
              </p>
              <h1 className="mt-3 font-display text-h1 font-semibold text-foreground">
                Your listings
              </h1>
              <p className="mt-3 max-w-2xl text-lead text-muted-foreground">
                Draft, publish and manage your homes — in front of verified,
                serious buyers.
              </p>
            </div>
            <Button asChild className="shrink-0">
              <Link href="/sell/new">
                <Plus className="size-4" />
                List a property
              </Link>
            </Button>
          </div>
          <MyListings />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
