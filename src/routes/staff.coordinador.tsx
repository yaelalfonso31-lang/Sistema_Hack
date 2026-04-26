import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, TrendingUp } from "lucide-react";
import { StaffShell } from "@/components/ct/StaffShell";
import { modules } from "@/lib/mock-data";

export const Route = createFileRoute("/staff/coordinador")({
  head: () => ({ meta: [{ title: "Coordinador — ClinicaTrack Puebla" }] }),
  component: Coordinador,
});

function Coordinador() {
  const [ts, setTs] = useState<string>("");
  useEffect(() => {
    setTs(new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" }));
  }, []);

  return (
    <StaffShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Coordinador · sala completa</h1>
          <p className="text-sm text-muted-foreground">
            Estado operativo y recomendaciones del sistema de inteligencia.
          </p>
        </div>

        {/* Recomendación principal (sin chatbot) */}
        <div className="ct-card border-primary border-2 p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Sparkles size={14} /> Recomendación del sistema
            <span className="ml-auto text-muted-foreground font-normal normal-case tracking-normal">
              actualizado {ts}
            </span>
          </div>
          <p className="mt-3 text-foreground leading-relaxed">
            La sala tiene <span className="font-semibold">34 personas físicas</span> pero el sistema
            registra <span className="font-semibold">26</span>. El módulo de medicina general lleva{" "}
            <span className="font-semibold">22 minutos</span> sin atender. Si esto continúa, el tiempo
            de espera promedio cruzará los <span className="font-semibold">80 minutos</span> en ~35
            minutos.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <Pill>Abrir módulo alterno</Pill>
            <Pill>Activar teleorientación (últimos 8)</Pill>
            <Pill>Notificar pacientes 11am → llegar tarde</Pill>
          </div>
        </div>

        {/* Predicción */}
        <div className="ct-card border-warning/40 bg-warning-soft p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-warning">
            <TrendingUp size={14} /> Predicción de saturación
          </div>
          <p className="mt-2 text-foreground leading-relaxed">
            Proyectamos saturación severa entre las 11:30 y 12:20 si no se abre un módulo alterno.
            Ya enviamos aviso a 6 pacientes con cita posterior a las 11:00 para que retrasen su
            llegada 20 minutos. 4 confirmaron.
          </p>
        </div>

        {/* Module grid */}
        <div>
          <h2 className="font-semibold mb-3">Módulos · ocupación</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((m) => {
              const tone =
                m.occupancy >= 85 ? "destructive" : m.occupancy >= 70 ? "warning" : "success";
              const bar =
                tone === "destructive" ? "bg-destructive" : tone === "warning" ? "bg-warning" : "bg-success";
              const txt =
                tone === "destructive"
                  ? "text-destructive"
                  : tone === "warning"
                    ? "text-warning"
                    : "text-success";
              return (
                <div key={m.id} className="ct-card p-4">
                  <div className="flex items-baseline justify-between">
                    <div className="font-medium">{m.name}</div>
                    <div className={`text-sm font-semibold ${txt}`}>{m.occupancy}%</div>
                  </div>
                  <div className="h-2 mt-3 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full ${bar}`} style={{ width: `${m.occupancy}%` }} />
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">{m.status}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </StaffShell>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <button className="px-3 py-2 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:opacity-95">
      {children}
    </button>
  );
}
