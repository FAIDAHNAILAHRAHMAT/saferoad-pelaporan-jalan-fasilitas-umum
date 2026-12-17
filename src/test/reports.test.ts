import { describe, expect, it } from "vitest";

import {
  INITIAL_REPORTS,
  USERS,
  canChangeStatus,
  createReport,
  findUser,
  parseStoredReports,
  reportsForUser,
} from "@/lib/reports";

const admin = USERS.find((u) => u.role === "admin")!;
const budi = USERS.find((u) => u.id === "u-budi")!;

describe("aturan akses laporan", () => {
  it("admin melihat seluruh laporan", () => {
    expect(reportsForUser(INITIAL_REPORTS, admin)).toHaveLength(INITIAL_REPORTS.length);
  });

  it("masyarakat hanya melihat riwayat laporannya sendiri", () => {
    const own = reportsForUser(INITIAL_REPORTS, budi);
    expect(own.length).toBeGreaterThan(0);
    expect(own.every((r) => r.reporterId === budi.id)).toBe(true);
    expect(own.length).toBeLessThan(INITIAL_REPORTS.length);
  });

  it("hanya admin yang boleh mengubah status", () => {
    expect(canChangeStatus(admin)).toBe(true);
    expect(canChangeStatus(budi)).toBe(false);
    expect(canChangeStatus(null)).toBe(false);
  });

  it("akun masyarakat tidak bisa masuk lewat login admin", () => {
    expect(findUser(budi.email, budi.password, "admin")).toBeUndefined();
    expect(findUser(budi.email, budi.password, "client")?.id).toBe(budi.id);
  });

  it("laporan baru mendapat ID berikutnya dan berstatus Menunggu", () => {
    const report = createReport(INITIAL_REPORTS, budi, {
      type: "Jalan Berlubang",
      location: "Jl. Contoh",
      date: "2026-12-17",
      description: "Lubang besar di tengah jalan.",
    });
    expect(report.id).toBe("LAP-2026-013");
    expect(report.status).toBe("Menunggu");
    expect(report.reporterName).toBe(budi.name);
  });

  it("tersedia minimal 10 laporan contoh dan 5 pengguna contoh", () => {
    expect(INITIAL_REPORTS.length).toBeGreaterThanOrEqual(10);
    expect(USERS.length).toBeGreaterThanOrEqual(5);
  });

  it("laporan baru muncul di riwayat pelapor dan di daftar admin, bukan di riwayat warga lain", () => {
    const report = createReport(INITIAL_REPORTS, budi, {
      type: "Halte Rusak",
      location: "Jl. Pengayoman, Makassar",
      date: "2026-12-17",
      description: "Atap halte lepas sebagian.",
      photo: "data:image/jpeg;base64,AAAA",
    });
    const all = [...INITIAL_REPORTS, report];
    const siti = USERS.find((u) => u.id === "u-siti")!;
    expect(reportsForUser(all, budi)).toContainEqual(report);
    expect(reportsForUser(all, admin)).toContainEqual(report);
    expect(reportsForUser(all, siti)).not.toContainEqual(report);
    expect(report.photo).toBe("data:image/jpeg;base64,AAAA");
  });

  it("laporan yang tersimpan terbaca kembali utuh, dan simpanan rusak diabaikan", () => {
    const changed = INITIAL_REPORTS.map((r, i) => (i === 0 ? { ...r, status: "Ditolak" as const } : r));
    expect(parseStoredReports(JSON.stringify(changed))).toEqual(changed);
    expect(parseStoredReports(null)).toBeNull();
    expect(parseStoredReports("bukan json")).toBeNull();
    expect(parseStoredReports(JSON.stringify([{ id: "x", status: "Aneh" }]))).toBeNull();
  });
});
