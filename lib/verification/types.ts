import type { VerificationLevel } from "@/lib/types";

/**
 * The verification domain schema. These interfaces are the contract the whole
 * app codes against — UI, business logic and API route handlers all speak this
 * shape. In production these map 1:1 to database tables; in development they're
 * populated by clearly-marked seed data (see content/dev/verification-records).
 * Swapping seed → live data is a data-source change only; nothing here moves.
 */

export type VerificationCheckType =
  | "identity"
  | "ownership-documents"
  | "rera-registration"
  | "physical-visit"
  | "price-confirmation";

export type VerificationCheckStatus =
  | "passed"
  | "pending"
  | "failed"
  | "not-applicable";

export interface VerificationCheck {
  type: VerificationCheckType;
  status: VerificationCheckStatus;
  detail: string;
  /** ISO 8601 timestamp. */
  checkedAt?: string;
  actor?: string;
}

export type VerificationEventKind =
  | "submitted"
  | "assigned"
  | "check-completed"
  | "verified"
  | "info-requested"
  | "reverified";

export interface VerificationEvent {
  id: string;
  /** ISO 8601 timestamp. */
  at: string;
  kind: VerificationEventKind;
  title: string;
  detail?: string;
  actor: string;
}

export interface ReraStatus {
  registered: boolean;
  registrationNumber?: string;
  projectName?: string;
  matchedAt?: string;
}

export interface OwnerVerification {
  verified: boolean;
  method?: "aadhaar-otp" | "documents" | "in-person";
  verifiedAt?: string;
}

/** Provenance — the single flag that separates seeded dev data from live data.
 *  Any UI showing a `dev-seed` record MUST visibly mark it as sample data. */
export type VerificationSource = "dev-seed" | "live";

export interface VerificationRecord {
  propertyId: string;
  /** The current achieved verification level. */
  level: VerificationLevel;
  checks: VerificationCheck[];
  /** Full audit trail, newest first. */
  timeline: VerificationEvent[];
  rera: ReraStatus;
  owner: OwnerVerification;
  priceConfirmed: boolean;
  lastVerifiedAt?: string;
  source: VerificationSource;
}
