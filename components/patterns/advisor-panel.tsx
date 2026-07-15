"use client";

import { AlertTriangle, CheckCircle2, Info, Sparkles } from "lucide-react";
import type { Property } from "@/lib/types";
import type { VerificationRecord } from "@/lib/verification/types";
import type { InvestmentInsight } from "@/lib/insights";
import { buildAdvice, type AdviceTone } from "@/lib/advisor";
import { useProfile } from "@/lib/profile-store";

const TONE: Record<
  AdviceTone,
  { icon: typeof Info; className: string }
> = {
  good: { icon: CheckCircle2, className: "text-success" },
  watch: { icon: AlertTriangle, className: "text-[#b4791a]" },
  info: { icon: Info, className: "text-primary" },
};

/**
 * The property advisor surface. Reads the buyer's on-device preferences and
 * combines them with the listing's real data + verification record to produce
 * honest, computed guidance. Transparent by design — it says what it's based on
 * and never pretends to decide for you.
 */
export function AdvisorPanel({
  property,
  record,
  insight,
}: {
  property: Property;
  record: VerificationRecord | null;
  insight: InvestmentInsight;
}) {
  const { profile } = useProfile();
  const advice = buildAdvice(property, record, insight, profile);

  return (
    <section
      aria-labelledby="advisor-heading"
      className="mt-10 rounded-2xl border bg-card p-6 shadow-card"
    >
      <h2
        id="advisor-heading"
        className="inline-flex items-center gap-2 font-display text-h3 font-semibold text-foreground"
      >
        <span
          className="grid size-7 place-items-center rounded-lg bg-accent/10 text-accent"
          aria-hidden
        >
          <Sparkles className="size-4" />
        </span>
        Your advisor
      </h2>
      <p className="mt-1 text-small text-muted-foreground">
        Computed from this home&rsquo;s real data and your preferences — it flags
        what to check and ask, and never decides for you.
      </p>

      <ul className="mt-5 flex flex-col gap-3">
        {advice.map((item, i) => {
          const { icon: Icon, className } = TONE[item.tone];
          return (
            <li key={i} className="flex gap-3">
              <Icon className={`mt-0.5 size-5 shrink-0 ${className}`} aria-hidden />
              <span>
                <span className="text-small font-medium text-foreground">
                  {item.title}
                </span>
                <span className="block text-small text-muted-foreground">
                  {item.detail}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
