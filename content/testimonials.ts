import type { Testimonial } from "@/lib/types";

/**
 * Representative voices used to build the UI. These MUST be replaced with real,
 * consented, verifiable testimonials before launch — fabricated named quotes
 * shown as genuine would violate TBN's core trust promise.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-anjali",
    quote:
      "I could see the real price and the actual flat before I ever spoke to anyone. No broker called me fifty times. That alone made me trust it.",
    name: "Anjali",
    role: "First-time buyer",
    city: "Pune",
    outcome: "Bought a 2 BHK in 5 weeks",
  },
  {
    id: "t-rahul",
    quote:
      "Every listing said exactly what had been verified. When something says 'physically verified', it means someone actually went there. That honesty is rare.",
    name: "Rahul",
    role: "Renter",
    city: "Bengaluru",
    outcome: "Rented without a single spam call",
  },
  {
    id: "t-meera",
    quote:
      "The affordability guidance was blunt with me in a good way — it told me what I could realistically afford, not what would earn someone a commission.",
    name: "Meera",
    role: "Home buyer",
    city: "Hyderabad",
    outcome: "Shortlisted 4 verified homes",
  },
];
