import { createFileRoute } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { StaffShell } from "@/components/ct/StaffShell";

export const Route = createFileRoute("/staff/reportes")({
  head: () => ({ meta: [{ title: "Reportes — ClinicaTrack Puebla" }] }),
  component: Reportes,
});

const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const hours = ["7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19"];

// Pseudo-random consistent intensity grid
function intensity(d: number, h: number) {
  // Higher on Tue-Thu mid-morning
  const base = Math.sin((d + 1) * 0.7) * 0.2 + 0.4;
  const peak = 1 - Math.abs(h - 3) / 9; // peak at index 3 (~10am)
  const wkday = d <= 4 ? 1 : 0.5;
  return Math.max(0, Math.min(1, base + peak * 0.6 * wkday));
}

function color(v: number) {
  // 0 -> light blue, 1 -> deep red
  if (v < 0.2) return "oklch(0.96 0.02 250)";
  if (v < 0.4) return "oklch(0.88 0.06 245)";
  if (v < 0.6) return "oklch(0.78 0.12 230)";
  if (v < 0.8) return "oklch(0.65 0.18 50)";
  return "oklch(0.55 0.22 27)";
}

function Reportes() {
  return (
    <StaffShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Reportes y KPIs</h1>
            <p className="text-sm text-muted-foreground">Últimos 30 días · IMSS Clínica 7 Puebla</p>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-2 text-sm rounded-md border border-border hover:bg-muted flex items-center gap-1.5">
              <Download size={14} /> PDF
            </button>
            <button className="px-3 py-2 text-sm rounded-md border border-border hover:bg-muted flex items-center gap-1.5">
              <Download size={14} /> CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Kpi label="Tiempo de espera promedio" value="38 min" delta="-12%" good />
          <Kpi label="Tasa de inasistencias" value="14%" delta="-3%" good />
          <Kpi label="Pacientes atendidos / día" value="284" delta="+8%" good />
          <Kpi label="Saturación máxima" value="92%" delta="+5%" />
        </div>

        {/* Heatmap */}
        <div className="ct-card p-5">
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-semibold">Mapa de calor de saturación</h2>
            <div className="text-xs text-muted-foreground">Día × hora</div>
          </div>

          <div className="overflow-x-auto">
            <div className="inline-grid gap-1" style={{ gridTemplateColumns: `40px repeat(${hours.length}, 36px)` }}>
              <div />
              {hours.map((h) => (
                <div key={h} className="text-[10px] text-center text-muted-foreground ct-mono">
                  {h}
                </div>
              ))}
              {days.map((d, di) => (
                <FragmentRow key={d} label={d} di={di} />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
            <span>Bajo</span>
            <div className="flex h-3 rounded overflow-hidden">
              {[0.1, 0.3, 0.5, 0.7, 0.9].map((v) => (
                <div key={v} style={{ background: color(v), width: 18 }} />
              ))}
            </div>
            <span>Alto</span>
          </div>
        </div>

        {/* Natural language analysis */}
        <div className="ct-card p-5">
          <h3 className="font-semibold mb-2">Análisis</h3>
          <p className="text-foreground/85 leading-relaxed">
            Los <span className="font-semibold">jueves entre 9 y 11 am</span> concentran el{" "}
            <span className="font-semibold">34%</span> de la saturación semanal. El factor más
            correlacionado es la demanda post-fin de semana combinada con el horario reducido del
            módulo de medicina general. Recomendación: abrir un módulo de apoyo entre 9:00 y 11:30
            los días con mayor presión.
          </p>
        </div>
      </div>
    </StaffShell>
  );
}

function FragmentRow({ label, di }: { label: string; di: number }) {
  return (
    <>
      <div className="text-xs font-medium text-muted-foreground self-center">{label}</div>
      {hours.map((_, hi) => {
        const v = intensity(di, hi);
        return (
          <div
            key={hi}
            className="h-7 rounded"
            style={{ backgroundColor: color(v) }}
            title={`${label} · ${hours[hi]}:00 · ${(v * 100).toFixed(0)}%`}
          />
        );
      })}
    </>
  );
}

function Kpi({
  label,
  value,
  delta,
  good,
}: {
  label: string;
  value: string;
  delta: string;
  good?: boolean;
}) {
  return (
    <div className="ct-card p-5">
      <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
        {label}
      </div>
      <div className="text-3xl font-bold mt-2 ct-mono text-foreground">{value}</div>
      <div className={`text-xs mt-1 ${good ? "text-success" : "text-warning"}`}>
        {delta} vs. mes anterior
      </div>
    </div>
  );
}
