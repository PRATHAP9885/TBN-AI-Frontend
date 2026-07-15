"use client";

import Link from "next/link";
import { ArrowRight, CalendarClock, Inbox, MessageSquare } from "lucide-react";
import type { Enquiry, LeadStatus } from "@/lib/enquiries-store";
import { updateEnquiry, useEnquiries } from "@/lib/enquiries-store";
import { cn } from "@/lib/utils";

const STATUS: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "scheduled", label: "Scheduled" },
  { value: "closed", label: "Closed" },
];

const STATUS_STYLE: Record<LeadStatus, string> = {
  new: "bg-accent/10 text-accent-foreground",
  contacted: "bg-secondary text-primary",
  scheduled: "bg-success-subtle text-success-strong",
  closed: "bg-muted text-muted-foreground",
};

const controlClass =
  "cursor-pointer rounded-lg border bg-card px-3 py-1.5 text-small text-foreground shadow-xs outline-none transition-colors hover:border-accent/40 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/40";

function toDateInput(ms?: number): string {
  if (!ms) return "";
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function relativeTime(ts: number): string {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  return `${Math.round(hrs / 24)} day(s) ago`;
}

export function LeadsManager() {
  const { enquiries, hydrated } = useEnquiries();

  if (!hydrated) {
    return (
      <div className="mt-8 flex flex-col gap-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    );
  }

  if (enquiries.length === 0) {
    return (
      <div className="mx-auto mt-6 flex max-w-md flex-col items-center rounded-2xl border border-dashed bg-card/60 px-6 py-14 text-center">
        <span
          className="grid size-14 place-items-center rounded-2xl bg-secondary text-primary"
          aria-hidden
        >
          <Inbox className="size-7" />
        </span>
        <h2 className="mt-5 font-display text-h3 font-semibold text-foreground">
          No leads yet
        </h2>
        <p className="mt-2 text-muted-foreground">
          When a buyer requests a viewing, they arrive here as a lead you can
          contact and schedule — on their terms.
        </p>
      </div>
    );
  }

  const sorted = [...enquiries].sort((a, b) => b.createdAt - a.createdAt);

  return (
    <ul className="mt-8 flex flex-col gap-3">
      {sorted.map((lead) => (
        <LeadRow key={lead.id} lead={lead} />
      ))}
    </ul>
  );
}

function LeadRow({ lead }: { lead: Enquiry }) {
  return (
    <li className="rounded-2xl border bg-card p-5 shadow-card">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <span
            className="grid size-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"
            aria-hidden
          >
            <MessageSquare className="size-5" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium text-foreground">
                {lead.name || "A buyer"}
              </p>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-caption font-medium capitalize",
                  STATUS_STYLE[lead.status],
                )}
              >
                {lead.status}
              </span>
              <span className="text-caption text-muted-foreground">
                {relativeTime(lead.createdAt)}
              </span>
            </div>
            <p className="mt-1 text-small text-muted-foreground">
              On{" "}
              <Link
                href={`/listing/${lead.propertyId}`}
                className="font-medium text-foreground hover:underline"
              >
                {lead.propertyTitle}
              </Link>
            </p>
            {lead.message ? (
              <p className="mt-2 text-small text-foreground">
                &ldquo;{lead.message}&rdquo;
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor={`status-${lead.id}`}>
            Lead status
          </label>
          <select
            id={`status-${lead.id}`}
            className={controlClass}
            value={lead.status}
            onChange={(e) =>
              updateEnquiry(lead.id, { status: e.target.value as LeadStatus })
            }
          >
            {STATUS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <label className="sr-only" htmlFor={`visit-${lead.id}`}>
            Schedule a visit
          </label>
          <input
            id={`visit-${lead.id}`}
            type="date"
            className={controlClass}
            value={toDateInput(lead.visitAt)}
            onChange={(e) => {
              const ms = e.target.value ? Date.parse(e.target.value) : undefined;
              updateEnquiry(lead.id, {
                visitAt: ms,
                status: ms ? "scheduled" : lead.status,
              });
            }}
          />
          <Link
            href={`/agent/leads/${lead.id}`}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-small font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Timeline
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>

      {lead.visitAt ? (
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-success-subtle px-3 py-1.5 text-caption font-medium text-success-strong">
          <CalendarClock className="size-3.5 text-success" aria-hidden />
          Visit scheduled for{" "}
          {new Date(lead.visitAt).toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric",
            month: "short",
          })}
        </p>
      ) : null}
    </li>
  );
}
