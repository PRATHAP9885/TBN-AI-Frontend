import type { Metadata } from "next";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { EditListingClient } from "@/components/sell/edit-listing-client";

export const metadata: Metadata = {
  title: "Edit listing",
};

export default async function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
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
            Edit listing
          </h1>
          <EditListingClient id={id} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
