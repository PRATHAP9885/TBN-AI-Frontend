"use client";

import Link from "next/link";
import {
  Check,
  Heart,
  Inbox,
  Info,
  Pencil,
  ShieldCheck,
  X,
} from "lucide-react";
import { useListings } from "@/lib/listings-store";
import { useEnquiries } from "@/lib/enquiries-store";
import { useSaved } from "@/lib/saved-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AnalyticsView({ id }: { id: string }) {
  const { listings, hydrated } = useListings();
  const { enquiries } = useEnquiries();
  const { isSaved } = useSaved();

  if (!hydrated) {
    return <div className="mt-8 h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  const listing = listings.find((l) => l.id === id);
  if (!listing) {
    return (
      <div className="mx-auto mt-8 max-w-md rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <h2 className="font-display text-h3 font-semibold text-foreground">
          Listing not found
        </h2>
        <Button asChild className="mt-6">
          <Link href="/sell">Back to your listings</Link>
        </Button>
      </div>
    );
  }

  const enquiryCount = enquiries.filter((e) => e.propertyId === id).length;

  // Listing-health checklist — honest, derived, and actionable.
  const checks = [
    { label: "At least 3 photos", ok: listing.photos.length >= 3 },
    { label: "A written description", ok: listing.description.trim().length >= 40 },
    { label: "Real, all-in price set", ok: Boolean(listing.priceInr) },
    {
      label: "Beds, baths & area filled",
      ok: Boolean(listing.bedrooms && listing.bathrooms && listing.areaSqft),
    },
    { label: "Published", ok: listing.status === "published" },
  ];
  const done = checks.filter((c) => c.ok).length;
  const pct = Math.round((done / checks.length) * 100);

  const metrics = [
    {
      icon: Inbox,
      label: "Enquiries",
      value: enquiryCount,
      href: `/sell/${id}/enquiries`,
    },
    {
      icon: Heart,
      label: "Saved (this device)",
      value: isSaved(id) ? 1 : 0,
      href: undefined,
    },
    {
      icon: ShieldCheck,
      label: "Status",
      value: listing.status === "published" ? "Live" : "Draft",
      href: undefined,
    },
  ];

  return (
    <div className="mt-8 flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-h3 font-semibold text-foreground">
            {listing.title || "Untitled listing"}
          </p>
          <p className="text-small text-muted-foreground">
            {listing.locality ? `${listing.locality}, ${listing.city}` : "—"}
          </p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link href={`/sell/${id}/edit`}>
            <Pencil className="size-4" />
            Edit listing
          </Link>
        </Button>
      </div>

      {/* Metrics */}
      <dl className="grid gap-4 sm:grid-cols-3">
        {metrics.map((m) => {
          const Icon = m.icon;
          const body = (
            <div className="flex items-center justify-between rounded-2xl border bg-card p-5 shadow-card">
              <div>
                <dt className="text-small text-muted-foreground">{m.label}</dt>
                <dd className="mt-1 font-display text-h2 font-semibold text-foreground">
                  {m.value}
                </dd>
              </div>
              <span
                className="grid size-11 place-items-center rounded-xl bg-secondary text-primary"
                aria-hidden
              >
                <Icon className="size-5" />
              </span>
            </div>
          );
          return m.href ? (
            <Link key={m.label} href={m.href} className="block">
              {body}
            </Link>
          ) : (
            <div key={m.label}>{body}</div>
          );
        })}
      </dl>

      {/* Listing health */}
      <section className="rounded-2xl border bg-card p-6 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-h3 font-semibold text-foreground">
            Listing health
          </h2>
          <span className="text-small font-semibold text-foreground">
            {pct}%
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent to-success transition-[width] duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <ul className="mt-5 flex flex-col gap-2.5">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2.5 text-small">
              <span
                className={cn(
                  "grid size-5 place-items-center rounded-full",
                  c.ok
                    ? "bg-success text-success-foreground"
                    : "bg-secondary text-muted-foreground",
                )}
                aria-hidden
              >
                {c.ok ? (
                  <Check className="size-3" />
                ) : (
                  <X className="size-3" />
                )}
              </span>
              <span className={c.ok ? "text-foreground" : "text-muted-foreground"}>
                {c.label}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex items-start gap-2 rounded-xl border bg-secondary/40 p-4 text-small text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
        <span>
          These figures reflect real on-device activity. Reach &amp; impression
          analytics activate when your listing is live to buyers on the full
          platform — we never show invented numbers.
        </span>
      </div>
    </div>
  );
}
