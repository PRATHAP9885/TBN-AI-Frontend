/* ------------------------------------------------------------------------- *
 *  DEVELOPMENT / TEST DATA — NOT VERIFIED LOCALITY FACTS
 *
 *  Synthetic, representative locality descriptions marked `source: "dev-seed"`.
 *  Surfaced in the UI as sample data. Replace with a live locality-intelligence
 *  source — the LocalityGuideData shape and all UI stay unchanged.
 * ------------------------------------------------------------------------- */

export interface LocalityGuideData {
  city: string;
  summary: string;
  connectivity: string;
  schools: string;
  water: string;
  growth: string;
  source: "dev-seed";
}

const dev = (
  city: string,
  summary: string,
  connectivity: string,
  schools: string,
  water: string,
  growth: string,
): LocalityGuideData => ({
  city,
  summary,
  connectivity,
  schools,
  water,
  growth,
  source: "dev-seed",
});

export const DEV_LOCALITIES: Record<string, LocalityGuideData> = {
  Bengaluru: dev(
    "Bengaluru",
    "India's tech capital — strong job market, established social infrastructure, traffic the main trade-off.",
    "Namma Metro is expanding; peak-hour road commutes can be long on the eastern IT corridors.",
    "A dense mix of reputed international and CBSE/ICSE schools across most residential pockets.",
    "Largely Cauvery-supplied in core areas; borewell dependence rises on the outskirts.",
    "Steady long-term demand anchored by IT/ITeS; peripheral corridors seeing new supply.",
  ),
  Pune: dev(
    "Pune",
    "Education and manufacturing hub with a gentler pace than the metros and improving infrastructure.",
    "Metro lines are opening in phases; IT hubs like Hinjewadi/Kharadi remain commute-sensitive.",
    "Well-served by long-established schools and colleges across the city.",
    "Generally reliable municipal supply in developed areas.",
    "Consistent end-user and rental demand from IT and student populations.",
  ),
  Mumbai: dev(
    "Mumbai",
    "India's financial capital — unmatched connectivity and liquidity, at the country's highest prices.",
    "Dense suburban rail and expanding metro; proximity to a station strongly affects value.",
    "Widest choice of premier schools and colleges in the country.",
    "Municipal supply is generally consistent in serviced areas.",
    "Deep, liquid market; redevelopment is a major long-term driver.",
  ),
  Hyderabad: dev(
    "Hyderabad",
    "A fast-growing IT and pharma hub known for relatively affordable, well-planned western corridors.",
    "Metro covers key routes; the western IT belt (Gachibowli/HITEC City) is well connected.",
    "Strong cluster of international schools around the IT corridor.",
    "Reliable in planned townships; verify borewell/municipal mix on the periphery.",
    "Among the stronger recent appreciation stories, led by the IT corridor.",
  ),
  Chennai: dev(
    "Chennai",
    "Established metro with a large auto and IT base and a strong end-user culture.",
    "The OMR IT corridor and metro expansion shape commute patterns.",
    "Deep bench of reputed schools and colleges.",
    "Supply varies seasonally in some pockets — worth checking locally.",
    "Stable, end-user-driven demand rather than speculative swings.",
  ),
  Gurugram: dev(
    "Gurugram",
    "A corporate and millennial-city hub with premium condominium supply along the expressway corridors.",
    "Rapid Metro plus expressway access; internal congestion during peaks.",
    "Many international schools concentrated along the Golf Course corridors.",
    "Township-dependent; established projects manage supply well.",
    "Cyclical but supported by strong corporate occupier demand.",
  ),
  Noida: dev(
    "Noida",
    "Planned satellite city with wide roads, newer sectors, and improving metro links.",
    "Aqua/Blue line metro plus expressways; the upcoming airport is a talking point.",
    "Good spread of schools across the planned sectors.",
    "Generally planned supply in the newer sectors.",
    "Infrastructure-led; expressway and airport corridors are the watch items.",
  ),
  "New Delhi": dev(
    "New Delhi",
    "The national capital — mature infrastructure, deep social amenities, wide price range by pocket.",
    "One of the country's most extensive metro networks.",
    "Extensive choice of long-established schools and institutions.",
    "Municipal supply generally consistent in serviced colonies.",
    "Mature, end-user market with pocket-by-pocket variation.",
  ),
  Ahmedabad: dev(
    "Ahmedabad",
    "A business-friendly city with rapidly improving infrastructure and comparatively value pricing.",
    "Metro and BRTS plus wide arterial roads; the SG Highway belt is well connected.",
    "Growing base of reputed schools along the western corridors.",
    "Reliable municipal supply in developed western areas.",
    "Steady growth supported by industry and improving connectivity.",
  ),
};

export function getLocalityGuide(city: string): LocalityGuideData | null {
  return DEV_LOCALITIES[city] ?? null;
}
