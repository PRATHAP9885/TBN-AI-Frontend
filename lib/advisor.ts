import type { Property } from "./types";
import type { VerificationRecord, VerificationCheckType } from "./verification/types";
import type { InvestmentInsight } from "./insights";
import type { Profile } from "./profile-store";
import { formatInrShort } from "./format";

export type AdviceTone = "good" | "watch" | "info";

export interface Advice {
  tone: AdviceTone;
  title: string;
  detail: string;
}

const CHECK_LABEL: Record<VerificationCheckType, string> = {
  identity: "owner identity",
  "ownership-documents": "the ownership documents",
  "rera-registration": "RERA registration",
  "physical-visit": "a physical site visit",
  "price-confirmation": "price confirmation",
};

/**
 * A deterministic property advisor. Every point is *computed* from real data
 * (the listing, its verification record, the value benchmark) and the buyer's
 * own stated preferences — no generative guesswork. It flags what to check and
 * ask; it never makes the decision (Bible §11).
 */
export function buildAdvice(
  property: Property,
  record: VerificationRecord | null,
  insight: InvestmentInsight,
  profile: Partial<Profile>,
): Advice[] {
  const advice: Advice[] = [];

  if (profile.maxBudget) {
    if (property.priceInr <= profile.maxBudget) {
      const pct = Math.round((property.priceInr / profile.maxBudget) * 100);
      advice.push({
        tone: "good",
        title: "Within your budget",
        detail: `At ${formatInrShort(property.priceInr)}, this is about ${pct}% of the ${formatInrShort(profile.maxBudget)} ceiling you set.`,
      });
    } else {
      advice.push({
        tone: "watch",
        title: "Above your budget",
        detail: `This is ${formatInrShort(property.priceInr)} — over the ${formatInrShort(profile.maxBudget)} you set. Worth a rethink, or a stretch you're sure about.`,
      });
    }
  }

  if (profile.minBeds && property.bedrooms < profile.minBeds) {
    advice.push({
      tone: "watch",
      title: "Fewer bedrooms than you wanted",
      detail: `This has ${property.bedrooms}; you set a minimum of ${profile.minBeds}.`,
    });
  }

  if (insight.deltaPct !== null) {
    if (insight.deltaPct <= -5) {
      advice.push({ tone: "good", title: "Competitively priced", detail: insight.read });
    } else if (insight.deltaPct >= 5) {
      advice.push({
        tone: "watch",
        title: "Priced at a premium",
        detail: `${insight.read} Make sure the extras justify it.`,
      });
    } else {
      advice.push({ tone: "info", title: "Fairly priced for the area", detail: insight.read });
    }
  }

  if (record) {
    if (record.level === "physically-verified") {
      advice.push({
        tone: "good",
        title: "Strongly verified",
        detail: "A TBN specialist visited in person — the highest verification tier.",
      });
    }
    if (record.rera.registered) {
      advice.push({
        tone: "good",
        title: "RERA registered",
        detail: "Matched to an official RERA registration.",
      });
    }
    for (const check of record.checks) {
      if (check.status === "pending") {
        advice.push({
          tone: "watch",
          title: `Ask about ${CHECK_LABEL[check.type]}`,
          detail: check.detail,
        });
      }
    }
  }

  if (advice.length === 0) {
    advice.push({
      tone: "info",
      title: "Set your preferences for sharper guidance",
      detail:
        "Tell us your budget and must-haves in your profile and this advisor gets specific to you.",
    });
  }

  return advice;
}
