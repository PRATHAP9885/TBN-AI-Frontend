import { SiteHeader } from "@/components/sections/site-header";
import { PropertyCardSkeleton } from "@/components/search/property-card-skeleton";

/**
 * Route-level loading UI. Streamed in while the results render, so navigation
 * to /search is instant and never shows a blank screen.
 */
export default function SearchLoading() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main className="flex-1">
        <div className="border-b bg-secondary/30">
          <div className="tbn-container py-6">
            <div className="h-[4.5rem] w-full animate-pulse rounded-2xl bg-muted" />
          </div>
        </div>
        <div className="tbn-container py-8">
          <div className="flex flex-wrap gap-2.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-9 w-28 animate-pulse rounded-lg bg-muted"
              />
            ))}
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <PropertyCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
