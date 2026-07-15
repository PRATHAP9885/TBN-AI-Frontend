/* ------------------------------------------------------------------------- *
 *  DEVELOPMENT / TEST DATA — NOT REAL VERIFICATION RECORDS
 *
 *  Every record below is synthetic seed data, marked `source: "dev-seed"`, and
 *  MUST be surfaced in the UI as sample data. RERA registration numbers are
 *  fake (prefixed "DEV-RERA-") and timestamps are deterministic fixtures.
 *
 *  This exists only so the full verification workflow, timeline, history and
 *  trust engine can run end-to-end before pilot. Replace this seed with a live
 *  data source (see lib/verification/repository.ts) — no UI or business-logic
 *  change is required.
 * ------------------------------------------------------------------------- */

import { ALL_PROPERTIES } from "@/content/properties";
import type { Property, VerificationLevel } from "@/lib/types";
import type {
  VerificationCheck,
  VerificationEvent,
  VerificationRecord,
} from "@/lib/verification/types";

// A fixed reference point so all seeded timestamps are deterministic (no
// hydration drift). NOT "now" — this is a development fixture.
const BASE = Date.parse("2026-06-15T09:30:00+05:30");
const DAY = 86_400_000;

function iso(daysBeforeBase: number, minutesOffset = 0): string {
  return new Date(BASE - daysBeforeBase * DAY + minutesOffset * 60_000).toISOString();
}

const STATE_CODE: Record<string, string> = {
  Bengaluru: "KA",
  Pune: "MH",
  Mumbai: "MH",
  Hyderabad: "TS",
  Chennai: "TN",
  Gurugram: "HR",
  Noida: "UP",
  "New Delhi": "DL",
  Ahmedabad: "GJ",
};

/** Deterministic small integer from an id, for stable fixture variety. */
function seedNum(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 9973;
  return h;
}

function levelRank(level: VerificationLevel): number {
  return {
    "owner-listed": 1,
    "documents-checked": 2,
    "rera-matched": 3,
    "physically-verified": 4,
  }[level];
}

/**
 * Build a realistic, deterministic development verification record from a
 * property. The shape is exactly what production will serve — only the values
 * are seeded.
 */
export function buildDevRecord(property: Property): VerificationRecord {
  const rank = levelRank(property.verification);
  const n = seedNum(property.id);
  const startDays = 30 + (n % 12); // submitted ~30-42 days before base
  const isRera = property.verification === "rera-matched";
  const isPhysical = property.verification === "physically-verified";
  const hasDocs = rank >= 2;

  const checks: VerificationCheck[] = [
    {
      type: "identity",
      status: "passed",
      detail: "Owner identity confirmed at listing.",
      checkedAt: iso(startDays - 1),
      actor: "TBN Verification Team",
    },
    {
      type: "ownership-documents",
      status: hasDocs ? "passed" : "pending",
      detail: hasDocs
        ? "Title and ownership documents reviewed."
        : "Awaiting title documents from the owner.",
      checkedAt: hasDocs ? iso(startDays - 3) : undefined,
      actor: "TBN Verification Team",
    },
    {
      type: "rera-registration",
      status: isRera ? "passed" : "not-applicable",
      detail: isRera
        ? "Matched to the project's official RERA registration."
        : "No RERA registration matched for this listing.",
      checkedAt: isRera ? iso(startDays - 4) : undefined,
      actor: "TBN Verification Team",
    },
    {
      type: "physical-visit",
      status: isPhysical ? "passed" : "pending",
      detail: isPhysical
        ? "A specialist visited the property and confirmed it matches the listing."
        : "Physical site visit not yet completed.",
      checkedAt: isPhysical ? iso(startDays - 5) : undefined,
      actor: "TBN Field Specialist",
    },
    {
      type: "price-confirmation",
      status: property.priceVerified ? "passed" : "pending",
      detail: property.priceVerified
        ? "The real, all-in asking price was confirmed."
        : "Price not yet confirmed.",
      checkedAt: property.priceVerified ? iso(startDays - 6) : undefined,
      actor: "TBN Verification Team",
    },
  ];

  const timeline: VerificationEvent[] = [];
  timeline.push({
    id: `${property.id}-ev-submitted`,
    at: iso(startDays),
    kind: "submitted",
    title: "Listing submitted for verification",
    detail: "Entered the TBN verification queue.",
    actor: "Owner",
  });
  timeline.push({
    id: `${property.id}-ev-assigned`,
    at: iso(startDays - 1, 30),
    kind: "assigned",
    title: "Assigned to the verification team",
    actor: "TBN Verification Team",
  });
  for (const c of checks) {
    if (c.status === "passed" && c.checkedAt) {
      timeline.push({
        id: `${property.id}-ev-${c.type}`,
        at: c.checkedAt,
        kind: "check-completed",
        title: `Check passed: ${labelForCheck(c.type)}`,
        detail: c.detail,
        actor: c.actor ?? "TBN Verification Team",
      });
    }
  }
  const verifiedAt = iso(startDays - 7);
  timeline.push({
    id: `${property.id}-ev-verified`,
    at: verifiedAt,
    kind: "verified",
    title: `Verified: ${labelForLevel(property.verification)}`,
    detail: "The verification badge is now live to buyers.",
    actor: "TBN Verification Team",
  });

  timeline.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));

  return {
    propertyId: property.id,
    level: property.verification,
    checks,
    timeline,
    rera: isRera
      ? {
          registered: true,
          registrationNumber: `DEV-RERA-${STATE_CODE[property.city] ?? "XX"}-2024-${1000 + (n % 8999)}`,
          projectName: `${property.locality} Project`,
          matchedAt: iso(startDays - 4),
        }
      : { registered: false },
    owner: {
      verified: true,
      method: isPhysical ? "in-person" : hasDocs ? "documents" : "aadhaar-otp",
      verifiedAt: iso(startDays - 1),
    },
    priceConfirmed: property.priceVerified,
    lastVerifiedAt: verifiedAt,
    source: "dev-seed",
  };
}

function labelForCheck(t: VerificationCheck["type"]): string {
  return {
    identity: "Owner identity",
    "ownership-documents": "Ownership documents",
    "rera-registration": "RERA registration",
    "physical-visit": "Physical site visit",
    "price-confirmation": "Price confirmation",
  }[t];
}

function labelForLevel(l: VerificationLevel): string {
  return {
    "physically-verified": "Physically Verified",
    "documents-checked": "Documents Checked",
    "rera-matched": "RERA Matched",
    "owner-listed": "Owner Listed",
  }[l];
}

/** The seeded dev dataset, keyed by property id. */
export const DEV_VERIFICATION_RECORDS: Map<string, VerificationRecord> = new Map(
  ALL_PROPERTIES.map((p) => [p.id, buildDevRecord(p)]),
);
