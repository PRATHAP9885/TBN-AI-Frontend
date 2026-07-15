import {
  BadgeCheck,
  Check,
  Clock,
  FileCheck,
  Home,
  MapPinCheck,
  Minus,
  ScanLine,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import type {
  VerificationCheck,
  VerificationCheckType,
  VerificationEvent,
  VerificationRecord,
} from "@/lib/verification/types";
import { DevDataBadge } from "./dev-data-badge";
import { cn } from "@/lib/utils";

const CHECK_ICON: Record<VerificationCheckType, typeof ShieldCheck> = {
  identity: UserCheck,
  "ownership-documents": FileCheck,
  "rera-registration": BadgeCheck,
  "physical-visit": MapPinCheck,
  "price-confirmation": ScanLine,
};

const CHECK_LABEL: Record<VerificationCheckType, string> = {
  identity: "Owner identity",
  "ownership-documents": "Ownership documents",
  "rera-registration": "RERA registration",
  "physical-visit": "Physical site visit",
  "price-confirmation": "Price confirmation",
};

function fmt(iso?: string): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * The full verification profile for a property: evidence (per-check status),
 * RERA status, owner verification, and a timestamped audit trail. Renders from
 * a VerificationRecord — identical whether that record is seeded or live. When
 * seeded, it is clearly flagged as development data.
 */
export function VerificationTimeline({
  record,
}: {
  record: VerificationRecord;
}) {
  const isDev = record.source === "dev-seed";

  return (
    <section
      aria-labelledby="verif-history-heading"
      className="mt-10 rounded-2xl border bg-card p-6 shadow-card"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="verif-history-heading"
          className="inline-flex items-center gap-2 font-display text-h3 font-semibold text-foreground"
        >
          <ShieldCheck className="size-5 text-success" aria-hidden />
          Verification profile
        </h2>
        {isDev && <DevDataBadge />}
      </div>

      {/* Evidence — per-check status */}
      <h3 className="mt-6 text-caption font-semibold uppercase tracking-wider text-muted-foreground">
        What we checked
      </h3>
      <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {record.checks.map((c) => (
          <li key={c.type} className="flex items-start gap-2.5 text-small">
            <CheckStatusIcon check={c} />
            <span className="min-w-0">
              <span className="font-medium text-foreground">
                {CHECK_LABEL[c.type]}
              </span>
              <span className="block text-muted-foreground">{c.detail}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* RERA + Owner */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border bg-secondary/40 p-4">
          <p className="inline-flex items-center gap-1.5 text-small font-semibold text-foreground">
            <BadgeCheck className="size-4 text-accent" aria-hidden />
            RERA status
          </p>
          {record.rera.registered ? (
            <div className="mt-1.5 text-small text-muted-foreground">
              <p className="text-success-strong">Registered &amp; matched</p>
              <p className="mt-0.5 font-mono text-caption">
                {record.rera.registrationNumber}
              </p>
              {record.rera.projectName ? (
                <p className="text-caption">{record.rera.projectName}</p>
              ) : null}
            </div>
          ) : (
            <p className="mt-1.5 text-small text-muted-foreground">
              No RERA registration matched for this listing.
            </p>
          )}
        </div>

        <div className="rounded-xl border bg-secondary/40 p-4">
          <p className="inline-flex items-center gap-1.5 text-small font-semibold text-foreground">
            <UserCheck className="size-4 text-accent" aria-hidden />
            Owner verification
          </p>
          {record.owner.verified ? (
            <p className="mt-1.5 text-small text-muted-foreground">
              <span className="text-success-strong">Verified</span>
              {record.owner.method
                ? ` · ${record.owner.method.replace("-", " ")}`
                : ""}
              <span className="block text-caption">
                {fmt(record.owner.verifiedAt)}
              </span>
            </p>
          ) : (
            <p className="mt-1.5 text-small text-muted-foreground">
              Owner identity not yet verified.
            </p>
          )}
        </div>
      </div>

      {/* Timeline / history */}
      <h3 className="mt-8 text-caption font-semibold uppercase tracking-wider text-muted-foreground">
        Verification history
      </h3>
      <ol className="mt-4 border-l pl-6">
        {record.timeline.map((event) => (
          <TimelineRow key={event.id} event={event} />
        ))}
      </ol>
    </section>
  );
}

function CheckStatusIcon({ check }: { check: VerificationCheck }) {
  const Icon = CHECK_ICON[check.type];
  const map = {
    passed: "bg-success text-success-foreground",
    pending: "bg-secondary text-muted-foreground",
    failed: "bg-destructive text-destructive-foreground",
    "not-applicable": "bg-secondary text-muted-foreground",
  } as const;
  return (
    <span
      className={cn(
        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
        map[check.status],
      )}
      aria-label={check.status}
    >
      {check.status === "passed" ? (
        <Check className="size-3" />
      ) : check.status === "failed" ? (
        <X className="size-3" />
      ) : check.status === "not-applicable" ? (
        <Minus className="size-3" />
      ) : (
        <Icon className="size-3" />
      )}
    </span>
  );
}

function TimelineRow({ event }: { event: VerificationEvent }) {
  const verified = event.kind === "verified" || event.kind === "reverified";
  return (
    <li className="relative pb-5 last:pb-0">
      <span
        className={cn(
          "absolute -left-[2.05rem] grid size-7 place-items-center rounded-full border bg-card",
          verified ? "text-success" : "text-accent",
        )}
        aria-hidden
      >
        {verified ? (
          <ShieldCheck className="size-3.5" />
        ) : event.kind === "submitted" ? (
          <Home className="size-3.5" />
        ) : (
          <Clock className="size-3.5" />
        )}
      </span>
      <p className="text-small font-medium text-foreground">{event.title}</p>
      {event.detail ? (
        <p className="mt-0.5 text-small text-muted-foreground">{event.detail}</p>
      ) : null}
      <p className="mt-0.5 text-caption text-muted-foreground">
        {fmt(event.at)} · {event.actor}
      </p>
    </li>
  );
}
