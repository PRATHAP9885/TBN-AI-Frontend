"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Listing, VerificationLevel } from "@/lib/types";
import { updateListing, useListings } from "@/lib/listings-store";
import { formatInrShort, VERIFICATION_META } from "@/lib/format";
import { VerificationBadge } from "@/components/patterns/verification-badge";
import { cn } from "@/lib/utils";

const LEVELS: VerificationLevel[] = [
  "physically-verified",
  "documents-checked",
  "rera-matched",
  "owner-listed",
];

const selectClass =
  "cursor-pointer rounded-lg border bg-card px-3 py-2 text-small text-foreground shadow-xs outline-none transition-colors hover:border-accent/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";

export function VerificationQueue() {
  const { listings, hydrated } = useListings();

  if (!hydrated) {
    return (
      <div className="mt-8 flex flex-col gap-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    );
  }

  const published = listings.filter((l) => l.status === "published");
  const pending = published.filter((l) => !l.verification);
  const verified = published.filter((l) => l.verification);

  if (published.length === 0) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <ShieldCheck className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
          Nothing to verify yet
        </h2>
        <p className="mt-2 text-muted-foreground">
          Published listings arrive here for a human check before their badge
          goes live to buyers.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-col gap-10">
      <section>
        <h2 className="font-display text-h3 font-semibold text-foreground">
          Awaiting verification{" "}
          <span className="text-muted-foreground">({pending.length})</span>
        </h2>
        {pending.length === 0 ? (
          <p className="mt-4 rounded-xl border border-dashed bg-card/60 p-6 text-muted-foreground">
            All caught up — every published listing has been checked.
          </p>
        ) : (
          <ul className="mt-5 flex flex-col gap-3">
            {pending.map((l) => (
              <QueueRow key={l.id} listing={l} />
            ))}
          </ul>
        )}
      </section>

      {verified.length > 0 && (
        <section>
          <h2 className="font-display text-h3 font-semibold text-foreground">
            Verified{" "}
            <span className="text-muted-foreground">({verified.length})</span>
          </h2>
          <ul className="mt-5 flex flex-col gap-3">
            {verified.map((l) => (
              <QueueRow key={l.id} listing={l} verified />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function QueueRow({
  listing,
  verified = false,
}: {
  listing: Listing;
  verified?: boolean;
}) {
  const cover = listing.photos[0];
  return (
    <li className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-card sm:flex-row sm:items-center">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg sm:size-20 sm:aspect-auto">
        {cover ? (
          <Image
            src={cover}
            alt={listing.title || "Listing"}
            fill
            sizes="80px"
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="grid size-full place-items-center bg-secondary text-caption text-muted-foreground">
            No photo
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <Link
          href={`/listing/${listing.id}`}
          className="truncate font-medium text-foreground hover:text-primary hover:underline"
        >
          {listing.title || "Untitled listing"}
        </Link>
        <p className="mt-0.5 truncate text-small text-muted-foreground">
          {listing.priceInr ? formatInrShort(listing.priceInr) : "Price —"}
          {listing.locality ? ` · ${listing.locality}, ${listing.city}` : ""}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        {verified && listing.verification ? (
          <>
            <VerificationBadge level={listing.verification} size="sm" />
            <button
              type="button"
              onClick={() => updateListing(listing.id, { verification: undefined })}
              className="text-small font-medium text-muted-foreground transition-colors hover:text-destructive"
            >
              Revoke
            </button>
          </>
        ) : (
          <>
            <label className="sr-only" htmlFor={`verify-${listing.id}`}>
              Assign verification level
            </label>
            <select
              id={`verify-${listing.id}`}
              className={cn(selectClass, "max-w-[13rem]")}
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  updateListing(listing.id, {
                    verification: e.target.value as VerificationLevel,
                  });
                }
              }}
            >
              <option value="" disabled>
                Mark as…
              </option>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {VERIFICATION_META[lvl].label}
                </option>
              ))}
            </select>
          </>
        )}
      </div>
    </li>
  );
}
