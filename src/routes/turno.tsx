import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PatientShell } from "@/components/ct/PatientShell";
import { getFolioInfo, generalQueue, urgentQueue } from "@/lib/mock-data";

type Search = { folio?: string };

export const Route = createFileRoute("/turno")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    folio: typeof s.folio === "string" ? s.folio : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Mi turno — ClinicaTrack Puebla" },
      { name: "description", content: "Sigue tu turno en tiempo real." },
    ],
  }),
  component: TurnoPage,
});

function TurnoPage() {
  const { folio } = Route.useSearch();
  const info = folio ? getFolioInfo(folio) : null;
  const isUrgent = folio === "URG-AUTO";
  const queue = isUrgent ? urgentQueue : generalQueue;

  const folioDisplay = folio ?? "—";
  const moduleName = info?.ok ? info.module : isUrgent ? "Urgencias" : "Medicina General";
  const doctor = info?.ok ? info.doctor : isUrgent ? "Dr. de guardia" : "Dr. asignado";
  const position: number = info?.ok && info.position ? info.position : isUrgent ? 1 : 4;
  const total: number = info?.ok && info.total ? info.total : queue.length;
  const eta: number = info?.ok && info.etaMin ? info.etaMin : isUrgent ? 5 : 18;

  const ahead = Math.max(position - 1, 0);

  // Build the QR code on a canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [qrUrl, setQrUrl] = useState<string>("");

  useEffect(() => {
    const payload = JSON.stringify({ folio: folioDisplay, module: moduleName, ts: Date.now() });
    QRCode.toDataURL(payload, { width: 220, margin: 1, color: { dark: "#111827", light: "#FFFFFF" } })
      .then(setQrUrl)
      .catch(() => setQrUrl(""));
    if (canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, payload, { width: 220, margin: 1 }).catch(() => {});
    }
  }, [folioDisplay, moduleName]);

  return (
    <PatientShell>
      <div className="space-y-6">
        {/* Confirmation card */}
        <div className={`ct-card p-6 text-center ${isUrgent ? "border-2 border-destructive bg-destructive-soft" : ""}`}>
          {isUrgent && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-destructive text-destructive-foreground text-xs font-bold uppercase tracking-wider mb-4">
              <span className="h-2 w-2 rounded-full bg-white ct-pulse" />
              URGENTE · Atención prioritaria
            </div>
          )}
          <div
            className={`h-14 w-14 mx-auto rounded-full text-white flex items-center justify-center ct-check-pop ${
              isUrgent ? "bg-destructive" : "bg-success"
            }`}
          >
            {isUrgent ? <span className="text-2xl font-bold">!</span> : <CheckCircle2 size={32} />}
          </div>
          <h1
            className={`text-2xl font-semibold tracking-tight mt-4 ${
              isUrgent ? "text-destructive" : "text-success"
            }`}
          >
            {isUrgent ? "Caso URGENTE registrado" : "¡Check-in confirmado!"}
          </h1>
          <div className={`ct-mono text-2xl font-semibold mt-2 ${isUrgent ? "text-destructive" : "text-foreground"}`}>
            {folioDisplay}
          </div>
          {isUrgent && (
            <p className="text-sm text-destructive mt-3 font-medium">
              Ve al Módulo de Urgencias INMEDIATAMENTE. El personal ya fue notificado.
            </p>
          )}

          <dl className="mt-6 text-left space-y-3 max-w-sm mx-auto">
            <Row label="Módulo" value={moduleName} />
            <Row label="Médico" value={doctor} />
            <Row
              label="Prioridad"
              value={
                isUrgent ? (
                  <span className="inline-flex items-center gap-1.5 text-destructive font-bold uppercase text-xs">
                    <span className="h-2 w-2 rounded-full bg-destructive ct-pulse" /> URGENTE
                  </span>
                ) : (
                  <span className="text-foreground">General</span>
                )
              }
            />
            <Row label="Posición en cola" value={`#${position} de ${total}`} />
            <Row
              label="Espera estimada"
              value={
                <span className={isUrgent ? "text-destructive font-bold" : ""}>~{eta} min</span>
              }
            />
            <Row
              label="Estado"
              value={
                <span
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    isUrgent ? "text-destructive" : "text-success"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ct-pulse ${
                      isUrgent ? "bg-destructive" : "bg-success"
                    }`}
                  />
                  {isUrgent ? "Atención inmediata" : "En sala"}
                </span>
              }
            />
          </dl>

          {qrUrl && (
            <div className={`mt-6 inline-block p-3 bg-white rounded-lg border ${isUrgent ? "border-destructive border-2" : "border-border"}`}>
              <img src={qrUrl} alt="Código QR del turno" width={200} height={200} />
              <div className={`text-xs mt-2 font-medium ${isUrgent ? "text-destructive" : "text-muted-foreground"}`}>
                {isUrgent ? "Muestra al personal de Urgencias" : "Muestra esto al personal"}
              </div>
            </div>
          )}
        </div>

        {/* Stepper - Mi turno */}
        <div className="ct-card overflow-hidden">
          <div className={`p-5 ${isUrgent ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"}`}>
            <div className="text-xs uppercase tracking-wider opacity-80 font-bold">{isUrgent ? "🚨 Mi turno · URGENTE" : "Mi turno"}</div>
            <div className="flex items-end justify-between mt-1">
              <div>
                <div className="text-3xl font-bold ct-mono">#{position}</div>
                <div className="text-sm opacity-90">en {moduleName}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-semibold ct-mono">~{eta} min</div>
                <div className="text-xs opacity-80">tiempo estimado</div>
              </div>
            </div>
          </div>

          <ol className="p-5 space-y-5">
            <Step done label="Check-in completado" sub="Hace 3 min" />
            <Step done label="Pre-triage registrado" sub="Datos enviados al médico" />
            <Step
              active
              label="En sala de espera"
              sub={`${ahead} pacientes antes que tú`}
              extra={
                <div className="mt-3 ct-card bg-primary-soft border-primary/30 p-3 text-sm">
                  El doctor está terminando una consulta. Tienes unos {Math.max(eta - 4, 4)}{" "}
                  minutos — puedes ir al baño tranquilamente.
                </div>
              }
            />
            <Step label="Consulta médica" sub="~15 min estimados" />
            <Step label="Fin de la visita" />
          </ol>

          {/* Recomendaciones (sin chatbot) */}
          <div className="border-t border-border p-5 bg-muted/30">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-2">
              Recomendaciones
            </div>
            <ul className="text-sm text-foreground/80 space-y-1.5 list-disc pl-5">
              <li>Mantente hidratado mientras esperas.</li>
              <li>Ten lista tu identificación oficial.</li>
              <li>Si sientes que tus síntomas empeoran, avisa al personal de inmediato.</li>
            </ul>
          </div>
        </div>

        <Link
          to="/"
          className="block text-center text-sm text-muted-foreground hover:text-foreground"
        >
          ← Volver al inicio
        </Link>

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </PatientShell>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-border last:border-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="text-sm font-medium text-foreground text-right">{value}</dd>
    </div>
  );
}

function Step({
  done,
  active,
  label,
  sub,
  extra,
}: {
  done?: boolean;
  active?: boolean;
  label: string;
  sub?: string;
  extra?: React.ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <div className="flex flex-col items-center">
        <div
          className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
            done
              ? "bg-success text-white"
              : active
                ? "bg-primary text-white ct-pulse"
                : "bg-muted border border-border-strong text-muted-foreground"
          }`}
        >
          {done ? "✓" : active ? "•" : ""}
        </div>
        <div className="w-px flex-1 bg-border mt-1" />
      </div>
      <div className="flex-1 pb-1">
        <div className={`font-medium ${active ? "text-primary" : done ? "text-foreground" : "text-muted-foreground"}`}>
          {label}
        </div>
        {sub && <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>}
        {extra}
      </div>
    </li>
  );
}
