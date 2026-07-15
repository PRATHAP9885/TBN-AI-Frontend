"use client";

import Link from "next/link";
import { Inbox, MessageSquare, Trash2 } from "lucide-react";
import { removeEnquiry, useEnquiries } from "@/lib/enquiries-store";
import { useListings } from "@/lib/listings-store";
import { Button } from "@/components/ui/button";

function relativeTime(ts: number): string {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  return `${Math.round(hrs / 24)} day(s) ago`;
}

export function EnquiryInbox({ id }: { id: string }) {
  const { enquiries, hydrated } = useEnquiries();
  const { listings } = useListings();

  if (!hydrated) {
    return (
      <div className="mt-8 flex flex-col gap-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    );
  }

  const listing = listings.find((l) => l.id === id);
  const mine = enquiries.filter((e) => e.propertyId === id);

  return (
    <>
      {listing && (
        <p className="mt-4 text-lead text-muted-foreground">
          For{" "}
          <span className="font-medium text-foreground">{listing.title}</span>
        </p>
      )}

      {mine.length === 0 ? (
        <div className="mx-auto mt-8 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
          <span
            className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
            aria-hidden
          >
            <Inbox className="size-7" />
          </span>
          <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
            No enquiries yet
          </h2>
          <p className="mt-2 text-muted-foreground">
            When a buyer requests a viewing, it lands here — with their message,
            on your terms. No brokers in between.
          </p>
          <Button asChild className="mt-6" variant="outline">
            <Link href={`/listing/${id}`}>View your live listing</Link>
          </Button>
        </div>
      ) : (
        <ul className="mt-8 flex flex-col gap-3">
          {mine.map((e) => (
            <li
              key={e.id}
              className="flex gap-4 rounded-2xl border bg-card p-5 shadow-card"
            >
              <span
                className="grid size-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"
                aria-hidden
              >
                <MessageSquare className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium text-foreground">
                    {e.name || "A buyer"}
                  </p>
                  <span className="shrink-0 text-caption text-muted-foreground">
                    {relativeTime(e.createdAt)}
                  </span>
                </div>
                <p className="mt-1 text-small text-muted-foreground">
                  {e.message || "Requested a viewing."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeEnquiry(e.id)}
                aria-label="Delete enquiry"
                className="grid size-8 shrink-0 cursor-pointer place-items-center self-start rounded-lg border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
