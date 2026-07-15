"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Bath, BedDouble, Building, Clock3, MapPin, Maximize } from "lucide-react";
import { getListing } from "@/lib/listings-store";
import { formatArea, VERIFICATION_META } from "@/lib/format";
import { EnquiryCard } from "@/components/search/enquiry-card";
import { VerificationBadge } from "@/components/patterns/verification-badge";
import { Button } from "@/components/ui/button";

export function ListingPreview({ id }: { id: string }) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) {
    return <div className="mt-8 h-96 animate-pulse rounded-2xl bg-muted" />;
  }

  const listing = getListing(id);
  if (!listing || listing.status !== "published") {
    return (
      <div className="mx-auto mt-8 max-w-md rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <h2 className="font-display text-h3 font-semibold text-foreground">
          This home isn&rsquo;t available
        </h2>
        <p className="mt-2 text-muted-foreground">
          The listing may be a draft, removed, or on another device.
        </p>
        <Button asChild className="mt-6">
          <Link href="/search">Browse verified homes</Link>
        </Button>
      </div>
    );
  }

  const cover = listing.photos[0];
  const facts = [
    { icon: BedDouble, label: "Bedrooms", value: listing.bedrooms ?? "—" },
    { icon: Bath, label: "Bathrooms", value: listing.bathrooms ?? "—" },
    {
      icon: Maximize,
      label: "Carpet area",
      value: listing.areaSqft ? formatArea(listing.areaSqft) : "—",
    },
    { icon: Building, label: "Type", value: listing.propertyType },
  ];

  return (
    <div className="mt-6">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border bg-card shadow-card sm:aspect-[21/9]">
        {cover ? (
          <Image
            src={cover}
            alt={listing.title}
            fill
            sizes="(min-width: 1280px) 1280px, 100vw"
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="grid size-full place-items-center bg-secondary text-muted-foreground">
            No photo
          </div>
        )}
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-card/90 px-3 py-1 text-caption font-semibold uppercase tracking-wide text-foreground backdrop-blur">
            {listing.intent === "buy" ? "For Sale" : "For Rent"}
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          {listing.verification ? (
            <VerificationBadge level={listing.verification} />
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-card/90 px-2.5 py-1 text-caption font-medium text-muted-foreground backdrop-blur">
              <Clock3 className="size-3.5 text-accent" aria-hidden />
              In verification queue
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-10 py-10 lg:grid-cols-[1.7fr_1fr]">
        <div>
          <h1 className="font-display text-h1 font-semibold text-foreground">
            {listing.title}
          </h1>
          <p className="mt-2 inline-flex items-center gap-1.5 text-lead text-muted-foreground">
            <MapPin className="size-4 shrink-0 text-accent" aria-hidden />
            {listing.locality}, {listing.city}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {facts.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.label}
                  className="rounded-xl border bg-card p-4 shadow-card"
                >
                  <Icon className="size-5 text-primary/70" aria-hidden />
                  <dt className="mt-3 text-caption uppercase tracking-wider text-muted-foreground">
                    {f.label}
                  </dt>
                  <dd className="mt-0.5 text-base font-semibold text-foreground">
                    {f.value}
                  </dd>
                </div>
              );
            })}
          </dl>

          {listing.description.trim() && (
            <section className="mt-10">
              <h2 className="font-display text-h3 font-semibold text-foreground">
                About this home
              </h2>
              <p className="mt-3 max-w-2xl whitespace-pre-line text-muted-foreground">
                {listing.description}
              </p>
            </section>
          )}

          {listing.verification ? (
            <div className="mt-8 flex items-start gap-2 rounded-xl border border-success/25 bg-success-subtle/50 p-4 text-small text-muted-foreground">
              <Clock3 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
              <span>
                A TBN agent has verified this home:{" "}
                <span className="font-medium text-foreground">
                  {VERIFICATION_META[listing.verification].label}
                </span>{" "}
                — {VERIFICATION_META[listing.verification].meaning}
              </span>
            </div>
          ) : (
            <div className="mt-8 flex items-start gap-2 rounded-xl border bg-secondary/40 p-4 text-small text-muted-foreground">
              <Clock3 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>
                This is a freshly listed home awaiting TBN verification. We show
                it honestly as unverified until our team confirms it — trust is
                earned, never assumed.
              </span>
            </div>
          )}
        </div>

        <aside className="lg:relative">
          <div className="lg:sticky lg:top-24">
            <EnquiryCard
              property={{
                id: listing.id,
                title: listing.title,
                locality: listing.locality,
                intent: listing.intent,
                priceInr: listing.priceInr,
                priceVerified: false,
              }}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
