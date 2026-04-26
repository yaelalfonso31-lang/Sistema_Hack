import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, ListChecks, Stethoscope } from "lucide-react";
import { PatientShell } from "@/components/ct/PatientShell";

export const Route = createFileRoute("/sincita")({
  head: () => ({
    meta: [
      { title: "Sin cita — ClinicaTrack Puebla" },
      { name: "description", content: "Te guiamos a la atención correcta en menos de 60 segundos." },
    ],
  }),
  component: SinCita,
});

function SinCita() {
  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">¿Cómo te ayudamos hoy?</h1>
          <p className="text-muted-foreground mt-1">Elige la opción que mejor describa tu situación.</p>
        </div>

        <div className="space-y-4">
          {/* Emergencia */}
          <Link
            to="/sincita"
            onClick={(e) => {
              e.preventDefault();
              if (confirm("Vamos a notificar a Urgencias de inmediato. ¿Confirmas?")) {
                alert("Personal notificado. Ve directamente al módulo de Urgencias.");
              }
            }}
            className="block ct-card border-destructive/40 bg-destructive-soft p-5 hover:border-destructive transition"
          >
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-lg bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
                <AlertTriangle size={22} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-foreground">Es una emergencia</div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  Dolor intenso, dificultad para respirar u otra urgencia grave
                </div>
              </div>
              <ArrowRight className="text-destructive mt-1" />
            </div>
          </Link>

          {/* Recomendado: triage */}
          <Link
            to="/triage"
            className="block ct-card border-primary p-5 hover:opacity-95 transition relative"
          >
            <div className="absolute top-3 right-4">
              <span className="inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-full bg-primary text-primary-foreground">
                Recomendado
              </span>
            </div>
            <div className="flex items-start gap-4 mt-2">
              <div className="h-11 w-11 rounded-lg bg-primary-soft text-primary flex items-center justify-center shrink-0">
                <ListChecks size={22} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-foreground">Responder unas preguntas rápidas</div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  4 pasos · menos de 60 segundos · obtienes la prioridad correcta
                </div>
              </div>
              <ArrowRight className="text-primary mt-1" />
            </div>
          </Link>

          {/* General */}
          <Link
            to="/ruta"
            search={{ urgent: false, from: "general" }}
            className="block ct-card p-5 hover:border-border-strong transition"
          >
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-lg bg-muted text-foreground flex items-center justify-center shrink-0">
                <Stethoscope size={22} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-foreground">Consulta general</div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  Ir directamente a la cola sin responder preguntas
                </div>
              </div>
              <ArrowRight className="text-muted-foreground mt-1" />
            </div>
          </Link>
        </div>
      </div>
    </PatientShell>
  );
}
