import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building,
  MapPin,
  Maximize,
  ShieldCheck,
} from "lucide-react";
import { ALL_PROPERTIES } from "@/content/properties";
import { formatArea, VERIFICATION_META } from "@/lib/format";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { VerificationBadge } from "@/components/patterns/verification-badge";
import { SaveButton } from "@/components/patterns/save-button";
import { PropertyCard } from "@/components/patterns/property-card";
import { HoverLift } from "@/components/motion/hover-lift";
import { EnquiryCard } from "@/components/search/enquiry-card";
import { TrackView } from "@/components/recently-viewed/track-view";
import { RecentlyViewed } from "@/components/recently-viewed/recently-viewed";
import { TrustPanel } from "@/components/patterns/trust-panel";
import { VerificationTimeline } from "@/components/patterns/verification-timeline";
import { InvestmentInsights } from "@/components/patterns/investment-insights";
import { AdvisorPanel } from "@/components/patterns/advisor-panel";
import { LocalityGuide } from "@/components/patterns/locality-guide";
import { getVerificationRepository } from "@/lib/verification/repository";
import { computeTrustScore } from "@/lib/verification/trust-engine";
import { investmentInsights } from "@/lib/insights";
import { getLocalityGuide } from "@/content/dev/localities";

export function generateStaticParams() {
  return ALL_PROPERTIES.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = ALL_PROPERTIES.find((p) => p.id === id);
  if (!property) return { title: "Home not found" };
  return {
    title: `${property.title} in ${property.locality}, ${property.city}`,
    description: `${property.title} — ${VERIFICATION_META[property.verification].label.toLowerCase()}, honest all-in price, no broker spam.`,
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = ALL_PROPERTIES.find((p) => p.id === id);
  if (!property) notFound();

  // Verification data comes through the repository seam — seeded today, live in
  // production, no change here either way.
  const record = await getVerificationRepository().getRecord(property.id);
  const trust = record ? computeTrustScore(record) : null;
  const insight = investmentInsights(property);
  const locality = getLocalityGuide(property.city);

  const meta = VERIFICATION_META[property.verification];
  const facts = [
    { icon: BedDouble, label: "Bedrooms", value: `${property.bedrooms}` },
    { icon: Bath, label: "Bathrooms", value: `${property.bathrooms}` },
    { icon: Maximize, label: "Carpet area", value: formatArea(property.areaSqft) },
    { icon: Building, label: "Type", value: property.propertyType },
  ];

  const similar = ALL_PROPERTIES.filter(
    (p) => p.id !== property.id && p.city === property.city,
  ).slice(0, 3);
  const fallbackSimilar = ALL_PROPERTIES.filter(
    (p) => p.id !== property.id && p.intent === property.intent,
  ).slice(0, 3);
  const related = similar.length ? similar : fallbackSimilar;

  return (
    <>
      <TrackView id={property.id} />
      <SiteHeader variant="solid" />
      <main id="main-content" className="flex-1">
        <div className="tbn-container py-6">
          <Link
            href="/search"
            className="inline-flex items-center gap-1.5 rounded-md text-small font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Back to search
          </Link>
        </div>

        {/* Hero media */}
        <div className="tbn-container">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border bg-card shadow-card sm:aspect-[21/9]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(135deg, ${property.media.from}, ${property.media.to})`,
              }}
              aria-hidden
            />
            <Image
              src={property.image.src}
              alt={property.image.alt}
              fill
              priority
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,14,26,0.25)_0%,transparent_30%,transparent_65%,rgba(6,14,26,0.35)_100%)]"
              aria-hidden
            />
            <div className="absolute left-4 top-4">
              <span className="rounded-full bg-card/90 px-3 py-1 text-caption font-semibold uppercase tracking-wide text-foreground backdrop-blur">
                {property.intent === "buy" ? "For Sale" : "For Rent"}
              </span>
            </div>
            <div className="absolute right-4 top-4">
              <SaveButton
                propertyId={property.id}
                label={`${property.title} in ${property.locality}`}
              />
            </div>
            <div className="absolute bottom-4 left-4">
              <VerificationBadge level={property.verification} />
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="tbn-container grid gap-10 py-10 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <h1 className="font-display text-h1 font-semibold text-foreground">
              {property.title}
            </h1>
            <p className="mt-2 inline-flex items-center gap-1.5 text-lead text-muted-foreground">
              <MapPin className="size-4 shrink-0 text-accent" aria-hidden />
              {property.locality}, {property.city}
            </p>

            {/* Key facts */}
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="rounded-xl border bg-card p-4 shadow-card"
                  >
                    <Icon className="size-5 text-primary/70" aria-hidden />
                    <dt className="mt-3 text-caption uppercase tracking-wider text-muted-foreground">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-base font-semibold text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                );
              })}
            </dl>

            {/* Verification evidence — the load-bearing trust content */}
            <section
              aria-labelledby="verify-heading"
              className="mt-10 rounded-2xl border border-success/25 bg-success-subtle/50 p-6"
            >
              <h2
                id="verify-heading"
                className="inline-flex items-center gap-2 font-display text-h3 font-semibold text-foreground"
              >
                <ShieldCheck className="size-5 text-success" aria-hidden />
                {meta.label}
              </h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {meta.meaning}
              </p>
              <div className="mt-4">
                <VerificationBadge level={property.verification} size="sm" />
              </div>
            </section>

            {/* Trust Profile — score from the verification record via engine */}
            {trust && record && (
              <TrustPanel score={trust} source={record.source} />
            )}

            {/* Verification evidence, RERA, owner, and full history/timeline */}
            {record && <VerificationTimeline record={record} />}

            {/* Investment insight — computed from real comparable listings */}
            <InvestmentInsights property={property} />

            {/* AI advisor — deterministic guidance from real data + your prefs */}
            <AdvisorPanel
              property={property}
              record={record}
              insight={insight}
            />

            {/* AI locality guide — area context (dev-seeded) */}
            {locality && (
              <LocalityGuide data={locality} locality={property.locality} />
            )}

            {/* About — composed only from real, structured facts */}
            <section className="mt-10">
              <h2 className="font-display text-h3 font-semibold text-foreground">
                About this home
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                A {property.bedrooms} BHK{" "}
                {property.propertyType.toLowerCase()} of{" "}
                {formatArea(property.areaSqft)} in {property.locality},{" "}
                {property.city}, available{" "}
                {property.intent === "buy" ? "for sale" : "for rent"}. Every
                detail shown here has been checked against what we verified — we
                only publish what we can stand behind.
              </p>
            </section>
          </div>

          {/* Sticky action rail */}
          <aside className="lg:relative">
            <div className="lg:sticky lg:top-24">
              <EnquiryCard property={property} />
            </div>
          </aside>
        </div>

        {/* Related homes */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="tbn-section border-t bg-secondary/40"
          >
            <div className="tbn-container">
              <h2
                id="related-heading"
                className="font-display text-h2 font-semibold text-foreground"
              >
                More verified homes in {property.city}
              </h2>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <li key={p.id}>
                    <HoverLift className="h-full">
                      <PropertyCard property={p} className="h-full" />
                    </HoverLift>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <RecentlyViewed
          excludeId={property.id}
          className="tbn-container py-14"
        />
      </main>
      <SiteFooter />
    </>
  );
}
