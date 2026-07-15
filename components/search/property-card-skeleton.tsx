/**
 * Loading placeholder that mirrors the PropertyCard's shape, so the results
 * grid doesn't reflow when real cards arrive. Calm pulse, brand-tinted.
 */
export function PropertyCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-card">
      <div className="aspect-[4/3] animate-pulse bg-muted" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <div className="h-6 w-24 animate-pulse rounded-md bg-muted" />
          <div className="h-4 w-16 animate-pulse rounded-md bg-muted" />
        </div>
        <div className="h-4 w-3/4 animate-pulse rounded-md bg-muted" />
        <div className="h-3 w-1/2 animate-pulse rounded-md bg-muted" />
        <div className="mt-2 flex gap-4 border-t pt-3">
          <div className="h-3 w-14 animate-pulse rounded-md bg-muted" />
          <div className="h-3 w-14 animate-pulse rounded-md bg-muted" />
          <div className="h-3 w-14 animate-pulse rounded-md bg-muted" />
        </div>
      </div>
    </div>
  );
}
