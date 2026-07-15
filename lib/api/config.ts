/**
 * Base URL of the TBN FastAPI backend. Defaults to the local dev server; set
 * `NEXT_PUBLIC_API_URL` (e.g. in `.env.local` or the deployment environment) to
 * point the app at a staging/production API. The trailing slash is trimmed so
 * callers can always pass paths beginning with "/".
 */
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"
).replace(/\/+$/, "");
