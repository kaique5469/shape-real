/** IDs aleatórios curtos para entidades criadas no cliente (UUID quando disponível). */
export function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return "id-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function todayISO(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Início da semana (segunda-feira) em ISO yyyy-mm-dd. Só data: saiu de progression.ts na M-B (RM-10.2) para
 * attention.ts e completude.ts não levarem o motor de progressão à raiz. progression.ts reexporta.
 */
export function weekStart(iso: string): string {
  const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
  const day = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - day);
  // Data do calendário local: toISOString() devolveria o dia em UTC, e no Brasil um treino depois das 21h cairia na semana seguinte.
  return todayISO(d);
}
