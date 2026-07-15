import { RoleGate } from "@/components/auth/role-gate";

/**
 * Role enforcement for the seller workspace. Middleware already blocks
 * signed-out visitors at the edge; this gates by role so a buyer who somehow
 * holds a session can't reach listing management. Owners and agents (who list
 * on behalf of owners) belong here, and admins oversee everything.
 */
export default function SellLayout({ children }: { children: React.ReactNode }) {
  return <RoleGate roles={["seller", "agent", "admin"]}>{children}</RoleGate>;
}
