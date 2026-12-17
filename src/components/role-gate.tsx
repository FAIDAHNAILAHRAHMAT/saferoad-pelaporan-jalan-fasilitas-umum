import { useNavigate } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import { useApp } from "@/hooks/use-app";
import { homeFor, type Role } from "@/lib/reports";

/** Hanya menampilkan isi untuk peran yang sesuai; selain itu diarahkan ke halaman yang benar. */
export function RoleGate({ role, children }: { role: Role; children: ReactNode }) {
  const { user } = useApp();
  const navigate = useNavigate();
  const userRole = user?.role;

  useEffect(() => {
    if (userRole === role) return;
    void navigate({ to: userRole ? homeFor(userRole) : "/", replace: true });
  }, [userRole, role, navigate]);

  if (userRole !== role) return null;
  return <>{children}</>;
}
