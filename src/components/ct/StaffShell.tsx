import { Link, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";

const tabs = [
  { to: "/staff/recepcion", label: "Recepción" },
  { to: "/staff/coordinador", label: "Coordinador" },
  { to: "/staff/vision", label: "Visión" },
  { to: "/staff/reportes", label: "Reportes" },
] as const;

export function StaffShell({ children }: { children: ReactNode }) {
  const loc = useLocation();
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-surface border-b border-border sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div>
              <div className="font-semibold text-foreground">ClinicaTrack</div>
              <div className="text-xs text-muted-foreground">Panel de operaciones · IMSS Clínica 7 Puebla</div>
            </div>
          </Link>
          <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
            Vista de paciente →
          </Link>
        </div>
        <nav className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto">
          {tabs.map((t) => {
            const active = loc.pathname.startsWith(t.to);
            return (
              <Link
                key={t.to}
                to={t.to}
                className={
                  "px-4 py-3 text-sm font-medium border-b-2 transition whitespace-nowrap " +
                  (active
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground")
                }
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-6 ct-fade-up">{children}</main>
    </div>
  );
}
