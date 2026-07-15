import { Check, Info, Minus, ShieldCheck } from "lucide-react";
import type { Property } from "@/lib/types";
import { trustScore } from "@/lib/trust";
import { cn } from "@/lib/utils";

/**
 * The Trust Profile for a listing: a transparent trust score plus the exact
 * factors behind it. Every number is derived from real verification attributes
 * and the breakdown is shown — trust you can audit, not a black box.
 */
export function TrustPanel({ property }: { property: Property }) {
  const { score, band, factors } = trustScore(property);
  const circumference = 2 * Math.PI * 42;
  const dash = (score / 100) * circumference;

  return (
    <section
      aria-labelledby="trust-score-heading"
      className="mt-10 overflow-hidden rounded-2xl border bg-card shadow-card"
    >
      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
        {/* Score ring */}
        <div className="relative grid size-28 shrink-0 place-items-center">
          <svg viewBox="0 0 100 100" className="size-28 -rotate-90">
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--muted)"
              strokeWidth="8"
            />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--success)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circumference}`}
            />
          </svg>
          <div className="absolute text-center">
            <span className="font-display text-h2 font-semibold text-foreground">
              {score}
            </span>
            <span className="block text-caption text-muted-foreground">
              / 100
            </span>
          </div>
        </div>

        <div>
          <h2
            id="trust-score-heading"
            className="inline-flex items-center gap-2 font-display text-h3 font-semibold text-foreground"
          >
            <ShieldCheck className="size-5 text-success" aria-hidden />
            Trust score: {band}
          </h2>
          <p className="mt-1 max-w-md text-small text-muted-foreground">
            Calculated only from what we&rsquo;ve actually verified. Here&rsquo;s
            exactly how it&rsquo;s made up — nothing hidden.
          </p>
        </div>
      </div>

      <ul className="divide-y border-t">
        {factors.map((f) => (
          <li
            key={f.label}
            className="flex items-center gap-3 px-6 py-3.5 text-small"
          >
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-full",
                f.met
                  ? "bg-success text-success-foreground"
                  : "bg-secondary text-muted-foreground",
              )}
              aria-hidden
            >
              {f.met ? <Check className="size-3.5" /> : <Minus className="size-3.5" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-medium text-foreground">{f.label}</span>
              <span className="block text-muted-foreground">{f.note}</span>
            </span>
            <span className="shrink-0 font-medium tabular-nums text-foreground">
              {f.earned}
              <span className="text-muted-foreground">/{f.max}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-start gap-2 border-t bg-secondary/40 px-6 py-4 text-caption text-muted-foreground">
        <Info className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
        <span>
          Timestamped verification history and RERA registration numbers appear
          here once tied to live records — we never show invented details.
        </span>
      </div>
    </section>
  );
}
