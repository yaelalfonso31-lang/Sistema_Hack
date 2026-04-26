// Mock data for ClinicaTrack Puebla
export type Urgency = "urgent" | "general";

export interface QueuePatient {
  id: string;
  name: string;
  age: number;
  reason: string;
  arrivedMinAgo: number;
  estimatedMin?: number;
  severity?: 1 | 2 | 3 | 4 | 5;
  absent?: boolean;
}

export const urgentQueue: QueuePatient[] = [
  { id: "U-1", name: "Pedro Ruiz Mendoza", age: 67, reason: "Dolor torácico", severity: 5, arrivedMinAgo: 4 },
  { id: "U-2", name: "Lucía Fernández", age: 41, reason: "Dificultad para respirar", severity: 4, arrivedMinAgo: 11 },
  { id: "U-3", name: "Marcos Aguilar", age: 28, reason: "Sangrado en herida", severity: 4, arrivedMinAgo: 18 },
  { id: "U-4", name: "Rosa Castillo", age: 73, reason: "Mareo intenso", severity: 3, arrivedMinAgo: 22 },
];

export const generalQueue: QueuePatient[] = [
  { id: "G-1", name: "María Torres López", age: 34, reason: "Renovación de receta", estimatedMin: 6, arrivedMinAgo: 12 },
  { id: "G-2", name: "Juan López Hernández", age: 52, reason: "Control de presión", estimatedMin: 8, arrivedMinAgo: 18 },
  { id: "G-3", name: "Ana García Pérez", age: 29, reason: "Dolor de garganta", estimatedMin: 10, arrivedMinAgo: 25 },
  { id: "G-4", name: "Carlos Méndez", age: 45, reason: "Resultados de laboratorio", estimatedMin: 12, arrivedMinAgo: 30, absent: true },
  { id: "G-5", name: "Elena Ramírez", age: 38, reason: "Consulta general", estimatedMin: 15, arrivedMinAgo: 35 },
  { id: "G-6", name: "Francisco Salazar", age: 61, reason: "Seguimiento diabetes", estimatedMin: 18, arrivedMinAgo: 41 },
];

export const modules = [
  { id: "med-gen", name: "Medicina General", occupancy: 92, status: "Saturado" as const },
  { id: "ped", name: "Pediatría", occupancy: 64, status: "Normal" as const },
  { id: "urg", name: "Urgencias", occupancy: 78, status: "Atento" as const },
  { id: "lab", name: "Laboratorio", occupancy: 45, status: "Normal" as const },
  { id: "farm", name: "Farmacia", occupancy: 81, status: "Atento" as const },
  { id: "rad", name: "Radiología", occupancy: 38, status: "Normal" as const },
];

export const validFolios = ["CT-2025-4821", "CT-2025-1003", "CT-2025-7755"];

export function getFolioInfo(folio: string) {
  if (folio === "CT-2025-4821") {
    return {
      ok: true,
      module: "Medicina General",
      doctor: "Dra. Elena Vázquez",
      position: 4,
      total: 11,
      etaMin: 22,
    };
  }
  if (folio === "CT-2025-1003") {
    return {
      ok: true,
      changed: true,
      module: "Medicina General",
      doctor: "Dr. Ramírez (sustituto)",
      position: 6,
      total: 13,
      etaMin: 35,
      message: "Tu médico original tuvo un imprevisto. Te asignamos al Dr. Ramírez.",
    };
  }
  if (folio === "CT-2025-7755") {
    return {
      ok: true,
      module: "Pediatría",
      doctor: "Dra. Sofía Hernández",
      position: 2,
      total: 5,
      etaMin: 10,
    };
  }
  return { ok: false };
}
