"use client";

import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useListings } from "@/lib/listings-store";
import { useEnquiries, type LeadStatus } from "@/lib/enquiries-store";
import { PropertyCardSkeleton } from "@/components/search/property-card-skeleton";

const LEAD_STATUS_META: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "scheduled", label: "Visit scheduled" },
  { value: "closed", label: "Closed" },
];

/**
 * Platform oversight for admins. Reads the same on-device stores that power the
 * seller and agent workspaces, so the numbers here are the real system state —
 * nothing is fabricated. When the backend lands, these stores swap to the API
 * and this view is unchanged.
 */
export function AdminOverview() {
  const { listings, hydrated } = useListings();
  const { enquiries, hydrated: enquiriesHydrated } = useEnquiries();

  if (!hydrated || !enquiriesHydrated) {
    return (
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const published = listings.filter((l) => l.status === "published");
  const drafts = listings.length - published.length;
  const awaitingVerification = published.filter((l) => !l.verification).length;
  const verified = published.length - awaitingVerification;

  const tiles = [
    { icon: Building2, label: "Total listings", value: listings.length, hint: `${drafts} draft${drafts === 1 ? "" : "s"}` },
    { icon: CheckCircle2, label: "Published", value: published.length, hint: `${verified} verified` },
    { icon: ShieldCheck, label: "Awaiting verification", value: awaitingVerification, hint: "needs an agent" },
    { icon: Users, label: "Total leads", value: enquiries.length, hint: "across all listings" },
  ];

  const leadCounts = LEAD_STATUS_META.map((s) => ({
    ...s,
    count: enquiries.filter((e) => e.status === s.value).length,
  }));

  return (
    <div className="mt-8 space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.label}
              className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-card"
            >
              <div className="flex items-center justify-between">
                <span
                  className="grid size-11 place-items-center rounded-xl bg-secondary text-primary"
                  aria-hidden
                >
                  <Icon className="size-5" />
                </span>
                <span className="font-display text-h1 font-semibold text-foreground">
                  {t.value}
                </span>
              </div>
              <div className="mt-4">
                <p className="font-medium text-foreground">{t.label}</p>
                <p className="mt-0.5 text-small text-muted-foreground">{t.hint}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-h3 font-semibold text-foreground">
            Lead pipeline
          </h2>
          <p className="mt-1 text-small text-muted-foreground">
            Where enquiries stand across the platform.
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-3">
            {leadCounts.map((s) => (
              <div
                key={s.value}
                className="rounded-xl bg-secondary/50 px-4 py-3"
              >
                <dt className="text-small text-muted-foreground">{s.label}</dt>
                <dd className="mt-0.5 font-display text-h3 font-semibold text-foreground">
                  {s.count}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border bg-card p-6 shadow-card">
          <h2 className="font-display text-h3 font-semibold text-foreground">
            Oversight
          </h2>
          <p className="mt-1 text-small text-muted-foreground">
            Jump into the staff workspaces to act on what needs attention.
          </p>
          <div className="mt-5 space-y-2">
            <Link
              href="/agent/verify"
              className="group flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors hover:border-accent/30 hover:bg-secondary/40"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary" aria-hidden>
                <ShieldCheck className="size-4" />
              </span>
              <span className="flex-1">
                <span className="block font-medium text-foreground">
                  Verification queue
                </span>
                <span className="block text-small text-muted-foreground">
                  {awaitingVerification} listing{awaitingVerification === 1 ? "" : "s"} awaiting a check
                </span>
              </span>
              <span className="text-small text-accent-foreground/70 group-hover:text-foreground">→</span>
            </Link>
            <Link
              href="/agent/leads"
              className="group flex items-center gap-3 rounded-xl border px-4 py-3 transition-colors hover:border-accent/30 hover:bg-secondary/40"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary" aria-hidden>
                <ClipboardList className="size-4" />
              </span>
              <span className="flex-1">
                <span className="block font-medium text-foreground">
                  Lead management
                </span>
                <span className="block text-small text-muted-foreground">
                  {enquiries.length} enquir{enquiries.length === 1 ? "y" : "ies"} in total
                </span>
              </span>
              <span className="text-small text-accent-foreground/70 group-hover:text-foreground">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
