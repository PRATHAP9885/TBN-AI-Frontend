"use client";

import { useState } from "react";
import { CalendarCheck, Check, Lock, ShieldCheck } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatInrShort } from "@/lib/format";
import { SaveButton } from "@/components/patterns/save-button";
import { Button } from "@/components/ui/button";

/**
 * The action surface on a listing. Trust-first: no number is captured up front,
 * nothing is auctioned to brokers, and the user is told plainly that they stay
 * in control. Interest is expressed on their terms (Bible §14, §30).
 */
export function EnquiryCard({ property }: { property: Property }) {
  const [requested, setRequested] = useState(false);

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-card">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-display text-h2 font-semibold text-foreground">
          {formatInrShort(property.priceInr)}
          {property.intent === "rent" ? (
            <span className="text-base font-normal text-muted-foreground">
              {" "}
              /mo
            </span>
          ) : null}
        </p>
        {property.priceVerified ? (
          <span className="inline-flex items-center gap-1 text-small font-medium text-success-strong">
            <ShieldCheck className="size-4 text-success" aria-hidden />
            Price verified
          </span>
        ) : null}
      </div>
      <p className="mt-1 text-small text-muted-foreground">
        The real, all-in ask — no bait pricing.
      </p>

      {requested ? (
        <div className="mt-6 rounded-xl border border-success/30 bg-success-subtle p-4">
          <p className="inline-flex items-center gap-2 text-small font-semibold text-success-strong">
            <Check className="size-4 text-success" aria-hidden />
            Interest noted
          </p>
          <p className="mt-1.5 text-small text-success-strong/90">
            Your contact details are never shared with brokers. You decide who
            reaches you, and when.
          </p>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          <Button
            size="lg"
            className="w-full"
            onClick={() => setRequested(true)}
          >
            <CalendarCheck className="size-4" aria-hidden />
            Request a viewing
          </Button>
          <div className="flex items-center gap-2">
            <SaveButton
              propertyId={property.id}
              label={`${property.title} in ${property.locality}`}
            />
            <span className="text-small text-muted-foreground">
              Save to compare with family later
            </span>
          </div>
        </div>
      )}

      <div className="mt-6 flex items-start gap-2 border-t pt-4 text-small text-muted-foreground">
        <Lock className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
        <span>
          We never sell your number to brokers. No spam calls — ever.
        </span>
      </div>
    </div>
  );
}
