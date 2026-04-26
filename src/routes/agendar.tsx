import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { PatientShell } from "@/components/ct/PatientShell";

export const Route = createFileRoute("/agendar")({
  head: () => ({
    meta: [
      { title: "Agendar cita — ClinicaTrack Puebla" },
      { name: "description", content: "Agenda tu cita desde casa en menos de un minuto." },
    ],
  }),
  component: AgendarPage,
});

const slots = ["09:20", "10:00", "10:40", "11:20", "12:00", "13:20", "16:00", "16:40"];

function AgendarPage() {
  const [cp, setCp] = useState("");
  const [detected, setDetected] = useState(false);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Agendar cita desde casa</h1>
          <p className="text-muted-foreground mt-1">Te asignamos la clínica más cercana a tu domicilio.</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Tu código postal</label>
          <div className="flex gap-2">
            <input
              value={cp}
              onChange={(e) => {
                setCp(e.target.value);
                setDetected(false);
              }}
              placeholder="Ej. 72000"
              maxLength={5}
              className="flex-1 px-4 py-3 ct-mono text-lg bg-surface border-2 border-border rounded-lg outline-none focus:border-primary"
            />
            <button
              onClick={() => setDetected(cp.length === 5)}
              className="px-4 py-3 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-95 disabled:opacity-40"
              disabled={cp.length !== 5}
            >
              Detectar
            </button>
          </div>
        </div>

        {detected && (
          <div className="ct-card border-primary/30 bg-primary-soft p-4 ct-fade-up">
            <div className="flex items-start gap-3">
              <MapPin className="text-primary mt-0.5 shrink-0" size={20} />
              <div>
                <div className="font-semibold text-foreground">IMSS Clínica 7 · Puebla Centro</div>
                <div className="text-sm text-muted-foreground">Av. Reforma 412 · a 1.8 km de tu domicilio</div>
              </div>
            </div>
          </div>
        )}

        {detected && (
          <div className="ct-fade-up">
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={16} className="text-muted-foreground" />
              <h2 className="font-semibold">Horarios disponibles · jueves 30 oct</h2>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {slots.map((s) => {
                const active = slot === s;
                return (
                  <button
                    key={s}
                    onClick={() => setSlot(s)}
                    className={`py-3 ct-mono font-medium rounded-lg border-2 transition ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-surface hover:border-border-strong"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {slot && !confirmed && (
          <button
            onClick={() => setConfirmed(true)}
            className="w-full py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-95"
          >
            Confirmar cita a las {slot}
          </button>
        )}

        {confirmed && (
          <div className="ct-card border-success/40 bg-success-soft p-6 text-center ct-fade-up">
            <CheckCircle2 size={36} className="mx-auto text-success ct-check-pop" />
            <div className="mt-3 font-semibold text-foreground">¡Cita agendada!</div>
            <div className="text-sm text-muted-foreground mt-1">
              Jueves 30 oct · {slot} · IMSS Clínica 7
            </div>
            <div className="ct-mono text-lg font-semibold mt-3">CT-2025-4821</div>
            <div className="text-xs text-muted-foreground">Te enviamos este folio por SMS.</div>
          </div>
        )}
      </div>
    </PatientShell>
  );
}
