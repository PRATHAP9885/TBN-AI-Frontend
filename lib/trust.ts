import type { Property, VerificationLevel } from "./types";

export interface TrustFactor {
  label: string;
  earned: number;
  max: number;
  met: boolean;
  note: string;
}

export interface TrustScore {
  score: number;
  band: "Exceptional" | "Strong" | "Good" | "Basic";
  factors: TrustFactor[];
}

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

/**
 * A transparent, honest trust score derived ONLY from a listing's real
 * verification attributes — no invented history, dates or registration numbers.
 * The full factor breakdown is shown to the user so the number is never a black
 * box.
 */
export function trustScore(p: Property): TrustScore {
  const factors: TrustFactor[] = [
    {
      label: "How it was verified",
      earned: VERIFICATION_POINTS[p.verification],
      max: 45,
      met: true,
      note: VERIFICATION_NOTE[p.verification],
    },
    {
      label: "Price verified",
      earned: p.priceVerified ? 25 : 0,
      max: 25,
      met: p.priceVerified,
      note: p.priceVerified
        ? "The real, all-in price has been confirmed."
        : "Price not yet confirmed by TBN.",
    },
    {
      label: "RERA matched",
      earned: p.verification === "rera-matched" ? 20 : 0,
      max: 20,
      met: p.verification === "rera-matched",
      note:
        p.verification === "rera-matched"
          ? "Registered with RERA and matched to its record."
          : "RERA registration not confirmed for this listing.",
    },
    {
      label: "Contact privacy guaranteed",
      earned: 10,
      max: 10,
      met: true,
      note: "Your number is never shared with brokers — a platform guarantee.",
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
