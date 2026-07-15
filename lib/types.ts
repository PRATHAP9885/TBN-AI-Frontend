export type Intent = "buy" | "rent";

/**
 * Verification level is the load-bearing trust primitive. Each level states
 * exactly WHAT was verified — vague "verified" badges are why Indian buyers
 * distrust the category.
 */
export type VerificationLevel =
  | "physically-verified"
  | "documents-checked"
  | "rera-matched"
  | "owner-listed";

export interface VerificationMeta {
  label: string;
  /** Plain-language description of what this level actually guarantees. */
  meaning: string;
}

export interface Property {
  id: string;
  title: string;
  locality: string;
  city: string;
  /** Absolute value in rupees. Formatted to lakh/crore at render time. */
  priceInr: number;
  intent: Intent;
  bedrooms: number;
  bathrooms: number;
  areaSqft: number;
  propertyType: string;
  verification: VerificationLevel;
  /** Real property photography, optimized by next/image at render time. */
  image: { src: string; alt: string };
  /** Two hues seeding a gradient placeholder shown while the photo loads. */
  media: { from: string; to: string };
  /** True only when TBN has confirmed the price is the real, all-in ask. */
  priceVerified: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  city: string;
  outcome: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export type ListingStatus = "draft" | "published";

/** A seller-created listing, stored privately on-device in this prototype. */
export interface Listing {
  id: string;
  status: ListingStatus;
  intent: Intent;
  propertyType: string;
  title: string;
  city: string;
  locality: string;
  priceInr: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  areaSqft: number | null;
  description: string;
  /** Downscaled data-URL photos the seller uploaded. */
  photos: string[];
  /** Set by an agent in the verification queue once checked. */
  verification?: VerificationLevel;
  createdAt: number;
  updatedAt: number;
}
