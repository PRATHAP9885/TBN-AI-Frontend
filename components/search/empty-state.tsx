import Link from "next/link";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecommendedForYou } from "@/components/recommend/recommended-for-you";

/**
 * Never a dead end (Bible §25). An empty result is framed honestly — we keep
 * the list short because everything on it is genuinely verified — and always
 * offers a clear way forward.
 */
export function EmptyState({ query }: { query: string }) {
  return (
    <>
    <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
      <span
        className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
        aria-hidden
      >
        <SearchX className="size-7" />
      </span>
      <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
        No verified homes match yet
      </h2>
      <p className="mt-2 text-muted-foreground">
        {query ? (
          <>
            Nothing matched{" "}
            <span className="font-medium text-foreground">
              &ldquo;{query}&rdquo;
            </span>{" "}
            with these filters.{" "}
          </>
        ) : null}
        We only ever show homes we&rsquo;ve actually verified — so a narrow
        search can come up empty. Try widening it.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/search">Browse all verified homes</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/#featured">See featured homes</Link>
        </Button>
      </div>
    </div>
    <RecommendedForYou className="mt-14" />
    </>
  );
}
