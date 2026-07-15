import { API_BASE_URL } from "./config";

/**
 * Production readiness payload from the backend's unauthenticated `GET /health`
 * (mirrors `ProductionHealthResponse`). The endpoint answers HTTP 200 when
 * healthy and 503 when degraded — both carry this body — so we read it directly
 * rather than through `apiFetch`, which would treat 503 as an error.
 */
export interface HealthStatus {
  status: "ok" | "degraded" | string;
  application: string;
  version: string;
  database: "connected" | "unavailable" | string;
  scheduler: "running" | "stopped" | "disabled" | string;
  uptime_seconds: number;
  started_at: string;
}

export interface HealthResult {
  /** True only when the backend answered and reports overall status "ok". */
  ok: boolean;
  reachable: boolean;
  data?: HealthStatus;
}

/** Probe backend connectivity. Never throws — returns a structured result. */
export async function getHealth(): Promise<HealthResult> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      headers: { Accept: "application/json" },
    });
    const data = (await response.json()) as HealthStatus;
    return { ok: data.status === "ok", reachable: true, data };
  } catch {
    return { ok: false, reachable: false };
  }
}
