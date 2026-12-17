import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { PageHeader } from "@/components/app-shell";
import { EmptyState, ReportDetailDialog, ReportList } from "@/components/report-views";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useApp } from "@/hooks/use-app";
import { STATUSES, sortNewest, type ReportStatus } from "@/lib/reports";

const ALL = "Semua";

export const Route = createFileRoute("/admin/laporan")({
  validateSearch: (search: Record<string, unknown>): { q?: string; status?: string } => {
    const q = search["q"];
    const status = search["status"];
    return {
      ...(typeof q === "string" && q ? { q } : {}),
      ...(typeof status === "string" && status ? { status } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Data Laporan – SafeRoad" },
      { name: "description", content: "Daftar seluruh laporan kerusakan jalan dan fasilitas umum beserta detail dan statusnya." },
      { property: "og:title", content: "Data Laporan – SafeRoad" },
      { property: "og:description", content: "Daftar seluruh laporan kerusakan jalan dan fasilitas umum beserta detail dan statusnya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminReports,
});

function AdminReports() {
  const { reports, updateStatus } = useApp();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [openId, setOpenId] = useState<string | null>(null);

  const q = search.q ?? "";
  const status = STATUSES.find((s) => s === search.status) ?? ALL;

  const setFilters = (next: { q: string; status: string }) => {
    void navigate({
      to: ".",
      replace: true,
      search: () => ({
        ...(next.q ? { q: next.q } : {}),
        ...(next.status !== ALL ? { status: next.status } : {}),
      }),
    });
  };

  const needle = q.trim().toLowerCase();
  const filtered = sortNewest(reports).filter(
    (r) =>
      (status === ALL || r.status === status) &&
      (!needle ||
        [r.id, r.reporterName, r.type, r.location].some((field) => field.toLowerCase().includes(needle))),
  );
  const selected = reports.find((r) => r.id === openId) ?? null;

  const handleSave = (id: string, next: ReportStatus) => {
    if (updateStatus(id, next)) {
      toast.success(`Status ${id} diubah menjadi ${next}`);
      setOpenId(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Data Laporan"
        description="Seluruh laporan kerusakan jalan dan fasilitas umum dari masyarakat."
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            aria-label="Cari laporan"
            placeholder="Cari ID, pelapor, jenis, atau lokasi…"
            className="bg-card pl-9"
            value={q}
            onChange={(e) => setFilters({ q: e.target.value, status })}
          />
        </div>
        <Select value={status} onValueChange={(v) => setFilters({ q, status: v })}>
          <SelectTrigger aria-label="Saring status" className="w-full bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Semua status</SelectItem>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="mb-3 text-sm text-muted-foreground">
        Menampilkan <span className="font-semibold text-foreground">{filtered.length}</span> dari {reports.length}{" "}
        laporan
      </p>

      {filtered.length > 0 ? (
        <ReportList reports={filtered} showReporter onOpen={(r) => setOpenId(r.id)} />
      ) : (
        <EmptyState title="Tidak ada laporan yang cocok" hint="Coba ubah kata kunci atau saringan status." />
      )}

      <ReportDetailDialog report={selected} onClose={() => setOpenId(null)} onSaveStatus={handleSave} />
    </>
  );
}
