"use client";

import Link from "next/link";
import {
  CalendarClock,
  Clock,
  Eye,
  Heart,
  MessageSquarePlus,
} from "lucide-react";
import { ALL_PROPERTIES } from "@/content/properties";
import type { Property } from "@/lib/types";
import { useEnquiries } from "@/lib/enquiries-store";
import { useSaved } from "@/lib/saved-store";
import { useRecentlyViewed } from "@/lib/recently-viewed-store";
import { Button } from "@/components/ui/button";

export function CustomerTimeline({ id }: { id: string }) {
  const { enquiries, hydrated } = useEnquiries();
  const { saved } = useSaved();
  const { ids: recent } = useRecentlyViewed();

  if (!hydrated) {
    return <div className="mt-8 h-64 animate-pulse rounded-2xl bg-muted" />;
  }

  const lead = enquiries.find((e) => e.id === id);
  if (!lead) {
    return (
      <div className="mx-auto mt-8 max-w-md rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <h2 className="font-display text-h3 font-semibold text-foreground">
          Lead not found
        </h2>
        <Button asChild className="mt-6">
          <Link href="/agent/leads">Back to leads</Link>
        </Button>
      </div>
    );
  }

  const events = [
    {
      icon: MessageSquarePlus,
      title: "Requested a viewing",
      body: lead.message || `On ${lead.propertyTitle}`,
      at: lead.createdAt,
    },
    ...(lead.visitAt
      ? [
          {
            icon: CalendarClock,
            title: "Visit scheduled",
            body: new Date(lead.visitAt).toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
            }),
            at: lead.visitAt,
          },
        ]
      : []),
  ].sort((a, b) => b.at - a.at);

  const recentHomes = recent
    .map((rid) => ALL_PROPERTIES.find((p) => p.id === rid))
    .filter((p): p is Property => Boolean(p))
    .slice(0, 4);

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div className="rounded-2xl border bg-card p-6 shadow-card">
          <p className="font-display text-h3 font-semibold text-foreground">
            {lead.name || "A buyer"}
          </p>
          <p className="mt-1 text-small text-muted-foreground capitalize">
            {lead.status} · enquired on{" "}
            <Link
              href={`/listing/${lead.propertyId}`}
              className="text-foreground hover:underline"
            >
              {lead.propertyTitle}
            </Link>
          </p>
        </div>

        <ol className="mt-6 border-l pl-6">
          {events.map((e, i) => {
            const Icon = e.icon;
            return (
              <li key={i} className="relative pb-6 last:pb-0">
                <span
                  className="absolute -left-[2.1rem] grid size-8 place-items-center rounded-full border bg-card text-accent"
                  aria-hidden
                >
                  <Icon className="size-4" />
                </span>
                <p className="font-medium text-foreground">{e.title}</p>
                <p className="mt-0.5 text-small text-muted-foreground">
                  {e.body}
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-caption text-muted-foreground">
                  <Clock className="size-3" aria-hidden />
                  {new Date(e.at).toLocaleString("en-IN", {
                    day: "numeric",
                    month: "short",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* On-device buyer context — real activity, honestly framed */}
      <aside className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border bg-card p-5 shadow-card">
            <Heart className="size-5 text-accent" aria-hidden />
            <p className="mt-3 font-display text-h2 font-semibold text-foreground">
              {saved.length}
            </p>
            <p className="text-small text-muted-foreground">Homes saved</p>
          </div>
          <div className="rounded-2xl border bg-card p-5 shadow-card">
            <Eye className="size-5 text-accent" aria-hidden />
            <p className="mt-3 font-display text-h2 font-semibold text-foreground">
              {recent.length}
            </p>
            <p className="text-small text-muted-foreground">Homes viewed</p>
          </div>
        </div>

        {recentHomes.length > 0 && (
          <div className="rounded-2xl border bg-card p-5 shadow-card">
            <p className="text-small font-semibold text-foreground">
              Recently viewed
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {recentHomes.map((h) => (
                <li key={h.id}>
                  <Link
                    href={`/property/${h.id}`}
                    className="flex items-center justify-between gap-2 text-small text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="truncate">
                      {h.title} · {h.locality}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="text-caption text-muted-foreground">
          On-device activity for this buyer. Nothing is shared with brokers.
        </p>
      </aside>
    </div>
  );
}
