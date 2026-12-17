import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import {
  INITIAL_REPORTS,
  USERS,
  canChangeStatus,
  createReport,
  findUser,
  parseStoredReports,
  type NewReportInput,
  type Report,
  type ReportStatus,
  type Role,
  type User,
} from "@/lib/reports";

interface AppState {
  /** false sampai data tersimpan di browser selesai dibaca. */
  ready: boolean;
  user: User | null;
  reports: Report[];
  login: (email: string, password: string, role: Role) => User | null;
  logout: () => void;
  addReport: (input: NewReportInput) => Report | null;
  updateStatus: (id: string, status: ReportStatus) => boolean;
}

const AppContext = createContext<AppState | null>(null);

const REPORTS_KEY = "saferoad:laporan:v2";
const USER_KEY = "saferoad:pengguna";

function saveReports(reports: Report[]): boolean {
  try {
    window.localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
    return true;
  } catch {
    return false;
  }
}

// Data demo dan sesi login disimpan di browser agar tetap ada setelah halaman dimuat ulang.
export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = parseStoredReports(window.localStorage.getItem(REPORTS_KEY));
      if (stored) setReports(stored);
      const userId = window.localStorage.getItem(USER_KEY);
      const saved = USERS.find((u) => u.id === userId);
      if (saved) setUser(saved);
    } catch {
      // Penyimpanan browser tidak tersedia: pakai data awal.
    }
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string, role: Role) => {
    const found = findUser(email, password, role) ?? null;
    if (found) {
      setUser(found);
      try {
        window.localStorage.setItem(USER_KEY, found.id);
      } catch {
        // abaikan
      }
    }
    return found;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      window.localStorage.removeItem(USER_KEY);
    } catch {
      // abaikan
    }
  }, []);

  const addReport = useCallback(
    (input: NewReportInput) => {
      if (!user || user.role !== "client") return null;
      const report = createReport(reports, user, input);
      const next = [...reports, report];
      if (!saveReports(next)) return null;
      setReports(next);
      return report;
    },
    [user, reports],
  );

  const updateStatus = useCallback(
    (id: string, status: ReportStatus) => {
      if (!canChangeStatus(user)) return false;
      const next = reports.map((r) => (r.id === id ? { ...r, status } : r));
      saveReports(next);
      setReports(next);
      return true;
    },
    [user, reports],
  );

  const value = useMemo(
    () => ({ ready, user, reports, login, logout, addReport, updateStatus }),
    [ready, user, reports, login, logout, addReport, updateStatus],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp harus dipakai di dalam AppProvider");
  return ctx;
}
