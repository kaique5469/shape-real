import type { ExerciseLog, SetLog } from "./types";

/**
 * Séries feitas de um exercício (marcadas e com repetições). Saiu de progression.ts na M-B (RM-10.2) para o
 * completude.ts (que entra na raiz pelo repository.ts) não levar o motor de progressão a toda rota.
 * progression.ts reexporta: nenhum importador antigo muda.
 */
export function completedSets(log: Pick<ExerciseLog, "sets">): SetLog[] {
  return log.sets.filter((s) => s.done && (s.reps ?? 0) > 0);
}
