"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Minus, Scale, X } from "lucide-react";
import { ALL_PROPERTIES } from "@/content/properties";
import type { Property } from "@/lib/types";
import {
  formatArea,
  formatInrFull,
  formatInrShort,
  VERIFICATION_META,
} from "@/lib/format";
import { useSaved } from "@/lib/saved-store";
import { VerificationBadge } from "@/components/patterns/verification-badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const th =
  "sticky left-0 z-10 bg-background py-4 pr-4 text-left align-middle text-small font-medium text-muted-foreground";
const td = "min-w-[15rem] border-l px-4 py-4 align-middle";

export function CompareView() {
  const { saved, hydrated, remove } = useSaved();

  if (!hydrated) {
    return <div className="mt-8 h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  const homes = saved
    .map((id) => ALL_PROPERTIES.find((p) => p.id === id))
    .filter((p): p is Property => Boolean(p));

  if (homes.length < 2) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <Scale className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
          Save at least two homes to compare
        </h2>
        <p className="mt-2 text-muted-foreground">
          Shortlist the homes you like and see them side by side — price,
          verification, size and value, all in one honest view.
        </p>
        <Button asChild className="mt-6">
          <Link href="/search">Browse verified homes</Link>
        </Button>
      </div>
    );
  }

  // Best value (lowest price per sq.ft) is only meaningful when every column
  // shares the same intent — never compare a rent/sqft against a buy/sqft.
  const sameIntent = homes.every((h) => h.intent === homes[0].intent);
  const ppsf = (p: Property) => Math.round(p.priceInr / p.areaSqft);
  const bestValueId = sameIntent
    ? homes.reduce((best, h) => (ppsf(h) < ppsf(best) ? h : best), homes[0]).id
    : null;

  const rows: { label: string; render: (p: Property) => React.ReactNode }[] = [
    {
      label: "Price",
      render: (p) => (
        <span className="font-display text-h3 font-semibold text-foreground">
          {formatInrShort(p.priceInr)}
          {p.intent === "rent" ? (
            <span className="text-small font-normal text-muted-foreground">
              {" "}
              /mo
            </span>
          ) : null}
        </span>
      ),
    },
    {
      label: "Price verified",
      render: (p) =>
        p.priceVerified ? (
          <Check className="size-5 text-success" aria-label="Yes" />
        ) : (
          <Minus className="size-5 text-muted-foreground" aria-label="No" />
        ),
    },
    {
      label: "Verification",
      render: (p) => <VerificationBadge level={p.verification} size="sm" />,
    },
    { label: "Bedrooms", render: (p) => `${p.bedrooms}` },
    { label: "Bathrooms", render: (p) => `${p.bathrooms}` },
    { label: "Carpet area", render: (p) => formatArea(p.areaSqft) },
    {
      label: "Price / sq.ft",
      render: (p) => (
        <span className="inline-flex items-center gap-2">
          {formatInrFull(ppsf(p))}
          {bestValueId === p.id && (
            <span className="rounded-full bg-success-subtle px-2 py-0.5 text-caption font-medium text-success-strong">
              Best value
            </span>
          )}
        </span>
      ),
    },
    { label: "Type", render: (p) => p.propertyType },
    { label: "Location", render: (p) => `${p.locality}, ${p.city}` },
    {
      label: "Listing",
      render: (p) => (p.intent === "buy" ? "For sale" : "For rent"),
    },
  ];

  return (
    <div className="mt-8 overflow-x-auto rounded-2xl border bg-card shadow-card">
      <table className="w-full border-collapse text-small text-foreground">
        <caption className="sr-only">
          Side-by-side comparison of your saved homes
        </caption>
        <thead>
          <tr>
            <th className={cn(th, "align-bottom")} scope="col">
              <span className="sr-only">Attribute</span>
            </th>
            {homes.map((p) => (
              <th key={p.id} scope="col" className={cn(td, "text-left")}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${p.media.from}, ${p.media.to})`,
                    }}
                    aria-hidden
                  />
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="15rem"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => remove(p.id)}
                    aria-label={`Remove ${p.title} from comparison`}
                    className="absolute right-2 top-2 grid size-7 cursor-pointer place-items-center rounded-full bg-card/90 text-foreground backdrop-blur transition-colors hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>
                <Link
                  href={`/property/${p.id}`}
                  className="mt-3 block font-medium text-foreground hover:text-primary hover:underline"
                >
                  {p.title}
                </Link>
                <span className="mt-0.5 block text-caption font-normal text-muted-foreground">
                  {VERIFICATION_META[p.verification].label}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t">
              <th scope="row" className={th}>
                {row.label}
              </th>
              {homes.map((p) => (
                <td key={p.id} className={td}>
                  {row.render(p)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
