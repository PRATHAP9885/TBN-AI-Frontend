"use client";

import Link from "next/link";
import Image from "next/image";
import {
  BarChart3,
  ExternalLink,
  Inbox,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import type { Listing } from "@/lib/types";
import { removeListing, useListings } from "@/lib/listings-store";
import { formatInrShort } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function relativeTime(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.round(hrs / 24);
  return `${days} day${days === 1 ? "" : "s"} ago`;
}

export function MyListings() {
  const { listings, hydrated } = useListings();

  if (!hydrated) {
    return (
      <div className="mt-8 flex flex-col gap-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <Plus className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
          List your first home
        </h2>
        <p className="mt-2 text-muted-foreground">
          It takes a few minutes. Reach verified, serious buyers — never a
          brokered crowd.
        </p>
        <Button asChild className="mt-6">
          <Link href="/sell/new">List a property</Link>
        </Button>
      </div>
    );
  }

  const published = listings.filter((l) => l.status === "published");
  const drafts = listings.filter((l) => l.status === "draft");

  return (
    <div className="mt-8 flex flex-col gap-10">
      {published.length > 0 && (
        <Section title="Published" count={published.length}>
          {published.map((l) => (
            <ListingRow key={l.id} listing={l} />
          ))}
        </Section>
      )}
      {drafts.length > 0 && (
        <Section title="Drafts" count={drafts.length}>
          {drafts.map((l) => (
            <ListingRow key={l.id} listing={l} />
          ))}
        </Section>
      )}
    </div>
  );
}

function Section({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-h3 font-semibold text-foreground">
        {title}{" "}
        <span className="text-muted-foreground">({count})</span>
      </h2>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </section>
  );
}

function ListingRow({ listing }: { listing: Listing }) {
  const cover = listing.photos[0];
  const published = listing.status === "published";
  return (
    <li className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-card sm:flex-row sm:items-center">
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg sm:size-24 sm:aspect-auto">
        {cover ? (
          <Image
            src={cover}
            alt={listing.title || "Listing photo"}
            fill
            sizes="96px"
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
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-caption font-medium",
              published
                ? "bg-success-subtle text-success-strong"
                : "bg-secondary text-muted-foreground",
            )}
          >
            {published ? "Published" : "Draft"}
          </span>
          <span className="text-caption text-muted-foreground">
            Updated {relativeTime(listing.updatedAt)}
          </span>
        </div>
        <p className="mt-1 truncate font-medium text-foreground">
          {listing.title || "Untitled listing"}
        </p>
        <p className="mt-0.5 truncate text-small text-muted-foreground">
          {listing.priceInr ? formatInrShort(listing.priceInr) : "Price —"}
          {listing.intent === "rent" && listing.priceInr ? " /mo" : ""}
          {listing.locality ? ` · ${listing.locality}, ${listing.city}` : ""}
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {published && (
          <>
            <Button asChild variant="ghost" size="sm">
              <Link href={`/listing/${listing.id}`}>
                <ExternalLink className="size-4" />
                View
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href={`/sell/${listing.id}/analytics`}>
                <BarChart3 className="size-4" />
                Analytics
              </Link>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link href={`/sell/${listing.id}/enquiries`}>
                <Inbox className="size-4" />
                Enquiries
              </Link>
            </Button>
          </>
        )}
        <Button asChild variant="outline" size="sm">
          <Link href={`/sell/${listing.id}/edit`}>
            <Pencil className="size-4" />
            Edit
          </Link>
        </Button>
        <button
          type="button"
          onClick={() => {
            if (confirm("Delete this listing? This can't be undone.")) {
              removeListing(listing.id);
            }
          }}
          aria-label={`Delete ${listing.title || "listing"}`}
          className="grid size-8 cursor-pointer place-items-center rounded-lg border text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Trash2 className="size-4" aria-hidden />
        </button>
      </div>
    </li>
  );
}
