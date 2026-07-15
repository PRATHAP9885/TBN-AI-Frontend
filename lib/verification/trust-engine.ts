import type { VerificationLevel } from "@/lib/types";
import type { TrustScore, TrustFactor } from "@/lib/trust";
import type { VerificationRecord } from "./types";

/**
 * The production trust-score engine. It computes a score from a
 * VerificationRecord — the same object the live data source will return — so
 * the number is identical whether the record is seeded or real. Fully
 * transparent: the exact factor breakdown is returned for display.
 */
const VERIFICATION_POINTS: Record<VerificationLevel, number> = {
  "physically-verified": 45,
  "rera-matched": 38,
  "documents-checked": 32,
  "owner-listed": 22,
};

const VERIFICATION_NOTE: Record<VerificationLevel, string> = {
  "physically-verified": "A TBN specialist visited and confirmed the home in person.",
  "rera-matched": "Matched to its official RERA registration.",
  "documents-checked": "Ownership and title documents reviewed by our team.",
  "owner-listed": "Listed directly by the verified owner.",
};

export function computeTrustScore(record: VerificationRecord): TrustScore {
  const factors: TrustFactor[] = [
    {
      label: "How it was verified",
      earned: VERIFICATION_POINTS[record.level],
      max: 45,
      met: true,
      note: VERIFICATION_NOTE[record.level],
    },
    {
      label: "Price verified",
      earned: record.priceConfirmed ? 25 : 0,
      max: 25,
      met: record.priceConfirmed,
      note: record.priceConfirmed
        ? "The real, all-in price has been confirmed."
        : "Price not yet confirmed by TBN.",
    },
    {
      label: "RERA matched",
      earned: record.rera.registered ? 20 : 0,
      max: 20,
      met: record.rera.registered,
      note: record.rera.registered
        ? "Registered with RERA and matched to its record."
        : "RERA registration not confirmed for this listing.",
    },
    {
      label: "Owner verified",
      earned: record.owner.verified ? 10 : 0,
      max: 10,
      met: record.owner.verified,
      note: record.owner.verified
        ? "The owner's identity has been verified."
        : "Owner identity not yet verified.",
    },
  ];

  const score = factors.reduce((sum, f) => sum + f.earned, 0);
  const band: TrustScore["band"] =
    score >= 90
      ? "Exceptional"
      : score >= 75
        ? "Strong"
        : score >= 60
          ? "Good"
          : "Basic";

  return { score, band, factors };
}
