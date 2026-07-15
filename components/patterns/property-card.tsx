import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, MapPin, Maximize, ShieldCheck } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatArea, formatInrShort, VERIFICATION_META } from "@/lib/format";
import { cn } from "@/lib/utils";
import { VerificationBadge } from "./verification-badge";
import { SaveButton } from "./save-button";

/**
 * Evidence, not a listing dump. Every card carries proof: verification level,
 * honest price, real locality. A single fake card would poison trust platform-
 * wide, so the card's whole job is to earn belief (Bible §12).
 */
export function PropertyCard({
  property,
  className,
}: {
  property: Property;
  className?: string;
}) {
  const {
    id,
    title,
    locality,
    city,
    priceInr,
    intent,
    bedrooms,
    bathrooms,
    areaSqft,
    propertyType,
    verification,
    image,
    media,
    priceVerified,
  } = property;

  const verificationMeta = VERIFICATION_META[verification];

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-card transition-all duration-300 hover:border-accent/30 hover:shadow-pop focus-within:border-accent/40",
        className,
      )}
    >
      {/* Media — real, verified property photography */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* Brand gradient placeholder, revealed only while the photo loads */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, ${media.from}, ${media.to})`,
          }}
          aria-hidden
        />
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        {/* Scrim: legibility for the badges + a subtle premium darken at edges */}
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,14,26,0.28)_0%,transparent_28%,transparent_62%,rgba(6,14,26,0.42)_100%)]"
          aria-hidden
        />
        <div className="absolute left-3 top-3">
          <span className="rounded-full bg-card/90 px-2.5 py-1 text-caption font-semibold uppercase tracking-wide text-foreground backdrop-blur">
            {intent === "buy" ? "For Sale" : "For Rent"}
          </span>
        </div>
        <div className="absolute right-3 top-3 z-20">
          <SaveButton propertyId={id} label={`${title} in ${locality}`} />
        </div>
        {/* Resting state: the compact verification badge. Fades out as the
            evidence panel takes over on hover/focus. */}
        <div className="absolute bottom-3 left-3 transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0">
          <VerificationBadge level={verification} size="sm" />
        </div>

        {/* Trust evidence — the card's differentiator. On hover/keyboard focus
            the full, plain-language verification proof (real data, previously
            hidden in a tooltip) slides up. Every card becomes a trust object. */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3.5 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(0deg,rgba(6,14,26,0.94)_0%,rgba(6,14,26,0.78)_55%,transparent_100%)]"
          />
          <div className="relative">
            <p className="inline-flex items-center gap-1.5 text-caption font-semibold text-white">
              <ShieldCheck className="size-3.5 text-success" aria-hidden />
              {verificationMeta.label}
            </p>
            <p className="mt-1 text-caption leading-snug text-white/85">
              {verificationMeta.meaning}
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-display text-h3 font-semibold text-foreground">
            {formatInrShort(priceInr)}
            {intent === "rent" ? (
              <span className="text-small font-normal text-muted-foreground">
                {" "}
                /mo
              </span>
            ) : null}
          </p>
          {priceVerified ? (
            <span className="text-caption font-medium text-success-strong">
              Price verified
            </span>
          ) : null}
        </div>

        <h3 className="mt-1.5 text-base font-medium text-foreground">
          {/* Stretched link — the whole card is clickable, but the Save button
              (z-20) stays independently interactive above this overlay. */}
          <Link
            href={`/property/${id}`}
            className="rounded-sm outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline"
          >
            {title}
          </Link>
        </h3>

        <p className="mt-1 inline-flex items-center gap-1 text-small text-muted-foreground">
          <MapPin className="size-3.5 shrink-0 text-accent" aria-hidden />
          {locality}, {city}
        </p>

        <div className="mt-4 flex items-center gap-4 border-t pt-3 text-small text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="size-4 text-primary/70" aria-hidden />
            {bedrooms} Beds
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Bath className="size-4 text-primary/70" aria-hidden />
            {bathrooms} Baths
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize className="size-4 text-primary/70" aria-hidden />
            {formatArea(areaSqft)}
          </span>
        </div>

        <p className="sr-only">{propertyType}</p>
      </div>
    </article>
  );
}
