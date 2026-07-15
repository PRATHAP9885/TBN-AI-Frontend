import { NextResponse, type NextRequest } from "next/server";

/**
 * Edge route protection. Redirects unauthenticated visitors away from the
 * authenticated workspaces to sign-in (carrying `next` so they return after
 * login). Presence of the session cookie is checked here; fine-grained role
 * checks happen in the client RoleGate. In production the cookie carries a JWT
 * and this is where it would be verified.
 *
 * Buyer conveniences (search, saved, dashboard, compare, alerts, profile) are
 * intentionally NOT gated — TBN's promise is "browse and save, no login".
 */
export function middleware(request: NextRequest) {
  const hasSession = Boolean(request.cookies.get("tbn_session")?.value);
  if (hasSession) return NextResponse.next();

  const url = request.nextUrl.clone();
  const next = url.pathname + url.search;
  url.pathname = "/sign-in";
  url.search = `?next=${encodeURIComponent(next)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/sell/:path*", "/agent/:path*", "/admin/:path*"],
};
