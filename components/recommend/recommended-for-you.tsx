"use client";

import { Sparkles } from "lucide-react";
import { useSaved } from "@/lib/saved-store";
import { useRecentlyViewed } from "@/lib/recently-viewed-store";
import { useProfile } from "@/lib/profile-store";
import { recommendProperties } from "@/lib/recommend";
import { PropertyCard } from "@/components/patterns/property-card";
import { HoverLift } from "@/components/motion/hover-lift";

/**
 * "Recommended for you" — real, explainable suggestions from the buyer's own
 * activity. Renders nothing until there's a signal to base a recommendation on.
 */
export function RecommendedForYou({ className }: { className?: string }) {
  const { saved, hydrated } = useSaved();
  const { ids: viewed } = useRecentlyViewed();
  const { profile } = useProfile();

  if (!hydrated) return null;

  const recos = recommendProperties({
    savedIds: saved,
    viewedIds: viewed,
    profile,
  });
  if (recos.length === 0) return null;

  return (
    <section aria-labelledby="reco-heading" className={className}>
      <div className="flex items-center gap-2">
        <span
          className="grid size-7 place-items-center rounded-lg bg-accent/10 text-accent"
          aria-hidden
        >
          <Sparkles className="size-4" />
        </span>
        <h2
          id="reco-heading"
          className="font-display text-h3 font-semibold text-foreground"
        >
          Recommended for you
        </h2>
      </div>
      <p className="mt-1 text-small text-muted-foreground">
        Based on the homes you&rsquo;ve saved and viewed — with the reason for
        each, never a black box.
      </p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recos.map(({ property, reasons }) => (
          <li key={property.id} className="flex flex-col gap-2">
            <HoverLift className="h-full">
              <PropertyCard property={property} className="h-full" />
            </HoverLift>
            {reasons.length > 0 && (
              <p className="px-1 text-caption text-muted-foreground">
                <span className="font-medium text-accent-foreground/80">
                  Why:
                </span>{" "}
                {reasons.join(" · ")}
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
