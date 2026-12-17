import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BellRing, ClipboardCheck, MapPinned, ShieldCheck, UsersRound } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useApp } from "@/hooks/use-app";
import { USERS, homeFor, type Role } from "@/lib/reports";
import { cn } from "@/lib/utils";

const title = "Masuk – SafeRoad";
const description =
  "Masuk ke SafeRoad sebagai masyarakat atau admin untuk melaporkan dan menangani kerusakan jalan serta fasilitas umum.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

const features = [
  { icon: MapPinned, text: "Laporkan jalan berlubang, lampu mati, dan fasilitas rusak di sekitar Anda." },
  { icon: BellRing, text: "Pantau status penanganan setiap laporan secara terbuka." },
  { icon: ClipboardCheck, text: "Petugas menindaklanjuti laporan dari satu tempat." },
];

function LoginPage() {
  const { user, login } = useApp();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) void navigate({ to: homeFor(user.role), replace: true });
  }, [user, navigate]);

  const demoAccounts = USERS.filter((u) => u.role === role);

  const switchRole = (next: Role) => {
    setRole(next);
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = login(email, password, role);
    if (!found) {
      setError(
        role === "admin"
          ? "Email atau kata sandi admin tidak sesuai."
          : "Email atau kata sandi masyarakat tidak sesuai.",
      );
    }
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_1fr]">
      <section className="bg-hero relative overflow-hidden px-6 py-10 text-primary-foreground sm:px-10 lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-sky/25 blur-3xl"
        />
        <Logo tone="light" />
        <div className="relative mt-10 max-w-lg lg:mt-0">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Jalan aman dimulai dari <span className="text-sky">laporan Anda.</span>
          </h1>
          <p className="mt-4 text-base text-primary-foreground/80">
            Sistem Pelaporan Kerusakan Jalan dan Fasilitas Umum untuk masyarakat dan petugas.
          </p>
          <ul className="mt-8 hidden space-y-4 sm:block">
            {features.map((f) => (
              <li key={f.text} className="flex items-start gap-3 text-sm text-primary-foreground/90">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-foreground/10">
                  <f.icon className="size-4.5 text-sky" />
                </span>
                <span className="pt-1.5">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative mt-10 hidden text-xs text-primary-foreground/60 lg:block">
          © 2026 SafeRoad · Versi demo dengan data contoh
        </p>
      </section>

      <section className="flex items-center justify-center px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground">Masuk ke akun Anda</h2>
          <p className="mt-1 text-sm text-muted-foreground">Pilih peran, lalu masukkan email dan kata sandi.</p>

          <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-secondary p-1.5" role="tablist" aria-label="Peran">
            {(
              [
                { value: "client", label: "Masyarakat", icon: UsersRound },
                { value: "admin", label: "Admin", icon: ShieldCheck },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={role === opt.value}
                onClick={() => switchRole(opt.value)}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
                  role === opt.value
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-secondary-foreground hover:bg-card/70",
                )}
              >
                <opt.icon className="size-4" />
                {opt.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="username"
                placeholder={role === "admin" ? "admin@saferoad.id" : "nama@mail.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Kata sandi</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error ? (
              <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive">
                {error}
              </p>
            ) : null}
            <Button type="submit" size="lg" className="w-full">
              Masuk sebagai {role === "admin" ? "Admin" : "Masyarakat"}
            </Button>
          </form>

          <div className="mt-6 rounded-xl border border-border bg-card p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Akun demo</p>
            <ul className="mt-3 space-y-2">
              {demoAccounts.map((acc) => (
                <li key={acc.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                  <div className="min-w-0 text-sm">
                    <p className="truncate font-semibold text-foreground">{acc.name}</p>
                    <p className="truncate text-muted-foreground">
                      {acc.email} · {acc.password}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setEmail(acc.email);
                      setPassword(acc.password);
                      setError("");
                    }}
                    aria-label={`Gunakan akun ${acc.name}`}
                  >
                    Gunakan
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
