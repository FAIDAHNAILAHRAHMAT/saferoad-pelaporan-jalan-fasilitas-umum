import { Link, createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ClipboardList, FilePlus2, Hourglass, Wrench } from "lucide-react";
import { useState } from "react";

import { EmptyState, ReportDetailDialog, ReportList, StatCard } from "@/components/report-views";
import { Button } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";
import { countByStatus, reportsForUser, sortNewest } from "@/lib/reports";

export const Route = createFileRoute("/masyarakat/")({
  head: () => ({
    meta: [
      { title: "Dashboard Masyarakat – SafeRoad" },
      { name: "description", content: "Ringkasan laporan kerusakan yang Anda kirim dan status penanganannya." },
      { property: "og:title", content: "Dashboard Masyarakat – SafeRoad" },
      { property: "og:description", content: "Ringkasan laporan kerusakan yang Anda kirim dan status penanganannya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClientDashboard,
});

function ClientDashboard() {
  const { user, reports } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const mine = user ? reportsForUser(reports, user) : [];
  const counts = countByStatus(mine);
  const latest = sortNewest(mine).slice(0, 3);
  const selected = mine.find((r) => r.id === openId) ?? null;

  return (
    <>
      <section className="bg-hero relative overflow-hidden rounded-3xl p-6 text-primary-foreground shadow-soft sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-sky/30 blur-3xl"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm text-primary-foreground/75">Dashboard Masyarakat</p>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Halo, {user?.name.split(" ")[0] ?? "Warga"} 👋
            </h1>
            <p className="mt-2 max-w-md text-sm text-primary-foreground/80">
              Menemukan jalan atau fasilitas umum yang rusak? Laporkan sekarang agar segera ditangani.
            </p>
          </div>
          <Button asChild size="lg" variant="secondary" className="shrink-0">
            <Link to="/masyarakat/tambah">
              <FilePlus2 className="size-4" /> Buat laporan
            </Link>
          </Button>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Laporan saya" value={mine.length} icon={<ClipboardList className="size-4.5" />} />
        <StatCard label="Menunggu" value={counts.Menunggu} tone="warning" icon={<Hourglass className="size-4.5" />} />
        <StatCard label="Diproses" value={counts.Diproses} tone="info" icon={<Wrench className="size-4.5" />} />
        <StatCard label="Selesai" value={counts.Selesai} tone="success" icon={<CheckCircle2 className="size-4.5" />} />
      </div>

      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-foreground">Laporan terbaru saya</h2>
          <Link to="/masyarakat/laporan" className="shrink-0 text-sm font-semibold text-primary hover:underline">
            Lihat semua
          </Link>
        </div>
        {latest.length > 0 ? (
          <ReportList reports={latest} showReporter={false} onOpen={(r) => setOpenId(r.id)} />
        ) : (
          <EmptyState title="Belum ada laporan" hint="Laporan yang Anda kirim akan muncul di sini." />
        )}
      </section>

      <ReportDetailDialog report={selected} onClose={() => setOpenId(null)} />
    </>
  );
}
