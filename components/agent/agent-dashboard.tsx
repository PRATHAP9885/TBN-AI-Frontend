"use client";

import Link from "next/link";
import { ClipboardList, ShieldCheck, Users } from "lucide-react";
import { useListings } from "@/lib/listings-store";
import { useEnquiries } from "@/lib/enquiries-store";
import { PropertyCardSkeleton } from "@/components/search/property-card-skeleton";

export function AgentDashboard() {
  const { listings, hydrated } = useListings();
  const { enquiries } = useEnquiries();

  if (!hydrated) {
    return (
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const published = listings.filter((l) => l.status === "published");
  const pending = published.filter((l) => !l.verification).length;

  const tiles = [
    {
      icon: ShieldCheck,
      label: "Awaiting verification",
      value: pending,
      href: "/agent/verify",
      cta: "Open queue",
    },
    {
      icon: Users,
      label: "Leads",
      value: enquiries.length,
      href: "/agent/leads",
      cta: "Manage leads",
    },
    {
      icon: ClipboardList,
      label: "Verified listings",
      value: published.length - pending,
      href: "/agent/verify",
      cta: "View",
    },
  ];

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      {tiles.map((t) => {
        const Icon = t.icon;
        return (
          <Link
            key={t.label}
            href={t.href}
            className="group flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:border-accent/30 hover:shadow-pop"
          >
            <div className="flex items-center justify-between">
              <span
                className="grid size-11 place-items-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-primary/10"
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
              <p className="mt-0.5 text-small text-accent-foreground/70 group-hover:text-foreground">
                {t.cta} →
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
