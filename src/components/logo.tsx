import { cn } from "@/lib/utils";

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" className={tone === "light" ? "fill-sidebar-accent" : "fill-primary"} />
        <path d="M32 10 50 17v14c0 11.5-7.4 19.6-18 23-10.6-3.4-18-11.5-18-23V17z" className="fill-sky" />
        <path d="M27 20h10l5 30H22z" className="fill-primary" />
        <path d="M32 23v5m0 5v5m0 5v5" className="stroke-primary-foreground" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight">
        Safe<span className="text-sky">Road</span>
      </span>
    </span>
  );
}
