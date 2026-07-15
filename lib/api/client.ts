import { API_BASE_URL } from "./config";
import { getAccessToken } from "./token";

/**
 * The single seam between the frontend and the TBN FastAPI backend. Every
 * feature calls the backend through `apiFetch` — never `fetch` directly — so
 * base URL, JSON handling, auth, and error shape are consistent everywhere.
 *
 * Errors always surface as `ApiError`: network failures as status 0, and any
 * non-2xx response with the backend's `{ detail }` message when present, so UI
 * can show a real, human message instead of a generic failure.
 */
export class ApiError extends Error {
  constructor(
    /** HTTP status, or 0 when the request never reached the server. */
    readonly status: number,
    message: string,
    /** Raw `detail` payload from the backend, when present. */
    readonly detail?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }

  /** True when the request never reached the server (offline, CORS, DNS). */
  get isNetworkError(): boolean {
    return this.status === 0;
  }
}

export interface ApiFetchOptions extends Omit<RequestInit, "body"> {
  /** Request body — serialized to JSON automatically. */
  body?: unknown;
  /** Attach the current bearer token (default true). Set false for public endpoints. */
  auth?: boolean;
}

function extractDetailMessage(data: unknown, status: number): string {
  if (data && typeof data === "object" && "detail" in data) {
    const detail = (data as { detail: unknown }).detail;
    if (typeof detail === "string") return detail;
    // FastAPI validation errors come back as a list of {loc, msg, type}.
    if (Array.isArray(detail) && detail.length > 0) {
      const first = detail[0];
      if (first && typeof first === "object" && "msg" in first) {
        return String((first as { msg: unknown }).msg);
      }
    }
  }
  return `Request failed (${status}).`;
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function apiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { body, auth = true, headers, ...rest } = options;
  const finalHeaders = new Headers(headers);
  if (body !== undefined && !finalHeaders.has("Content-Type")) {
    finalHeaders.set("Content-Type", "application/json");
  }
  if (auth) {
    const token = getAccessToken();
    if (token) finalHeaders.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers: finalHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(
      0,
      "Couldn’t reach the server. Please check your connection and try again.",
    );
  }

  if (response.status === 204) return undefined as T;

  const text = await response.text();
  const data = text ? safeJson(text) : null;

  if (!response.ok) {
    throw new ApiError(response.status, extractDetailMessage(data, response.status), data);
  }

  return data as T;
}
