import { unitOf, UNIT_LABEL } from "./exercises";
import type { PlannedExercise } from "./types";

/**
 * Esquema de séries de um exercício ("3 × 8–12"). Saiu de format.ts na M-B (RM-10.1): precisa da tabela de
 * exercícios (unidade de cada um) e o format.ts chega à raiz de todas as rotas pelo attention.ts. Assim o format.ts
 * fica só com imports de tipo e a tabela só vai para as telas que mostram a ficha.
 */
type Scheme = Pick<PlannedExercise, "sets" | "repsMin" | "repsMax"> & { exerciseId?: string; unit?: PlannedExercise["unit"] };

/** "3 × 8–12", "3 × 30–45 s", "1 × 20 min". */
export function fmtScheme(p: Scheme): string {
  const unit = unitOf(p.exerciseId ?? "", p.unit);
  const range = p.repsMin === p.repsMax ? String(p.repsMin) : `${p.repsMin}–${p.repsMax}`;
  return unit === "reps" ? `${p.sets} × ${range}` : `${p.sets} × ${range} ${UNIT_LABEL[unit].short}`;
}
