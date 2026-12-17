import { Outlet, createFileRoute } from "@tanstack/react-router";

import { AppShell } from "@/components/app-shell";
import { RoleGate } from "@/components/role-gate";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  return (
    <RoleGate role="admin">
      <AppShell role="admin">
        <Outlet />
      </AppShell>
    </RoleGate>
  );
}
