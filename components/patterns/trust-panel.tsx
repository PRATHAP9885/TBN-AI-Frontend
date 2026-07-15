import { Check, Minus, ShieldCheck } from "lucide-react";
import type { TrustScore } from "@/lib/trust";
import type { VerificationSource } from "@/lib/verification/types";
import { DevDataBadge } from "./dev-data-badge";
import { cn } from "@/lib/utils";

/**
 * The Trust Profile: a transparent trust score plus the exact factors behind
 * it. Takes a pre-computed score (from the trust engine over a verification
 * record) so it's decoupled from the data source — seeded or live, same panel.
 */
export function TrustPanel({
  score: { score, band, factors },
  source,
}: {
  score: TrustScore;
  source?: VerificationSource;
}) {
  const circumference = 2 * Math.PI * 42;
  const dash = (score / 100) * circumference;

  return (
    <section
      aria-labelledby="trust-score-heading"
      className="mt-10 overflow-hidden rounded-2xl border bg-card shadow-card"
    >
      <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center">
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
          {source === "dev-seed" && <DevDataBadge className="mt-3" />}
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
              {f.met ? (
                <Check className="size-3.5" />
              ) : (
                <Minus className="size-3.5" />
              )}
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
    </section>
  );
}
