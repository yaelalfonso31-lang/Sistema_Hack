import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { PatientShell } from "@/components/ct/PatientShell";

export const Route = createFileRoute("/triage")({
  head: () => ({
    meta: [
      { title: "Pre-triage — ClinicaTrack Puebla" },
      { name: "description", content: "Cuatro preguntas rápidas para asignarte la prioridad correcta." },
    ],
  }),
  component: Triage,
});

const zones = [
  { id: "cabeza", label: "Cabeza", icon: "🧠" },
  { id: "pecho", label: "Pecho", icon: "🫁" },
  { id: "estomago", label: "Estómago", icon: "🫃" },
  { id: "brazos", label: "Brazos", icon: "💪" },
  { id: "piernas", label: "Piernas", icon: "🦵" },
  { id: "espalda", label: "Espalda", icon: "🧍" },
];

const painLevels = [
  { v: 1, emoji: "😊" },
  { v: 2, emoji: "🙂" },
  { v: 3, emoji: "😐" },
  { v: 4, emoji: "😟" },
  { v: 5, emoji: "😣" },
];

const durations = [
  { id: "hoy", icon: "⚡", label: "Hoy, apareció de repente" },
  { id: "dias", icon: "📅", label: "Hace 2 o 3 días" },
  { id: "semana", icon: "🗓️", label: "Más de una semana" },
];

const alerts = [
  { id: "fiebre", icon: "🌡️", label: "Fiebre alta (más de 39°C)" },
  { id: "pecho", icon: "💔", label: "Dolor fuerte en el pecho" },
  { id: "respirar", icon: "😮‍💨", label: "Dificultad para respirar" },
  { id: "conciencia", icon: "💫", label: "Pérdida o casi pérdida de conocimiento" },
  { id: "sangrado", icon: "🩸", label: "Sangrado severo" },
];

function Triage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [zonesSel, setZonesSel] = useState<string[]>([]);
  const [pain, setPain] = useState<number | null>(null);
  const [duration, setDuration] = useState<string | null>(null);
  const [alertsSel, setAlertsSel] = useState<string[]>([]);
  const [noneAlerts, setNoneAlerts] = useState(false);

  const total = 4;
  const canNext =
    (step === 1 && zonesSel.length > 0) ||
    (step === 2 && pain !== null) ||
    (step === 3 && duration !== null) ||
    (step === 4 && (alertsSel.length > 0 || noneAlerts));

  const finish = () => {
    const urgent = alertsSel.length > 0;
    navigate({ to: "/ruta", search: { urgent, from: "triage" } });
  };

  return (
    <PatientShell>
      <div className="space-y-6">
        {/* Progress */}
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center flex-1 last:flex-none">
              <div
                className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                  i <= step ? "bg-primary" : "bg-border"
                }`}
              />
              {i < 4 && (
                <div className={`h-0.5 flex-1 mx-1 ${i < step ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
          <span className="text-xs text-muted-foreground ml-2">{step} de {total}</span>
        </div>

        {step === 1 && (
          <Section title="¿Dónde sientes el malestar?" hint="Esto no es un diagnóstico. Solo nos ayuda a preparar tu atención.">
            <div className="grid grid-cols-3 gap-3">
              {zones.map((z) => {
                const active = zonesSel.includes(z.id);
                return (
                  <button
                    key={z.id}
                    onClick={() =>
                      setZonesSel((s) =>
                        s.includes(z.id) ? s.filter((x) => x !== z.id) : [...s, z.id]
                      )
                    }
                    className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 text-center ${
                      active ? "border-primary bg-primary-soft" : "border-border bg-surface hover:border-border-strong"
                    }`}
                  >
                    <span className="text-3xl">{z.icon}</span>
                    <span className="text-sm font-medium">{z.label}</span>
                  </button>
                );
              })}
            </div>
          </Section>
        )}

        {step === 2 && (
          <Section title="¿Qué tan fuerte es el dolor?">
            <div className="grid grid-cols-5 gap-2">
              {painLevels.map((p) => {
                const active = pain === p.v;
                return (
                  <button
                    key={p.v}
                    onClick={() => setPain(p.v)}
                    className={`py-4 rounded-lg border-2 transition flex flex-col items-center gap-1 ${
                      active ? "border-primary bg-primary-soft" : "border-border bg-surface hover:border-border-strong"
                    }`}
                  >
                    <span className="text-2xl">{p.emoji}</span>
                    <span className="text-sm font-semibold ct-mono">{p.v}</span>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-2 px-1">
              <span>Muy leve</span>
              <span>Muy fuerte</span>
            </div>
          </Section>
        )}

        {step === 3 && (
          <Section title="¿Cuánto tiempo llevas así?">
            <div className="space-y-3">
              {durations.map((d) => {
                const active = duration === d.id;
                return (
                  <button
                    key={d.id}
                    onClick={() => setDuration(d.id)}
                    className={`w-full p-4 rounded-lg border-2 transition flex items-center gap-4 text-left ${
                      active ? "border-primary bg-primary-soft" : "border-border bg-surface hover:border-border-strong"
                    }`}
                  >
                    <span className="text-2xl">{d.icon}</span>
                    <span className="font-medium">{d.label}</span>
                  </button>
                );
              })}
            </div>
          </Section>
        )}

        {step === 4 && (
          <Section title="¿Tienes alguno de estos síntomas?" hint="Marca todos los que apliquen.">
            <div className="space-y-2">
              {alerts.map((a) => {
                const active = alertsSel.includes(a.id);
                return (
                  <button
                    key={a.id}
                    onClick={() => {
                      setNoneAlerts(false);
                      setAlertsSel((s) =>
                        s.includes(a.id) ? s.filter((x) => x !== a.id) : [...s, a.id]
                      );
                    }}
                    className={`w-full p-3.5 rounded-lg border-2 transition flex items-center gap-3 text-left ${
                      active ? "border-primary bg-primary-soft" : "border-border bg-surface hover:border-border-strong"
                    }`}
                  >
                    <div
                      className={`h-5 w-5 rounded border-2 shrink-0 flex items-center justify-center ${
                        active ? "border-primary bg-primary text-white" : "border-border-strong"
                      }`}
                    >
                      {active && <span className="text-xs">✓</span>}
                    </div>
                    <span className="text-xl">{a.icon}</span>
                    <span className="text-sm font-medium">{a.label}</span>
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setNoneAlerts((v) => !v);
                  setAlertsSel([]);
                }}
                className={`w-full p-3.5 rounded-lg border-2 border-dashed transition flex items-center gap-3 text-left ${
                  noneAlerts ? "border-primary bg-primary-soft" : "border-border hover:border-border-strong"
                }`}
              >
                <div
                  className={`h-5 w-5 rounded border-2 shrink-0 flex items-center justify-center ${
                    noneAlerts ? "border-primary bg-primary text-white" : "border-border-strong"
                  }`}
                >
                  {noneAlerts && <span className="text-xs">✓</span>}
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  Ninguno de los anteriores
                </span>
              </button>
            </div>
          </Section>
        )}

        <div className="flex gap-3 pt-2">
          {step > 1 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="px-5 py-3 rounded-lg border border-border hover:bg-muted text-sm font-medium"
            >
              Anterior
            </button>
          )}
          <button
            onClick={() => (step < total ? setStep((s) => s + 1) : finish())}
            disabled={!canNext}
            className="flex-1 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-95 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {step < total ? "Siguiente" : "Ver mi ruta"}
          </button>
        </div>
      </div>
    </PatientShell>
  );
}

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4 ct-fade-up">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {hint && <p className="text-sm text-muted-foreground mt-1">{hint}</p>}
      </div>
      {children}
    </div>
  );
}
