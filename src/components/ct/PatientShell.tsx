import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { useState, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  showBack?: boolean;
  backTo?: string;
  hideEmergency?: boolean;
}

export function PatientShell({ children, showBack = true, backTo = "/", hideEmergency = false }: Props) {
  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Emergency banner */}
      {!hideEmergency && (
        <button
          onClick={() => setEmergencyOpen(true)}
          className="w-full bg-destructive text-destructive-foreground px-4 py-3 flex items-center justify-center gap-2 text-sm font-medium hover:opacity-95 transition"
        >
          <span className="h-2 w-2 rounded-full bg-white ct-pulse" />
          ¿Es una emergencia grave? Toca aquí
        </button>
      )}

      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {showBack && (
              <Link
                to={backTo}
                className="-ml-2 p-2 rounded-md hover:bg-muted text-foreground"
                aria-label="Regresar"
              >
                <ArrowLeft size={20} />
              </Link>
            )}
            <div>
              <div className="font-semibold text-foreground tracking-tight">ClinicaTrack</div>
              <div className="text-xs text-muted-foreground">IMSS Clínica 7 · Puebla</div>
            </div>
          </div>
          <Link to="/staff/recepcion" className="text-xs text-muted-foreground hover:text-foreground">
            Personal →
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-5 py-6 ct-fade-up">{children}</main>

      {/* Emergency dialog */}
      {emergencyOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center p-4">
          <div className="ct-card max-w-md w-full p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-destructive-soft flex items-center justify-center">
                <AlertTriangle className="text-destructive" size={20} />
              </div>
              <h2 className="text-lg font-semibold">Confirmar emergencia</h2>
            </div>
            <p className="text-sm text-muted-foreground mb-5">
              Vamos a notificar al personal de Urgencias inmediatamente. ¿Confirmas que es una emergencia
              grave (dolor intenso en el pecho, dificultad para respirar, sangrado severo, pérdida de
              conocimiento)?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setEmergencyOpen(false)}
                className="flex-1 px-4 py-3 rounded-lg border border-border text-foreground hover:bg-muted text-sm font-medium"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  setEmergencyOpen(false);
                  navigate({ to: "/turno", search: { folio: "URG-AUTO" } });
                }}
                className="flex-1 px-4 py-3 rounded-lg bg-destructive text-destructive-foreground hover:opacity-95 text-sm font-medium"
              >
                Sí, es urgente
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
