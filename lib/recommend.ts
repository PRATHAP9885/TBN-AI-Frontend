import { ALL_PROPERTIES } from "@/content/properties";
import type { Property } from "./types";
import type { Profile } from "./profile-store";

export interface RecoInput {
  savedIds: string[];
  viewedIds: string[];
  profile?: Partial<Profile>;
}

export interface RecoResult {
  property: Property;
  reasons: string[];
}

function topKey(counts: Map<string, number>): string | null {
  let best: string | null = null;
  let max = 0;
  for (const [key, n] of counts) {
    if (n > max) {
      max = n;
      best = key;
    }
  }
  return best;
}

/**
 * A transparent content-based recommender over the buyer's REAL on-device
 * signals (saved + recently-viewed + stated preferences). No LLM, no invented
 * "AI" output — every suggestion carries the honest reasons it was picked.
 */
export function recommendProperties(input: RecoInput, limit = 3): RecoResult[] {
  const { savedIds, viewedIds, profile } = input;
  const signalIds = [...new Set([...savedIds, ...viewedIds])];
  const signals = signalIds
    .map((id) => ALL_PROPERTIES.find((p) => p.id === id))
    .filter((p): p is Property => Boolean(p));

  const cities = new Map<string, number>();
  const intents = new Map<string, number>();
  let bedsSum = 0;
  let priceSum = 0;
  let count = 0;
  for (const s of signals) {
    cities.set(s.city, (cities.get(s.city) ?? 0) + 1);
    intents.set(s.intent, (intents.get(s.intent) ?? 0) + 1);
    bedsSum += s.bedrooms;
    priceSum += s.priceInr;
    count += 1;
  }

  const prefCity = profile?.homeCity || topKey(cities);
  const prefIntent = profile?.defaultIntent || topKey(intents);
  const prefBeds = profile?.minBeds ?? (count ? Math.round(bedsSum / count) : null);
  const prefMaxPrice =
    profile?.maxBudget ?? (count ? Math.round((priceSum / count) * 1.25) : null);

  // Nothing to personalise from.
  if (!prefCity && !prefIntent && !prefBeds && !prefMaxPrice) return [];

  const excluded = new Set(savedIds);
  const scored = ALL_PROPERTIES.filter((p) => !excluded.has(p.id)).map((p) => {
    let score = 0;
    const reasons: string[] = [];
    if (prefCity && p.city === prefCity) {
      score += 3;
      reasons.push(`In ${prefCity}, where you've been looking`);
    }
    if (prefIntent && p.intent === prefIntent) {
      score += 3;
    }
    if (prefBeds && p.bedrooms >= prefBeds) {
      score += 2;
      reasons.push(`${p.bedrooms} bedrooms`);
    }
    if (prefMaxPrice && p.priceInr <= prefMaxPrice) {
      score += 2;
      reasons.push("Within your budget");
    }
    if (p.verification === "physically-verified" || p.verification === "rera-matched") {
      score += 1;
    }
    return { property: p, score, reasons };
  });

  return scored
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ property, reasons }) => ({ property, reasons: reasons.slice(0, 2) }));
}
