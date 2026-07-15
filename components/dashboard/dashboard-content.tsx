"use client";

import Link from "next/link";
import { ArrowRight, BellRing, Clock, Heart, Search } from "lucide-react";
import { ALL_PROPERTIES } from "@/content/properties";
import type { Property } from "@/lib/types";
import { useSaved } from "@/lib/saved-store";
import { useRecentlyViewed } from "@/lib/recently-viewed-store";
import { useAlerts } from "@/lib/alerts-store";
import { PropertyCard } from "@/components/patterns/property-card";
import { PropertyCardSkeleton } from "@/components/search/property-card-skeleton";
import { HoverLift } from "@/components/motion/hover-lift";
import { RecentlyViewed } from "@/components/recently-viewed/recently-viewed";
import { RecommendedForYou } from "@/components/recommend/recommended-for-you";
import { Button } from "@/components/ui/button";

function byIds(ids: string[]): Property[] {
  return ids
    .map((id) => ALL_PROPERTIES.find((p) => p.id === id))
    .filter((p): p is Property => Boolean(p));
}

export function DashboardContent() {
  const { saved, hydrated } = useSaved();
  const { ids: recentIds } = useRecentlyViewed();
  const { alerts } = useAlerts();

  if (!hydrated) {
    return (
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const savedHomes = byIds(saved);
  const isNew = savedHomes.length === 0 && recentIds.length === 0;

  if (isNew) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <Search className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
          Let&rsquo;s find your home
        </h2>
        <p className="mt-2 text-muted-foreground">
          Search verified homes, save the ones you like, and they&rsquo;ll
          gather here — private to you, always.
        </p>
        <Button asChild className="mt-6">
          <Link href="/search">Start searching</Link>
        </Button>
      </div>
    );
  }

  const stats = [
    {
      icon: Heart,
      label: "Saved homes",
      value: savedHomes.length,
      href: "/saved",
    },
    {
      icon: Clock,
      label: "Recently viewed",
      value: recentIds.length,
      href: recentIds[0] ? `/property/${recentIds[0]}` : "/search",
    },
    {
      icon: BellRing,
      label: "Active alerts",
      value: alerts.length,
      href: "/alerts",
    },
  ];

  return (
    <div className="mt-8 flex flex-col gap-14">
      {/* Stat tiles */}
      <dl className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group flex items-center justify-between rounded-2xl border bg-card p-5 shadow-card transition-all duration-300 hover:border-accent/30 hover:shadow-pop"
            >
              <div>
                <dt className="text-small text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-h2 font-semibold text-foreground">
                  {stat.value}
                </dd>
              </div>
              <span
                className="grid size-11 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary/10"
                aria-hidden
              >
                <Icon className="size-5" />
              </span>
            </Link>
          );
        })}
      </dl>

      {/* Saved shortlist */}
      <section aria-labelledby="dash-saved">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="dash-saved"
            className="font-display text-h3 font-semibold text-foreground"
          >
            Your saved homes
          </h2>
          {savedHomes.length > 0 && (
            <Button asChild variant="outline" size="sm">
              <Link href="/saved">
                View all ({savedHomes.length})
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          )}
        </div>
        {savedHomes.length > 0 ? (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {savedHomes.slice(0, 3).map((property) => (
              <li key={property.id}>
                <HoverLift className="h-full">
                  <PropertyCard property={property} className="h-full" />
                </HoverLift>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed bg-card/60 p-6 text-muted-foreground">
            Nothing saved yet. Tap the heart on any home to build your
            shortlist.{" "}
            <Link
              href="/search"
              className="font-medium text-primary hover:underline"
            >
              Browse homes
            </Link>
            .
          </p>
        )}
      </section>

      {/* AI recommendations — real, explainable */}
      <RecommendedForYou />

      {/* Recently viewed */}
      <RecentlyViewed heading="Pick up where you left off" />
    </div>
  );
}
