import { RoleGate } from "@/components/auth/role-gate";

/**
 * Role enforcement for the agent workspace — verification queue and lead
 * management. This is TBN staff work, so only agents (and admins, who oversee
 * the platform) may enter. Middleware handles the signed-out case at the edge.
 */
export default function AgentLayout({ children }: { children: React.ReactNode }) {
  return <RoleGate roles={["agent", "admin"]}>{children}</RoleGate>;
}
