"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getListing } from "@/lib/listings-store";
import { ListingWizard } from "./listing-wizard";
import { Button } from "@/components/ui/button";

/**
 * Renders the editing wizard only after hydration, so server HTML (which can't
 * read localStorage) never mismatches the client's prefilled form.
 */
export function EditListingClient({ id }: { id: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return <div className="mt-8 h-96 animate-pulse rounded-2xl bg-muted" />;
  }

  if (!getListing(id)) {
    return (
      <div className="mx-auto mt-8 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <h2 className="font-display text-h3 font-semibold text-foreground">
          Listing not found
        </h2>
        <p className="mt-2 text-muted-foreground">
          It may have been deleted, or it lives on another device.
        </p>
        <Button asChild className="mt-6">
          <Link href="/sell">Back to your listings</Link>
        </Button>
      </div>
    );
  }

  return <ListingWizard editingId={id} />;
}
