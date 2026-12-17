import { useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { useApp } from "@/hooks/use-app";
import { homeFor, type Role } from "@/lib/reports";

/** Hanya menampilkan isi untuk peran yang sesuai; selain itu diarahkan ke halaman yang benar. */
export function RoleGate({ role, children }: { role: Role; children: ReactNode }) {
  const { user, ready } = useApp();
  const navigate = useNavigate();
  const userRole = user?.role;

  useEffect(() => {
    if (!ready || userRole === role) return;
    void navigate({ to: userRole ? homeFor(userRole) : "/", replace: true });
  }, [ready, userRole, role, navigate]);

  if (!ready || userRole !== role) return null;
  return <>{children}</>;
}
