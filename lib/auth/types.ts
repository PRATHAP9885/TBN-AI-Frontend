/**
 * Authentication domain. UI and route guards code against these types and the
 * AuthProvider interface — never a concrete backend. Swapping the dev provider
 * for a FastAPI/JWT one (see provider.ts) is the only change needed for prod.
 */

export type Role = "buyer" | "seller" | "agent" | "admin";

export const ROLES: { value: Role; label: string; description: string }[] = [
  { value: "buyer", label: "Buyer / Renter", description: "Search and enquire on verified homes" },
  { value: "seller", label: "Owner / Seller", description: "List and manage your properties" },
  { value: "agent", label: "Agent", description: "Verify listings and manage leads" },
  { value: "admin", label: "Admin", description: "Oversee the platform" },
];

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: number;
}

export interface Session {
  token: string;
  user: User;
  /** Epoch ms. */
  expiresAt: number;
}

export interface Credentials {
  email: string;
  password: string;
  remember?: boolean;
}

export interface SignUpInput {
  name: string;
  email: string;
  password: string;
  role: Role;
  remember?: boolean;
}

export type AuthResult =
  | { ok: true; session: Session }
  | { ok: false; error: string };

/** Where each role lands after signing in. */
export function defaultRouteForRole(role: Role): string {
  switch (role) {
    case "seller":
      return "/sell";
    case "agent":
      return "/agent";
    case "admin":
      return "/admin";
    default:
      return "/dashboard";
  }
}
