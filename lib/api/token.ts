/**
 * In-memory holder for the current access token. The auth layer (Phase 1) is
 * the sole writer — it calls `setAccessToken` on sign-in/refresh and clears it
 * on sign-out. Keeping it here, rather than importing the auth store into the
 * API client, avoids a circular dependency (auth store → api client → auth
 * store) and keeps `apiFetch` unaware of how auth is implemented.
 *
 * The token deliberately lives only in memory. Durable session persistence is
 * the auth store's responsibility; on a fresh page load the auth layer rehydrates
 * and re-seeds this holder before any authenticated request is made.
 */
let accessToken: string | null = null;

export function getAccessToken(): string | null {
  return accessToken;
}

export function setAccessToken(token: string | null): void {
  accessToken = token;
}
