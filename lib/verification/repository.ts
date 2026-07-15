import type { VerificationRecord } from "./types";
import { DEV_VERIFICATION_RECORDS } from "@/content/dev/verification-records";

/**
 * The one seam between the app and its verification data. Every consumer —
 * property pages, the agent queue, API route handlers — depends on this
 * interface, never on a concrete dataset. Going to production means adding a
 * `LiveVerificationRepository` (backed by the DB/API) and returning it from
 * `getVerificationRepository()`. No UI or business logic changes.
 *
 * Methods are async on purpose, so a network-backed implementation is a drop-in.
 */
export interface VerificationRepository {
  getRecord(propertyId: string): Promise<VerificationRecord | null>;
  listQueue(): Promise<VerificationRecord[]>;
}

class DevVerificationRepository implements VerificationRepository {
  async getRecord(propertyId: string): Promise<VerificationRecord | null> {
    return DEV_VERIFICATION_RECORDS.get(propertyId) ?? null;
  }

  async listQueue(): Promise<VerificationRecord[]> {
    return [...DEV_VERIFICATION_RECORDS.values()].filter((r) =>
      r.checks.some((c) => c.status === "pending"),
    );
  }
}

let instance: VerificationRepository | null = null;

/**
 * Returns the active verification data source. Swap point for production:
 *   if (process.env.TBN_VERIFICATION_SOURCE === "live")
 *     return new LiveVerificationRepository();
 */
export function getVerificationRepository(): VerificationRepository {
  if (!instance) instance = new DevVerificationRepository();
  return instance;
}
