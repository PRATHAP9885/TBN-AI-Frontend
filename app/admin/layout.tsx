import { RoleGate } from "@/components/auth/role-gate";

/**
 * Role enforcement for the admin area. Admins oversee the whole platform, so
 * this is the tightest gate — admin only. Middleware blocks signed-out access
 * at the edge (it matches /admin/:path*); RoleGate enforces the role here.
 */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <RoleGate roles={["admin"]}>{children}</RoleGate>;
}
