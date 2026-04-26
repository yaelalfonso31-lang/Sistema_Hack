import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, AlertCircle, Loader2 } from "lucide-react";
import { PatientShell } from "@/components/ct/PatientShell";
import { getFolioInfo } from "@/lib/mock-data";

export const Route = createFileRoute("/checkin")({
  head: () => ({
    meta: [
      { title: "Check-in con folio — ClinicaTrack Puebla" },
      { name: "description", content: "Ingresa tu folio para hacer check-in en tu clínica." },
    ],
  }),
  component: CheckinPage,
});

function CheckinPage() {
  const navigate = useNavigate();
  const [folio, setFolio] = useState("");
  const [touched, setTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const trimmed = folio.trim().toUpperCase();
  const info = trimmed.length >= 8 ? getFolioInfo(trimmed) : null;
  const status: "idle" | "typing" | "valid" | "changed" | "invalid" = !touched
    ? "idle"
    : trimmed.length === 0
      ? "idle"
      : !info
        ? "typing"
        : info.ok && info.changed
          ? "changed"
          : info.ok
            ? "valid"
            : "invalid";

  const borderClass =
    status === "valid"
      ? "border-success ring-2 ring-success/20"
      : status === "invalid"
        ? "border-destructive ring-2 ring-destructive/20"
        : status === "changed"
          ? "border-warning ring-2 ring-warning/20"
          : status === "typing"
            ? "border-primary ring-2 ring-primary/20"
            : "border-border";

  const handleSubmit = () => {
    if (!info?.ok) return;
    setSubmitting(true);
    setTimeout(() => {
      navigate({ to: "/turno", search: { folio: trimmed } });
    }, 500);
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Check-in con folio</h1>
          <p className="text-muted-foreground mt-1">
            Tu folio aparece en el SMS o correo de confirmación.
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Folio de cita
          </label>
          <input
            type="text"
            value={folio}
            onChange={(e) => {
              setFolio(e.target.value);
              setTouched(true);
            }}
            placeholder="Ej. CT-2025-4821"
            className={`w-full px-4 py-4 text-lg ct-mono font-medium bg-surface border-2 rounded-lg outline-none transition ${borderClass}`}
            autoFocus
            autoComplete="off"
          />

          <div className="mt-3 min-h-[24px] text-sm">
            {status === "valid" && (
              <div className="flex items-center gap-2 text-success">
                <Check size={16} /> Folio encontrado
              </div>
            )}
            {status === "invalid" && (
              <div className="flex items-start gap-2 text-destructive">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>
                  No encontramos ese folio. ¿Quieres intentar de nuevo o pedir ayuda en recepción?
                </span>
              </div>
            )}
            {status === "typing" && (
              <div className="text-muted-foreground">Verificando…</div>
            )}
          </div>
        </div>

        {/* Folios de prueba */}
        <div className="ct-card p-4 bg-muted/40">
          <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
            Folios de demostración
          </div>
          <div className="flex flex-wrap gap-2">
            {["CT-2025-4821", "CT-2025-1003", "CT-2025-7755"].map((f) => (
              <button
                key={f}
                onClick={() => {
                  setFolio(f);
                  setTouched(true);
                }}
                className="text-xs ct-mono px-2.5 py-1.5 rounded-md bg-surface border border-border hover:border-primary hover:text-primary transition"
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {info?.ok && info.changed && (
          <div className="ct-card border-warning/40 bg-warning-soft p-5">
            <div className="font-medium text-foreground mb-1">Tu cita tuvo un cambio</div>
            <p className="text-sm text-foreground/80 mb-3">{info.message}</p>
            <div className="flex gap-2">
              <button className="px-3 py-2 text-sm rounded-md bg-surface border border-border hover:bg-muted">
                Reprogramar
              </button>
              <button className="px-3 py-2 text-sm rounded-md bg-surface border border-border hover:bg-muted">
                Teleorientación
              </button>
            </div>
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={!info?.ok || submitting}
          className="w-full py-4 rounded-lg bg-primary text-primary-foreground font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 transition flex items-center justify-center gap-2"
        >
          {submitting ? <Loader2 className="animate-spin" size={18} /> : null}
          Confirmar check-in
        </button>
      </div>
    </PatientShell>
  );
}
