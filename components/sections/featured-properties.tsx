import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_PROPERTIES } from "@/content/properties";
import { PropertyCard } from "@/components/patterns/property-card";
import { SectionHeading } from "@/components/patterns/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";
import { HoverLift } from "@/components/motion/hover-lift";
import { Button } from "@/components/ui/button";

/**
 * Not a listings dump — curated evidence that the inventory here is real and
 * good (Bible §12). Every card carries proof. Horizontal snap-scroll on
 * mobile, a calm grid on desktop.
 */
export function FeaturedProperties() {
  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="tbn-section bg-secondary/40"
    >
      <div className="tbn-container">
        <SectionReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              titleId="featured-heading"
              eyebrow="Verified inventory"
              title="Homes we've personally checked"
              description="A curated selection — each one verified, each price real. Browse freely; no login, no number required."
            />
            <Button variant="outline" asChild className="shrink-0">
              <Link href="/search">
                Explore all homes
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </SectionReveal>

        <ul
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
          aria-label="Featured verified properties"
        >
          {FEATURED_PROPERTIES.map((property, i) => (
            <SectionReveal
              as="li"
              key={property.id}
              delay={Math.min(i, 2) * 0.06}
              className="min-w-[78%] snap-start sm:min-w-[45%] lg:min-w-0"
            >
              <HoverLift className="h-full">
                <PropertyCard property={property} className="h-full" />
              </HoverLift>
            </SectionReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
