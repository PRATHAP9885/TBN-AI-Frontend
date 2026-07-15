import { Info, Sparkles, TrendingUp } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatInrFull } from "@/lib/format";
import { investmentInsights } from "@/lib/insights";

/**
 * Honest, computed investment read for a listing — price/sq.ft benchmarked
 * against real comparable verified homes. Deeper market analytics (appreciation
 * trends, rental yield) need live market feeds and are not invented here.
 */
export function InvestmentInsights({ property }: { property: Property }) {
  const insight = investmentInsights(property);

  return (
    <section
      aria-labelledby="insight-heading"
      className="mt-10 rounded-2xl border bg-card p-6 shadow-card"
    >
      <h2
        id="insight-heading"
        className="inline-flex items-center gap-2 font-display text-h3 font-semibold text-foreground"
      >
        <span
          className="grid size-7 place-items-center rounded-lg bg-accent/10 text-accent"
          aria-hidden
        >
          <Sparkles className="size-4" />
        </span>
        Investment insight
      </h2>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-secondary/40 p-4">
          <p className="text-caption uppercase tracking-wider text-muted-foreground">
            Price / sq.ft
          </p>
          <p className="mt-1 font-display text-h3 font-semibold text-foreground">
            {formatInrFull(insight.pricePerSqft)}
          </p>
        </div>
        <div className="rounded-xl border bg-secondary/40 p-4">
          <p className="text-caption uppercase tracking-wider text-muted-foreground">
            Local benchmark
          </p>
          <p className="mt-1 font-display text-h3 font-semibold text-foreground">
            {insight.peerMedianPpsf !== null
              ? formatInrFull(insight.peerMedianPpsf)
              : "—"}
          </p>
          <p className="text-caption text-muted-foreground">
            median of {insight.peerCount} comparable{" "}
            {insight.peerCount === 1 ? "home" : "homes"}
          </p>
        </div>
      </div>

      <p className="mt-4 inline-flex items-start gap-2 text-small text-foreground">
        <TrendingUp className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
        {insight.read}
      </p>

      <div className="mt-4 flex items-start gap-2 border-t pt-4 text-caption text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
        <span>
          Benchmarked against real verified listings only. Appreciation trends
          and rental-yield analytics arrive with live market data — we never
          invent them.
        </span>
      </div>
    </section>
  );
}
