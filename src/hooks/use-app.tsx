import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import {
  INITIAL_REPORTS,
  canChangeStatus,
  createReport,
  findUser,
  type NewReportInput,
  type Report,
  type ReportStatus,
  type Role,
  type User,
} from "@/lib/reports";

interface AppState {
  user: User | null;
  reports: Report[];
  login: (email: string, password: string, role: Role) => User | null;
  logout: () => void;
  addReport: (input: NewReportInput) => Report | null;
  updateStatus: (id: string, status: ReportStatus) => boolean;
}

const AppContext = createContext<AppState | null>(null);

// Data demo disimpan di memori: kembali ke data awal saat halaman dimuat ulang.
export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [reports, setReports] = useState<Report[]>(INITIAL_REPORTS);

  const login = useCallback((email: string, password: string, role: Role) => {
    const found = findUser(email, password, role) ?? null;
    if (found) setUser(found);
    return found;
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const addReport = useCallback(
    (input: NewReportInput) => {
      if (!user || user.role !== "client") return null;
      const report = createReport(reports, user, input);
      setReports((prev) => [...prev, report]);
      return report;
    },
    [user, reports],
  );

  const updateStatus = useCallback(
    (id: string, status: ReportStatus) => {
      if (!canChangeStatus(user)) return false;
      setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      return true;
    },
    [user],
  );

  const value = useMemo(
    () => ({ user, reports, login, logout, addReport, updateStatus }),
    [user, reports, login, logout, addReport, updateStatus],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp harus dipakai di dalam AppProvider");
  return ctx;
}
