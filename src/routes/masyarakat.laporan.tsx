import { Link, createFileRoute } from "@tanstack/react-router";
import { FilePlus2 } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/app-shell";
import { EmptyState, ReportDetailDialog, ReportList } from "@/components/report-views";
import { Button } from "@/components/ui/button";
import { useApp } from "@/hooks/use-app";
import { reportsForUser, sortNewest } from "@/lib/reports";

export const Route = createFileRoute("/masyarakat/laporan")({
  head: () => ({
    meta: [
      { title: "Riwayat Laporan – SafeRoad" },
      { name: "description", content: "Riwayat laporan kerusakan jalan dan fasilitas umum yang pernah Anda kirim." },
      { property: "og:title", content: "Riwayat Laporan – SafeRoad" },
      { property: "og:description", content: "Riwayat laporan kerusakan jalan dan fasilitas umum yang pernah Anda kirim." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ClientReports,
});

function ClientReports() {
  const { user, reports } = useApp();
  const [openId, setOpenId] = useState<string | null>(null);
  const mine = user ? sortNewest(reportsForUser(reports, user)) : [];
  const selected = mine.find((r) => r.id === openId) ?? null;

  return (
    <>
      <PageHeader
        title="Riwayat Laporan"
        description="Semua laporan yang pernah Anda kirim beserta status penanganannya."
        action={
          <Button asChild>
            <Link to="/masyarakat/tambah">
              <FilePlus2 className="size-4" /> Buat laporan
            </Link>
          </Button>
        }
      />
      {mine.length > 0 ? (
        <ReportList reports={mine} showReporter={false} onOpen={(r) => setOpenId(r.id)} />
      ) : (
        <EmptyState title="Belum ada laporan" hint="Laporan yang Anda kirim akan muncul di sini." />
      )}
      <ReportDetailDialog report={selected} onClose={() => setOpenId(null)} />
    </>
  );
}
