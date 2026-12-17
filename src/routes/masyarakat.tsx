import { Outlet, createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";
import { RoleGate } from "@/components/role-gate";

export const Route = createFileRoute("/masyarakat")({
  component: ClientLayout,
});

function ClientLayout() {
  return (
    <RoleGate role="client">
      <AppShell role="client">
        <Outlet />
      </AppShell>
    </RoleGate>
  );
}
