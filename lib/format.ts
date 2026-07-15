import type { VerificationLevel, VerificationMeta } from "./types";

const inr = new Intl.NumberFormat("en-IN");

/** Trim trailing zeros: 1.50 -> "1.5", 2.00 -> "2". */
function trim(n: number): string {
  return Number(n.toFixed(2)).toString();
}

/**
 * Indian short currency: crore / lakh, never millions.
 * 8500000 -> "₹85 L", 14500000 -> "₹1.45 Cr"
 */
export function formatInrShort(value: number): string {
  if (value >= 1_00_00_000) return `₹${trim(value / 1_00_00_000)} Cr`;
  if (value >= 1_00_000) return `₹${trim(value / 1_00_000)} L`;
  return `₹${inr.format(value)}`;
}

export function formatInrFull(value: number): string {
  return `₹${inr.format(value)}`;
}

export function formatArea(sqft: number): string {
  return `${inr.format(sqft)} sq.ft`;
}

/**
 * The single source of truth for what each verification level means.
 * Rendered wherever a VerificationBadge appears so the claim is never vague.
 */
export const VERIFICATION_META: Record<VerificationLevel, VerificationMeta> = {
  "physically-verified": {
    label: "Physically Verified",
    meaning:
      "A TBN specialist visited this property in person and confirmed it exists and matches the listing.",
  },
  "documents-checked": {
    label: "Documents Checked",
    meaning:
      "Ownership and title documents have been reviewed by our verification team.",
  },
  "rera-matched": {
    label: "RERA Matched",
    meaning:
      "This project is registered with RERA and matched to its official registration.",
  },
  "owner-listed": {
    label: "Owner Listed",
    meaning:
      "Listed directly by the verified owner — no broker in between, no spam.",
  },
};
