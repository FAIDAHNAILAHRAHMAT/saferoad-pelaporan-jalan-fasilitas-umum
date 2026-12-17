import { CalendarDays, ChevronRight, FileSearch, MapPin, UserRound } from "lucide-react";
import { useState } from "react";

import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { STATUSES, formatDate, type Report, type ReportStatus } from "@/lib/reports";

export function StatCard({
  label,
  value,
  icon,
  tone = "primary",
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
  tone?: "primary" | "warning" | "info" | "success";
}) {
  const tones = {
    primary: "bg-primary text-primary-foreground",
    warning: "bg-warning/20 text-warning-foreground",
    info: "bg-info/20 text-info-foreground",
    success: "bg-success/20 text-success-foreground",
  };
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 text-sm font-medium text-muted-foreground">{label}</p>
        <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>{icon}</span>
      </div>
      <p className="mt-3 text-3xl font-extrabold tracking-tight text-foreground">{value}</p>
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
      <FileSearch className="mx-auto size-10 text-muted-foreground" />
      <p className="mt-3 font-semibold text-foreground">{title}</p>
      {hint ? <p className="mt-1 text-sm text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function ReportList({
  reports,
  showReporter,
  onOpen,
}: {
  reports: Report[];
  showReporter: boolean;
  onOpen: (report: Report) => void;
}) {
  return (
    <>
      {/* Tabel untuk layar lebar */}
      <div className="hidden overflow-x-auto rounded-2xl border border-border bg-card shadow-soft md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary text-xs uppercase tracking-wide text-secondary-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">ID Laporan</th>
              {showReporter ? <th className="px-4 py-3 font-semibold">Pelapor</th> : null}
              <th className="px-4 py-3 font-semibold">Jenis Kerusakan</th>
              <th className="px-4 py-3 font-semibold">Lokasi</th>
              <th className="px-4 py-3 font-semibold">Tanggal</th>
              <th className="px-4 py-3 font-semibold">Deskripsi</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 text-right font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {reports.map((r) => (
              <tr key={r.id} className="transition-colors hover:bg-muted/60">
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-primary">{r.id}</td>
                {showReporter ? <td className="px-4 py-3">{r.reporterName}</td> : null}
                <td className="px-4 py-3">{r.type}</td>
                <td className="max-w-48 truncate px-4 py-3 text-muted-foreground">{r.location}</td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{formatDate(r.date)}</td>
                <td className="max-w-56 px-4 py-3 text-muted-foreground">
                  <span className="line-clamp-2 min-w-48">{r.description}</span>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={r.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Button variant="outline" size="sm" onClick={() => onOpen(r)} aria-label={`Detail ${r.id}`}>
                    Detail
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Kartu untuk ponsel */}
      <ul className="space-y-3 md:hidden">
        {reports.map((r) => (
          <li key={r.id}>
            <button
              type="button"
              onClick={() => onOpen(r)}
              aria-label={`Detail ${r.id}`}
              className="w-full rounded-2xl border border-border bg-card p-4 text-left shadow-soft transition-colors active:bg-muted"
            >
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-primary">{r.id}</p>
                  <p className="truncate font-semibold text-foreground">{r.type}</p>
                </div>
                <StatusBadge status={r.status} />
              </div>
              <p className="mt-2 flex items-start gap-1.5 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                <span className="min-w-0">{r.location}</span>
              </p>
              <p className="mt-2 line-clamp-2 text-sm text-foreground">{r.description}</p>
              <div className="mt-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                <span className="min-w-0 truncate">
                  {formatDate(r.date)}
                  {showReporter ? ` · ${r.reporterName}` : ""}
                </span>
                <span className="flex shrink-0 items-center font-semibold text-primary">
                  Detail <ChevronRight className="size-4" />
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ReportDetailDialog({
  report,
  onClose,
  onSaveStatus,
}: {
  report: Report | null;
  onClose: () => void;
  /** Hanya diberikan untuk admin. */
  onSaveStatus?: (id: string, status: ReportStatus) => void;
}) {
  return (
    <Dialog open={report !== null} onOpenChange={(open) => (open ? undefined : onClose())}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        {report ? (
          <DetailBody
            key={report.id}
            report={report}
            onClose={onClose}
            {...(onSaveStatus ? { onSaveStatus } : {})}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function DetailBody({
  report,
  onClose,
  onSaveStatus,
}: {
  report: Report;
  onClose: () => void;
  onSaveStatus?: (id: string, status: ReportStatus) => void;
}) {
  const [status, setStatus] = useState<ReportStatus>(report.status);

  return (
    <>
      <DialogHeader>
        <DialogDescription className="font-semibold text-primary">{report.id}</DialogDescription>
        <DialogTitle className="text-xl">{report.type}</DialogTitle>
      </DialogHeader>

      <div className="space-y-4 text-sm">
        <StatusBadge status={report.status} />
        <dl className="grid gap-3 rounded-xl bg-muted p-4">
          <div className="flex items-start gap-2.5">
            <UserRound className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Nama pelapor</dt>
              <dd className="font-medium text-foreground">{report.reporterName}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Lokasi kerusakan</dt>
              <dd className="font-medium text-foreground">{report.location}</dd>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <CalendarDays className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="min-w-0">
              <dt className="text-xs text-muted-foreground">Tanggal laporan</dt>
              <dd className="font-medium text-foreground">{formatDate(report.date)}</dd>
            </div>
          </div>
        </dl>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Deskripsi kerusakan</p>
          <p className="mt-1 leading-relaxed text-foreground">{report.description}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Foto kerusakan</p>
          {report.photo ? (
            <img
              src={report.photo}
              alt={`Foto kerusakan ${report.id}`}
              className="mt-2 max-h-72 w-full rounded-xl border border-border object-cover"
            />
          ) : (
            <p className="mt-1 text-muted-foreground">Tidak ada foto dilampirkan.</p>
          )}
        </div>

        {onSaveStatus ? (
          <div className="space-y-2 border-t border-border pt-4">
            <Label htmlFor="status-laporan">Ubah status laporan</Label>
            <Select value={status} onValueChange={(v) => setStatus(v as ReportStatus)}>
              <SelectTrigger id="status-laporan" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {STATUSES.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}
      </div>

      <DialogFooter className="gap-2">
        <Button variant="outline" onClick={onClose}>
          Tutup
        </Button>
        {onSaveStatus ? (
          <Button disabled={status === report.status} onClick={() => onSaveStatus(report.id, status)}>
            Simpan status
          </Button>
        ) : null}
      </DialogFooter>
    </>
  );
}
