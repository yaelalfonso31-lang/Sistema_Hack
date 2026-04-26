import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { PatientShell } from "@/components/ct/PatientShell";

type Search = { urgent?: boolean; from?: string };

export const Route = createFileRoute("/ruta")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    urgent: s.urgent === true || s.urgent === "true",
    from: typeof s.from === "string" ? s.from : "general",
  }),
  head: () => ({
    meta: [
      { title: "Tu ruta — ClinicaTrack Puebla" },
      { name: "description", content: "Tu ruta de atención asignada según tus síntomas." },
    ],
  }),
  component: RutaPage,
});

function RutaPage() {
  const { urgent } = Route.useSearch();

  return (
    <PatientShell>
      <div
        className={`ct-card p-6 border-2 ct-fade-up ${
          urgent ? "border-destructive bg-destructive-soft" : "border-success bg-success-soft"
        }`}
      >
        <div className="flex items-start gap-4 mb-5">
          <div
            className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 ct-check-pop ${
              urgent ? "bg-destructive text-white" : "bg-success text-white"
            }`}
          >
            {urgent ? <AlertTriangle size={26} /> : <CheckCircle2 size={26} />}
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              {urgent ? "Atención prioritaria" : "Tu ruta está lista"}
            </h1>
            <span
              className={`inline-flex items-center gap-1.5 mt-2 text-xs font-semibold px-2.5 py-1 rounded-full ${
                urgent
                  ? "bg-destructive text-destructive-foreground"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              {urgent ? "Cola urgente" : "Cola general"}
            </span>
          </div>
        </div>

        <dl className="space-y-4 mt-6">
          <Row
            label="A dónde ir"
            value={urgent ? "Módulo de Urgencias · Planta baja, ala norte" : "Medicina General · Consultorio 3"}
          />
          <Row
            label="Qué esperar"
            value={urgent ? "Atención inmediata — máximo 8 minutos" : "Espera estimada de 22 minutos"}
          />
          <Row
            label="Por qué"
            value={
              urgent
                ? "Reportaste síntomas de alerta que requieren evaluación inmediata por un médico."
                : "Tus síntomas no son de alarma. Te asignamos a la cola general por orden de duración."
            }
          />
        </dl>
      </div>

      <Link
        to="/turno"
        search={{ folio: urgent ? "URG-AUTO" : "GEN-AUTO" }}
        className="mt-6 w-full py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-95 flex items-center justify-center gap-2"
      >
        Ver mi turno <ArrowRight size={18} />
      </Link>
    </PatientShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
      <dt className="text-xs uppercase tracking-wider text-muted-foreground font-semibold sm:w-32 shrink-0 mb-1 sm:mb-0">
        {label}
      </dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}
