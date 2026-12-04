import { getExercise, unitOf, UNIT_LABEL } from "./exercises";
import type { PlannedExercise, Unit } from "./types";

/**
 * Esquema de séries de um exercício ("3 × 8–12"). Saiu de format.ts na M-B (RM-10.1): precisa da tabela de
 * exercícios (unidade de cada um) e o format.ts chega à raiz de todas as rotas pelo attention.ts. Assim o format.ts
 * fica só com imports de tipo e a tabela só vai para as telas que mostram a ficha.
 */
type Scheme = Pick<PlannedExercise, "sets" | "repsMin" | "repsMax"> & { exerciseId?: string; unit?: PlannedExercise["unit"] };

/**
 * Rodada 4 (R4-11 b): exercício unilateral da biblioteca (`unilateral: true`, como o búlgaro e a remada serrote) conta
 * as repetições (ou os segundos) de cada lado. Cardio em minutos nunca. Exercício próprio sem a marca: como sempre. A
 * carga é a que a pessoa registra (o app não soma nem divide lados).
 */
export function ehPorLado(exerciseId: string | undefined, unit?: Unit): boolean {
  if (!exerciseId) return false;
  return getExercise(exerciseId)?.unilateral === true && unitOf(exerciseId, unit) !== "min";
}

/**
 * As duas partes de `fmtScheme`, para a tela que precisa pôr o "por lado" na linha de baixo (a coluna estreita da ficha a
 * 320 px): `esquema` = "3 × 10", `porLado` = true no unilateral.
 */
export function fmtSchemePartes(p: Scheme): { esquema: string; porLado: boolean } {
  const unit = unitOf(p.exerciseId ?? "", p.unit);
  const range = p.repsMin === p.repsMax ? String(p.repsMin) : `${p.repsMin}–${p.repsMax}`;
  return { esquema: unit === "reps" ? `${p.sets} × ${range}` : `${p.sets} × ${range} ${UNIT_LABEL[unit].short}`, porLado: ehPorLado(p.exerciseId, unit) };
}

/** "3 × 8–12", "3 × 30–45 s", "1 × 20 min"; unilateral: "3 × 10 por lado", "3 × 30 s por lado". */
export function fmtScheme(p: Scheme): string {
  const { esquema, porLado } = fmtSchemePartes(p);
  return porLado ? `${esquema} por lado` : esquema;
}

/** Cabeçalho da coluna das repetições na sessão: "Reps", "Segundos"; unilateral, "Reps (cada lado)". */
export function colunaDasReps(exerciseId: string, unit: Unit): string {
  const col = UNIT_LABEL[unit].column;
  return ehPorLado(exerciseId, unit) ? `${col} (cada lado)` : col;
}
