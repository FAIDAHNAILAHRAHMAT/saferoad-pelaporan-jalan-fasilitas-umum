import { Link, useNavigate } from "@tanstack/react-router";
import { ClipboardList, FilePlus2, LayoutDashboard, LogOut } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/logo";
import { useApp } from "@/hooks/use-app";
import type { Role } from "@/lib/reports";

const adminNav = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/laporan", label: "Data Laporan", icon: ClipboardList, exact: false },
] as const;

const clientNav = [
  { to: "/masyarakat", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/masyarakat/tambah", label: "Buat Laporan", icon: FilePlus2, exact: false },
  { to: "/masyarakat/laporan", label: "Riwayat Laporan", icon: ClipboardList, exact: false },
] as const;

export function AppShell({ role, children }: { role: Role; children: ReactNode }) {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const nav = role === "admin" ? adminNav : clientNav;
  const roleLabel = role === "admin" ? "Admin" : "Masyarakat";
  const initials = (user?.name ?? "?")
    .split(" ")
    .slice(0, 2)
    .map((p) => p.charAt(0))
    .join("")
    .toUpperCase();

  const handleLogout = () => {
    logout();
    void navigate({ to: "/" });
  };

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      {/* Sidebar desktop */}
      <aside className="sticky top-0 hidden h-screen flex-col bg-sidebar text-sidebar-foreground lg:flex">
        <div className="px-6 py-6">
          <Logo tone="light" className="text-sidebar-accent-foreground" />
          <p className="mt-2 text-xs text-sidebar-foreground/70">Pelaporan kerusakan jalan &amp; fasilitas umum</p>
        </div>
        <nav className="flex-1 space-y-1 px-3" aria-label="Menu utama">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              activeProps={{ className: "bg-sidebar-primary !text-sidebar-primary-foreground hover:!bg-sidebar-primary" }}
            >
              <item.icon className="size-4.5 shrink-0" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sidebar-accent text-sm font-bold text-sidebar-accent-foreground">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-sidebar-accent-foreground">{user?.name}</p>
              <p className="text-xs text-sidebar-foreground/70">{roleLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-sidebar-border px-3 py-2 text-sm font-medium transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <LogOut className="size-4" /> Keluar
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        {/* Header mobile */}
        <header className="sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 bg-sidebar px-4 py-3 text-sidebar-accent-foreground lg:hidden">
          <div className="min-w-0">
            <Logo tone="light" />
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-sidebar-border px-3 py-1.5 text-sm font-medium"
          >
            <LogOut className="size-4" /> Keluar
          </button>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-12 lg:pt-10">{children}</main>

        {/* Navigasi bawah mobile */}
        <nav
          className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-card lg:hidden"
          aria-label="Menu utama"
        >
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className="flex min-w-0 flex-1 flex-col items-center gap-1 px-2 py-2.5 text-[11px] font-medium text-muted-foreground"
              activeProps={{ className: "!text-primary" }}
            >
              <item.icon className="size-5" />
              <span className="truncate">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{title}</h1>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
