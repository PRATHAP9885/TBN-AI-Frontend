import type { Property } from "@/lib/types";
import { PropertyCard } from "@/components/patterns/property-card";
import { HoverLift } from "@/components/motion/hover-lift";

/** The verified-results grid. Reuses the trust-forward PropertyCard. */
export function ResultsGrid({ properties }: { properties: Property[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <li key={property.id}>
          <HoverLift className="h-full">
            <PropertyCard property={property} className="h-full" />
          </HoverLift>
        </li>
      ))}
    </ul>
  );
}
