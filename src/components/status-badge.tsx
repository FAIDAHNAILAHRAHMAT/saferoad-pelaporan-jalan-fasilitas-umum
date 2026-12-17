import type { ReportStatus } from "@/lib/reports";
import { cn } from "@/lib/utils";

const styles: Record<ReportStatus, string> = {
  Menunggu: "bg-warning/15 text-warning-foreground border-warning/40",
  Diproses: "bg-info/15 text-info-foreground border-info/40",
  Selesai: "bg-success/15 text-success-foreground border-success/40",
  Ditolak: "bg-destructive/10 text-destructive border-destructive/30",
};

const dots: Record<ReportStatus, string> = {
  Menunggu: "bg-warning",
  Diproses: "bg-info",
  Selesai: "bg-success",
  Ditolak: "bg-destructive",
};

export function StatusBadge({ status, className }: { status: ReportStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        styles[status],
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full", dots[status])} />
      {status}
    </span>
  );
}
