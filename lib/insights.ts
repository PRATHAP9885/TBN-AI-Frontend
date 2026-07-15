import { ALL_PROPERTIES } from "@/content/properties";
import type { Property } from "./types";

export interface InvestmentInsight {
  pricePerSqft: number;
  peerCount: number;
  peerMedianPpsf: number | null;
  deltaPct: number | null;
  read: string;
}

/**
 * Honest, computed investment insight: this home's price per sq.ft benchmarked
 * against comparable verified homes (same city + intent) in the real inventory.
 * No fabricated appreciation trends or yields — only what the data supports.
 */
export function investmentInsights(p: Property): InvestmentInsight {
  const ppsf = Math.round(p.priceInr / p.areaSqft);
  const peers = ALL_PROPERTIES.filter(
    (q) => q.id !== p.id && q.city === p.city && q.intent === p.intent,
  );
  const peerPpsf = peers
    .map((q) => q.priceInr / q.areaSqft)
    .sort((a, b) => a - b);
  const median = peerPpsf.length
    ? peerPpsf[Math.floor(peerPpsf.length / 2)]
    : null;
  const deltaPct =
    median !== null ? Math.round(((ppsf - median) / median) * 100) : null;

  let read: string;
  if (deltaPct === null) {
    read = `Not enough comparable verified homes in ${p.city} yet to benchmark this price.`;
  } else if (deltaPct <= -5) {
    read = `Priced competitively — about ${Math.abs(deltaPct)}% below comparable verified homes in ${p.city}.`;
  } else if (deltaPct >= 5) {
    read = `At a premium — about ${deltaPct}% above comparable verified homes in ${p.city}.`;
  } else {
    read = `Right in line with comparable verified homes in ${p.city}.`;
  }

  return {
    pricePerSqft: ppsf,
    peerCount: peers.length,
    peerMedianPpsf: median !== null ? Math.round(median) : null,
    deltaPct,
    read,
  };
}
