import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { StaffShell } from "@/components/ct/StaffShell";
import { modules } from "@/lib/mock-data";

export const Route = createFileRoute("/staff/vision")({
  head: () => ({ meta: [{ title: "Visión por computadora — ClinicaTrack Puebla" }] }),
  component: Vision,
});

const cams = modules.map((m, i) => ({
  ...m,
  physical: 8 + i * 3 + (i % 2 === 0 ? 4 : 0),
  digital: 6 + i * 2,
}));

function Vision() {
  const totalPhysical = cams.reduce((s, c) => s + c.physical, 0);
  const totalDigital = cams.reduce((s, c) => s + c.digital, 0);
  const gap = totalPhysical - totalDigital;

  return (
    <StaffShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Visión por computadora</h1>
          <p className="text-sm text-muted-foreground">
            Conteo de aforo en vivo por zona. Comparación con el sistema digital.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Stat label="Personas en clínica" value={totalPhysical} hint="cámaras" tone="primary" />
          <Stat label="Personas en sistema" value={totalDigital} hint="digital" tone="success" />
          <Stat label="Brecha actual" value={gap} hint="físicas - digitales" tone="warning" />
          <Stat label="Saturación en 30 min" value={`${Math.min(95, 60 + gap * 2)}%`} hint="estimada" tone="destructive" />
        </div>

        <div className="ct-card p-3 flex items-start gap-3 bg-muted/40">
          <ShieldCheck className="text-success shrink-0 mt-0.5" size={18} />
          <p className="text-xs text-muted-foreground">
            Las cámaras no identifican rostros. Solo cuentan siluetas por zona. Sistema legal y no
            invasivo, en cumplimiento con la LFPDPPP.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cams.map((c) => {
            const pct = Math.min(100, Math.round((c.physical / 20) * 100));
            const tone =
              pct >= 85 ? "destructive" : pct >= 70 ? "warning" : "success";
            const bar =
              tone === "destructive" ? "bg-destructive" : tone === "warning" ? "bg-warning" : "bg-success";
            const localGap = c.physical - c.digital;
            return (
              <div key={c.id} className="ct-card overflow-hidden">
                <CameraFeed n={c.physical} />
                <div className="p-4">
                  <div className="flex items-baseline justify-between">
                    <div className="font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{pct}% aforo</div>
                  </div>
                  <div className="h-2 mt-2 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full ${bar}`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="grid grid-cols-3 gap-1 mt-3 text-center">
                    <Mini label="Físicas" value={c.physical} />
                    <Mini label="Digitales" value={c.digital} />
                    <Mini
                      label="Brecha"
                      value={localGap}
                      tone={localGap > 3 ? "warning" : undefined}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </StaffShell>
  );
}

function Stat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: number | string;
  hint: string;
  tone: "primary" | "success" | "warning" | "destructive";
}) {
  const color = {
    primary: "text-primary",
    success: "text-success",
    warning: "text-warning",
    destructive: "text-destructive",
  }[tone];
  return (
    <div className="ct-card p-5">
      <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
        {label}
      </div>
      <div className={`text-3xl font-bold mt-2 ct-mono ${color}`}>{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{hint}</div>
    </div>
  );
}

function Mini({ label, value, tone }: { label: string; value: number; tone?: "warning" }) {
  return (
    <div className="rounded-md bg-muted/60 py-2">
      <div className={`text-sm font-bold ct-mono ${tone === "warning" ? "text-warning" : "text-foreground"}`}>
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function CameraFeed({ n }: { n: number }) {
  // Render simple silhouette dots in a grid for visual feel.
  const dots = Array.from({ length: Math.min(n, 24) });
  return (
    <div
      className="relative h-32 w-full"
      style={{
        background:
          "repeating-linear-gradient(45deg, oklch(0.94 0.005 260) 0 8px, oklch(0.92 0.005 260) 8px 16px)",
      }}
    >
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-2 p-3">
        {dots.map((_, i) => (
          <div
            key={i}
            className="rounded-full bg-foreground/40"
            style={{
              animation: `ct-pulse-dot ${1.5 + (i % 4) * 0.4}s ease-in-out ${i * 0.07}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="absolute top-2 left-2 text-[10px] uppercase tracking-wider bg-black/60 text-white px-1.5 py-0.5 rounded">
        ● live · {n} siluetas
      </div>
    </div>
  );
}
