"use client";

import { useState } from "react";
import { CalendarCheck, Check, Lock, ShieldCheck } from "lucide-react";
import type { Intent } from "@/lib/types";
import { formatInrShort } from "@/lib/format";
import { addEnquiry } from "@/lib/enquiries-store";
import { SaveButton } from "@/components/patterns/save-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The minimal shape the enquiry card needs — satisfied by both a sample
 *  Property and a seller Listing. */
export interface EnquiryTarget {
  id: string;
  title: string;
  locality: string;
  intent: Intent;
  priceInr: number | null;
  priceVerified?: boolean;
}

const inputClass =
  "w-full rounded-lg border bg-card px-3 py-2 text-small text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";

/**
 * The action surface on a listing. Trust-first: no number captured up front,
 * nothing auctioned to brokers, the user stays in control (Bible §14, §30).
 * A real enquiry is recorded on-device so it reaches the seller's inbox.
 */
export function EnquiryCard({ property }: { property: EnquiryTarget }) {
  const [requested, setRequested] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    addEnquiry({
      propertyId: property.id,
      propertyTitle: property.title,
      name: name.trim(),
      message: message.trim(),
    });
    setRequested(true);
  }

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-card">
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-display text-h2 font-semibold text-foreground">
          {property.priceInr ? formatInrShort(property.priceInr) : "Price —"}
          {property.intent === "rent" && property.priceInr ? (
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
        <form onSubmit={submit} className="mt-6 flex flex-col gap-3">
          <input
            aria-label="Your name (optional)"
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            autoComplete="name"
          />
          <textarea
            aria-label="Message (optional)"
            className={cn(inputClass, "min-h-16 resize-y")}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Anything you'd like to ask? (optional)"
            maxLength={400}
          />
          <Button size="lg" type="submit" className="w-full">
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
        </form>
      )}

      <div className="mt-6 flex items-start gap-2 border-t pt-4 text-small text-muted-foreground">
        <Lock className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
        <span>We never sell your number to brokers. No spam calls — ever.</span>
      </div>
    </div>
  );
}
