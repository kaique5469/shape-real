import { getExercise, unitOf } from "./exercises";
import type { PlannedExercise, WorkoutDay } from "./types";

/**
 * Duração estimada do treino (execução + descanso + preparação + aquecimento). M-B (integração): saiu de generator.ts para
 * o Hoje, a sessão e a ficha não levarem o gerador inteiro (o /abrir → "Começar treino" baixava o gerador no toque).
 * generator.ts reexporta `estimateSeconds` e `estimateDayMinutes`; nenhum importador antigo muda.
 */

type Timed = Pick<PlannedExercise, "sets" | "repsMin" | "repsMax" | "restSec"> & { exerciseId?: string; unit?: PlannedExercise["unit"] };

/** Duração estimada de um exercício (segundos): execução + descanso + preparação. Unilateral conta os dois lados. */
export function estimateSeconds(p: Timed): number {
  const reps = (p.repsMin + p.repsMax) / 2;
  const unit = unitOf(p.exerciseId ?? "", p.unit);
  const sides = getExercise(p.exerciseId ?? "")?.unilateral ? 2 : 1;
  if (unit === "min") return p.sets * (reps * 60 + p.restSec);
  if (unit === "seg") return p.sets * (reps * sides + p.restSec) + 30;
  return p.sets * (reps * 3 * sides + p.restSec) + 60;
}

/** Aquecimento do dia: 3 min gerais, mais 2 min de séries de aproximação quando o primeiro exercício é pesado. */
function warmupSeconds(list: Timed[]): number {
  const first = list.find((p) => unitOf(p.exerciseId ?? "", p.unit) !== "min");
  if (!first) return 0;
  const heavy = unitOf(first.exerciseId ?? "", first.unit) === "reps" && first.repsMax <= 8;
  return 180 + (heavy ? 120 : 0);
}

export function daySeconds(list: Timed[]): number {
  return list.reduce((acc, e) => acc + estimateSeconds(e), 0) + warmupSeconds(list);
}

export function estimateDayMinutes(day: WorkoutDay): number {
  return Math.round(daySeconds(day.exercises) / 60);
}
