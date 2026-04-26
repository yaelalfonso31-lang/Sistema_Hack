import { createFileRoute, Link } from "@tanstack/react-router";
import { Calendar, UserRound, ChevronRight } from "lucide-react";
import { PatientShell } from "@/components/ct/PatientShell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ClinicaTrack Puebla — Sistema operativo de salud pública" },
      {
        name: "description",
        content:
          "Check-in, pre-triage y rastreo de turno en clínicas de salud pública en Puebla. Sin filas, sin viajes perdidos.",
      },
      { property: "og:title", content: "ClinicaTrack Puebla" },
      {
        property: "og:description",
        content: "Sistema de inteligencia operativa para clínicas de salud pública.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PatientShell showBack={false}>
      <div className="space-y-8">
        <div className="space-y-2 pt-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Bienvenido
          </h1>
          <p className="text-muted-foreground">
            Selecciona cómo te podemos atender hoy.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            to="/checkin"
            className="block ct-card p-5 border-primary/40 hover:border-primary transition group"
            style={{ minHeight: 100 }}
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary-soft flex items-center justify-center text-primary shrink-0">
                <Calendar size={24} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-foreground text-lg">Tengo una cita</div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  Ingresa tu folio para hacer check-in
                </div>
              </div>
              <ChevronRight className="text-muted-foreground group-hover:text-primary transition" />
            </div>
          </Link>

          <Link
            to="/sincita"
            className="block ct-card p-5 hover:border-border-strong transition group"
            style={{ minHeight: 100 }}
          >
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center text-foreground shrink-0">
                <UserRound size={24} />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-foreground text-lg">No tengo cita</div>
                <div className="text-sm text-muted-foreground mt-0.5">
                  Te guiamos en menos de 60 segundos
                </div>
              </div>
              <ChevronRight className="text-muted-foreground group-hover:text-foreground transition" />
            </div>
          </Link>
        </div>

        <div className="text-center pt-4">
          <Link
            to="/agendar"
            className="text-sm text-primary hover:underline inline-flex items-center gap-1"
          >
            📅 Agendar cita desde casa →
          </Link>
        </div>
      </div>
    </PatientShell>
  );
}
