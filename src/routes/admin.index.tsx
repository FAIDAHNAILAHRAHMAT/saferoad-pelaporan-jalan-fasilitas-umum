import { Link, createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ClipboardList, Hourglass, Wrench } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/app-shell";
import { ReportDetailDialog, ReportList, StatCard } from "@/components/report-views";
import { Button } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";
import { countByStatus, sortNewest, type ReportStatus } from "@/lib/reports";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Dashboard Admin – SafeRoad" },
      { name: "description", content: "Ringkasan seluruh laporan kerusakan jalan dan fasilitas umum untuk admin SafeRoad." },
      { property: "og:title", content: "Dashboard Admin – SafeRoad" },
      { property: "og:description", content: "Ringkasan seluruh laporan kerusakan jalan dan fasilitas umum untuk admin SafeRoad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const { user, reports, updateStatus } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const counts = countByStatus(reports);
  const latest = sortNewest(reports).slice(0, 5);
  const selected = reports.find((r) => r.id === openId) ?? null;

  const byType = Object.entries(
    reports.reduce<Record<string, number>>((acc, r) => {
      acc[r.type] = (acc[r.type] ?? 0) + 1;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1]);
  const maxType = byType[0]?.[1] ?? 1;

  const handleSave = (id: string, status: ReportStatus) => {
    if (updateStatus(id, status)) {
      toast.success(`Status ${id} diubah menjadi ${status}`);
      setOpenId(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Dashboard Admin"
        description={`Selamat datang, ${user?.name ?? "Admin"}. Berikut ringkasan laporan masyarakat.`}
        action={
          <Button asChild>
            <Link to="/admin/laporan">Lihat semua laporan</Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <StatCard label="Total laporan" value={reports.length} icon={<ClipboardList className="size-4.5" />} />
        <StatCard label="Menunggu" value={counts.Menunggu} tone="warning" icon={<Hourglass className="size-4.5" />} />
        <StatCard label="Diproses" value={counts.Diproses} tone="info" icon={<Wrench className="size-4.5" />} />
        <StatCard label="Selesai" value={counts.Selesai} tone="success" icon={<CheckCircle2 className="size-4.5" />} />
      </div>

      <div className="mt-8 grid gap-8">
        <section className="min-w-0">
          <h2 className="mb-3 text-lg font-bold text-foreground">Laporan terbaru</h2>
          <ReportList reports={latest} showReporter onOpen={(r) => setOpenId(r.id)} />
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h2 className="text-lg font-bold text-foreground">Jenis kerusakan</h2>
          <p className="text-sm text-muted-foreground">Jumlah laporan per jenis</p>
          <ul className="mt-4 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {byType.map(([type, count]) => (
              <li key={type}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="min-w-0 truncate font-medium text-foreground">{type}</span>
                  <span className="shrink-0 font-bold text-primary">{count}</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-secondary">
                  <div className="h-2 rounded-full bg-info" style={{ width: `${(count / maxType) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <ReportDetailDialog report={selected} onClose={() => setOpenId(null)} onSaveStatus={handleSave} />
    </>
  );
}
