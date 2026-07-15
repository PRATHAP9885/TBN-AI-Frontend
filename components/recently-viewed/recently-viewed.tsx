"use client";

import { ALL_PROPERTIES } from "@/content/properties";
import type { Property } from "@/lib/types";
import { useRecentlyViewed } from "@/lib/recently-viewed-store";
import { PropertyCard } from "@/components/patterns/property-card";
import { HoverLift } from "@/components/motion/hover-lift";

/**
 * A horizontal strip of the buyer's recently-viewed homes. Renders nothing
 * until there's something to show (and hides the current property if given).
 */
export function RecentlyViewed({
  excludeId,
  heading = "Recently viewed",
  className,
}: {
  excludeId?: string;
  heading?: string;
  className?: string;
}) {
  const { ids, hydrated } = useRecentlyViewed();
  if (!hydrated) return null;

  const homes = ids
    .filter((id) => id !== excludeId)
    .map((id) => ALL_PROPERTIES.find((p) => p.id === id))
    .filter((p): p is Property => Boolean(p));

  if (homes.length === 0) return null;

  return (
    <section aria-labelledby="recent-heading" className={className}>
      <h2
        id="recent-heading"
        className="font-display text-h3 font-semibold text-foreground"
      >
        {heading}
      </h2>
      <ul className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
        {homes.slice(0, 4).map((property) => (
          <li
            key={property.id}
            className="min-w-[78%] snap-start sm:min-w-[45%] md:min-w-0"
          >
            <HoverLift className="h-full">
              <PropertyCard property={property} className="h-full" />
            </HoverLift>
          </li>
        ))}
      </ul>
    </section>
  );
}
