import { createFileRoute } from "@tanstack/react-router";
import { StaffShell } from "@/components/ct/StaffShell";
import { urgentQueue, generalQueue } from "@/lib/mock-data";

export const Route = createFileRoute("/staff/recepcion")({
  head: () => ({ meta: [{ title: "Recepción — ClinicaTrack Puebla" }] }),
  component: Recepcion,
});

function Recepcion() {
  const inRoom = generalQueue.filter((p) => !p.absent).length + urgentQueue.length;
  const absent = generalQueue.filter((p) => p.absent).length;

  return (
    <StaffShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Recepción · turno actual</h1>
          <p className="text-sm text-muted-foreground">Vista en vivo de las colas y métricas operativas.</p>
        </div>

        {/* Metric tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Metric label="En sala ahora" value={inRoom} tone="success" />
          <Metric label="Cola urgente" value={urgentQueue.length} tone="primary" />
          <Metric
            label="Cola general"
            value={generalQueue.filter((p) => !p.absent).length}
            tone="warning"
          />
          <Metric
            label="Inasistencias hoy"
            value={absent}
            tone="destructive"
            sub={`${absent} espacios reciclados ✓`}
          />
        </div>

        {/* System alert */}
        <div className="ct-card border-warning/40 bg-warning-soft p-4">
          <div className="flex gap-3 items-start">
            <div className="h-8 w-8 rounded-md bg-warning/15 text-warning flex items-center justify-center text-sm font-bold shrink-0">
              !
            </div>
            <div className="text-sm">
              <span className="font-semibold">Espacio reciclado:</span> turno de las 10:45 marcado como
              ausente. Se asignó al Dr. Ramírez para desahogar la cola SJF hasta las 11:10.
            </div>
          </div>
        </div>

        {/* Two queues */}
        <div className="grid lg:grid-cols-2 gap-5">
          <QueueColumn
            title="Cola Urgente"
            tag="Max-Heap · por gravedad"
            tone="destructive"
            items={urgentQueue.map((p, i) => ({
              id: p.id,
              n: i + 1,
              title: `${p.name}, ${p.age}`,
              line2: `${p.reason} · gravedad ${p.severity}/5`,
              line3: `Llegó hace ${p.arrivedMinAgo} min`,
            }))}
          />
          <QueueColumn
            title="Cola General"
            tag="SJF · más corta primero"
            tone="primary"
            items={generalQueue.map((p, i) => ({
              id: p.id,
              n: i + 1,
              title: `${p.name}, ${p.age}`,
              line2: `${p.reason} · ~${p.estimatedMin} min de consulta`,
              line3: `Llegó hace ${p.arrivedMinAgo} min`,
              dim: p.absent,
              badge: p.absent ? "Ausente" : undefined,
            }))}
          />
        </div>
      </div>
    </StaffShell>
  );
}

function Metric({
  label,
  value,
  tone,
  sub,
}: {
  label: string;
  value: number;
  tone: "success" | "primary" | "warning" | "destructive";
  sub?: string;
}) {
  const color = {
    success: "text-success",
    primary: "text-primary",
    warning: "text-warning",
    destructive: "text-destructive",
  }[tone];
  return (
    <div className="ct-card p-5">
      <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
        {label}
      </div>
      <div className={`text-4xl font-bold mt-2 ct-mono ${color}`}>{value}</div>
      {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
    </div>
  );
}

function QueueColumn({
  title,
  tag,
  tone,
  items,
}: {
  title: string;
  tag: string;
  tone: "destructive" | "primary";
  items: Array<{
    id: string;
    n: number;
    title: string;
    line2: string;
    line3: string;
    dim?: boolean;
    badge?: string;
  }>;
}) {
  const bg = tone === "destructive" ? "bg-destructive-soft" : "bg-primary-soft";
  const border = tone === "destructive" ? "border-destructive/20" : "border-primary/20";
  return (
    <section className="ct-card p-4">
      <header className="flex items-baseline justify-between mb-3">
        <h2 className="font-semibold">{title}</h2>
        <span className="text-xs text-muted-foreground">{tag}</span>
      </header>
      <ul className="space-y-2">
        {items.map((it) => (
          <li
            key={it.id}
            className={`rounded-lg border ${border} ${bg} p-3 flex gap-3 ${
              it.dim ? "opacity-50" : ""
            }`}
          >
            <div className="h-9 w-9 rounded-md bg-surface border border-border flex items-center justify-center font-bold ct-mono text-sm shrink-0">
              {it.n}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground truncate">{it.title}</div>
              <div className="text-sm text-muted-foreground">{it.line2}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{it.line3}</div>
            </div>
            {it.badge && (
              <span className="text-[10px] uppercase tracking-wider self-start px-2 py-1 rounded-full bg-foreground/10 text-foreground font-semibold">
                {it.badge}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
