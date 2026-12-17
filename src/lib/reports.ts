export type Role = "admin" | "client";

export const STATUSES = ["Menunggu", "Diproses", "Selesai", "Ditolak"] as const;
export type ReportStatus = (typeof STATUSES)[number];

export const DAMAGE_TYPES = [
  "Jalan Berlubang",
  "Lampu Jalan Mati",
  "Trotoar Rusak",
  "Drainase Tersumbat",
  "Rambu Lalu Lintas Rusak",
  "Jembatan Rusak",
  "Halte Rusak",
  "Lainnya",
] as const;

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface Report {
  id: string;
  reporterId: string;
  reporterName: string;
  type: string;
  location: string;
  /** yyyy-mm-dd */
  date: string;
  description: string;
  status: ReportStatus;
  /** Foto kerusakan sebagai data URL (opsional). */
  photo?: string;
}

export interface NewReportInput {
  type: string;
  location: string;
  date: string;
  description: string;
  photo?: string;
}

// Akun demo (data contoh, bukan akun sungguhan).
export const USERS: User[] = [
  { id: "u-admin", name: "Admin Dinas PU", email: "admin@saferoad.id", password: "admin123", role: "admin" },
  { id: "u-budi", name: "Budi Santoso", email: "budi@mail.com", password: "warga123", role: "client" },
  { id: "u-siti", name: "Siti Rahmawati", email: "siti@mail.com", password: "warga123", role: "client" },
  { id: "u-andi", name: "Andi Pratama", email: "andi@mail.com", password: "warga123", role: "client" },
  { id: "u-dewi", name: "Dewi Lestari", email: "dewi@mail.com", password: "warga123", role: "client" },
  { id: "u-rudi", name: "Rudi Hartono", email: "rudi@mail.com", password: "warga123", role: "client" },
];

export const INITIAL_REPORTS: Report[] = [
  {
    id: "LAP-2026-001",
    reporterId: "u-budi",
    reporterName: "Budi Santoso",
    type: "Jalan Berlubang",
    location: "Jl. A.P. Pettarani, dekat simpang Jl. Boulevard, Kec. Panakkukang",
    date: "2026-11-03",
    description: "Lubang berdiameter sekitar 1 meter di lajur kiri, membahayakan pengendara motor terutama saat hujan.",
    status: "Selesai",
  },
  {
    id: "LAP-2026-002",
    reporterId: "u-siti",
    reporterName: "Siti Rahmawati",
    type: "Lampu Jalan Mati",
    location: "Jl. Perintis Kemerdekaan KM 10, depan Pintu 1 Unhas, Kec. Tamalanrea",
    date: "2026-11-08",
    description: "Tiga lampu penerangan jalan mati sejak seminggu terakhir sehingga area simpang sangat gelap di malam hari.",
    status: "Selesai",
  },
  {
    id: "LAP-2026-003",
    reporterId: "u-andi",
    reporterName: "Andi Pratama",
    type: "Drainase Tersumbat",
    location: "Jl. Sultan Alauddin, sekitar Pasar Pa'baeng-baeng, Kec. Tamalate",
    date: "2026-11-12",
    description: "Saluran air tersumbat sampah dan lumpur, air meluap ke badan jalan setiap hujan deras.",
    status: "Diproses",
  },
  {
    id: "LAP-2026-004",
    reporterId: "u-budi",
    reporterName: "Budi Santoso",
    type: "Trotoar Rusak",
    location: "Jl. Urip Sumoharjo, depan kampus UMI, Kec. Panakkukang",
    date: "2026-11-17",
    description: "Ubin trotoar terangkat dan pecah sepanjang kurang lebih 10 meter, menyulitkan pejalan kaki dan pengguna kursi roda.",
    status: "Diproses",
  },
  {
    id: "LAP-2026-005",
    reporterId: "u-dewi",
    reporterName: "Dewi Lestari",
    type: "Rambu Lalu Lintas Rusak",
    location: "Simpang Jl. Veteran Selatan – Jl. Landak Baru, Kec. Makassar",
    date: "2026-11-21",
    description: "Rambu dilarang parkir roboh tertabrak kendaraan dan menghalangi sebagian trotoar.",
    status: "Menunggu",
  },
  {
    id: "LAP-2026-006",
    reporterId: "u-siti",
    reporterName: "Siti Rahmawati",
    type: "Halte Rusak",
    location: "Halte Lapangan Karebosi, Jl. Jenderal Sudirman, Kec. Ujung Pandang",
    date: "2026-11-25",
    description: "Atap halte bocor dan bangku patah, penumpang tidak bisa berteduh saat hujan.",
    status: "Ditolak",
  },
  {
    id: "LAP-2026-007",
    reporterId: "u-rudi",
    reporterName: "Rudi Hartono",
    type: "Jembatan Rusak",
    location: "Jembatan Barombong, Kec. Tamalate",
    date: "2026-11-29",
    description: "Pagar pengaman jembatan sisi timur lepas sepanjang 3 meter, berbahaya bagi anak-anak yang melintas.",
    status: "Diproses",
  },
  {
    id: "LAP-2026-008",
    reporterId: "u-budi",
    reporterName: "Budi Santoso",
    type: "Lampu Jalan Mati",
    location: "Jl. Abdullah Daeng Sirua Lorong 5, Kec. Manggala",
    date: "2026-12-02",
    description: "Lampu jalan di ujung gang berkedip lalu mati total, warga merasa tidak aman saat malam.",
    status: "Menunggu",
  },
  {
    id: "LAP-2026-009",
    reporterId: "u-andi",
    reporterName: "Andi Pratama",
    type: "Jalan Berlubang",
    location: "Jl. Kima Raya, Kawasan Industri Makassar, Kec. Biringkanaya",
    date: "2026-12-05",
    description: "Beberapa lubang dalam berjajar akibat truk bermuatan berat, sudah terjadi dua kecelakaan ringan.",
    status: "Menunggu",
  },
  {
    id: "LAP-2026-010",
    reporterId: "u-siti",
    reporterName: "Siti Rahmawati",
    type: "Drainase Tersumbat",
    location: "Perumahan Bumi Tamalanrea Permai (BTP) Blok C, Kec. Tamalanrea",
    date: "2026-12-09",
    description: "Gorong-gorong tertutup endapan tanah, genangan air setinggi mata kaki bertahan berhari-hari.",
    status: "Menunggu",
  },
  {
    id: "LAP-2026-011",
    reporterId: "u-dewi",
    reporterName: "Dewi Lestari",
    type: "Trotoar Rusak",
    location: "Jl. Hertasning Raya, depan Puskesmas, Kec. Rappocini",
    date: "2026-12-12",
    description: "Penutup saluran di trotoar hilang sehingga terdapat lubang terbuka yang berbahaya.",
    status: "Diproses",
  },
  {
    id: "LAP-2026-012",
    reporterId: "u-budi",
    reporterName: "Budi Santoso",
    type: "Lainnya",
    location: "Taman Macan, Jl. Sultan Hasanuddin, Kec. Ujung Pandang",
    date: "2026-12-15",
    description: "Ayunan dan perosotan di taman bermain berkarat dan patah, tidak aman digunakan anak-anak.",
    status: "Menunggu",
  },
];

export function findUser(email: string, password: string, role: Role): User | undefined {
  const normalized = email.trim().toLowerCase();
  return USERS.find((u) => u.email === normalized && u.password === password && u.role === role);
}

/** Admin melihat semua laporan; masyarakat hanya laporan miliknya. */
export function reportsForUser(reports: Report[], user: Pick<User, "id" | "role">): Report[] {
  if (user.role === "admin") return reports;
  return reports.filter((r) => r.reporterId === user.id);
}

export function canChangeStatus(user: Pick<User, "role"> | null): boolean {
  return user?.role === "admin";
}

export function nextReportId(reports: Report[], year: number): string {
  const prefix = `LAP-${year}-`;
  const max = reports
    .filter((r) => r.id.startsWith(prefix))
    .reduce((m, r) => Math.max(m, Number(r.id.slice(prefix.length)) || 0), 0);
  return `${prefix}${String(max + 1).padStart(3, "0")}`;
}

export function createReport(reports: Report[], user: User, input: NewReportInput): Report {
  const year = Number(input.date.slice(0, 4)) || new Date().getFullYear();
  return {
    id: nextReportId(reports, year),
    reporterId: user.id,
    reporterName: user.name,
    type: input.type,
    location: input.location.trim(),
    date: input.date,
    description: input.description.trim(),
    status: "Menunggu",
    ...(input.photo ? { photo: input.photo } : {}),
  };
}

export function countByStatus(reports: Report[]): Record<ReportStatus, number> {
  const counts: Record<ReportStatus, number> = { Menunggu: 0, Diproses: 0, Selesai: 0, Ditolak: 0 };
  for (const r of reports) counts[r.status] += 1;
  return counts;
}

export function sortNewest(reports: Report[]): Report[] {
  return [...reports].sort((a, b) => (a.date === b.date ? b.id.localeCompare(a.id) : b.date.localeCompare(a.date)));
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  const month = MONTHS[Number(m) - 1];
  if (!y || !d || !month) return iso;
  return `${Number(d)} ${month} ${y}`;
}

export function homeFor(role: Role): "/admin" | "/masyarakat" {
  return role === "admin" ? "/admin" : "/masyarakat";
}

/** Membaca laporan yang tersimpan di browser; null bila kosong atau rusak (pakai data awal). */
export function parseStoredReports(raw: string | null): Report[] | null {
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return null;
    const valid = data.every((item) => {
      if (typeof item !== "object" || item === null) return false;
      const r = item as Record<string, unknown>;
      return (
        ["id", "reporterId", "reporterName", "type", "location", "date", "description"].every(
          (key) => typeof r[key] === "string",
        ) &&
        STATUSES.some((s) => s === r["status"]) &&
        (r["photo"] === undefined || typeof r["photo"] === "string")
      );
    });
    return valid ? (data as Report[]) : null;
  } catch {
    return null;
  }
}
