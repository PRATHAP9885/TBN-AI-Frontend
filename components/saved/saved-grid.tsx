"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { ALL_PROPERTIES } from "@/content/properties";
import { useSaved } from "@/lib/saved-store";
import { PropertyCard } from "@/components/patterns/property-card";
import { PropertyCardSkeleton } from "@/components/search/property-card-skeleton";
import { HoverLift } from "@/components/motion/hover-lift";
import { Button } from "@/components/ui/button";

export function SavedGrid() {
  const { saved, hydrated } = useSaved();

  if (!hydrated) {
    return (
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // `saved` is newest-first; preserve that order.
  const homes = saved
    .map((id) => ALL_PROPERTIES.find((p) => p.id === id))
    .filter((p): p is (typeof ALL_PROPERTIES)[number] => Boolean(p));

  if (homes.length === 0) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <Heart className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
          No saved homes yet
        </h2>
        <p className="mt-2 text-muted-foreground">
          Tap the heart on any home to keep it here — then compare your
          shortlist with family, on your own time. Nothing is shared with
          brokers.
        </p>
        <Button asChild className="mt-6">
          <Link href="/search">Browse verified homes</Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <p className="text-small text-muted-foreground">
          <span className="font-semibold text-foreground">{homes.length}</span>{" "}
          saved {homes.length === 1 ? "home" : "homes"}
        </p>
        {homes.length >= 2 && (
          <Button asChild variant="outline" size="sm">
            <Link href="/compare">Compare shortlist</Link>
          </Button>
        )}
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {homes.map((property) => (
          <li key={property.id}>
            <HoverLift className="h-full">
              <PropertyCard property={property} className="h-full" />
            </HoverLift>
          </li>
        ))}
      </ul>
    </>
  );
}
