import { unitOf } from "./exercises";
import type { ExerciseLog, Session, SetLog } from "./types";

/**
 * Volume com a convenção única do app (R3-6 B). M-B (integração): saiu de progression.ts para o transfer.ts (links do
 * aluno, /abrir e /receber) levar só isto e a unidade do exercício, e não o progression inteiro (sugestão de carga,
 * recordes, 1RM). progression.ts reexporta as três funções: nenhum importador muda.
 */

/**
 * Máquinas em que a carga registrada é ajuda (graviton): mais kg = mais fácil.
 * A progressão e os recordes andam ao contrário e o 1RM estimado não se aplica.
 */
const ASSISTED = new Set(["barra_fixa_assistida"]);

/** Graviton e afins: a carga registrada é ajuda (menos é melhor). Usado pela Evolução e pelo relatório. */
export function isAssisted(exerciseId: string): boolean {
  return ASSISTED.has(exerciseId);
}

/**
 * Rodada 4 (R4-11 d): o que o volume conta, dito onde ele aparece (Evolução e relatório). A mesma regra de
 * `volumeElegivel`, logo abaixo: mudou a regra, mude o texto (teste em volume.r4.test.ts).
 */
export const TEXTO_VOLUME = "Volume: carga × repetições das séries feitas; séries por tempo e máquina assistida não entram.";

/**
 * Rodada 3 (R3-6 B): volume em kg de UMA série, com a convenção única do app. Carga × repetições só quando a série foi
 * feita (marcada, com reps) e o exercício é contado em repetições (`unitOf`, a mesma regra da tela). Zero para série
 * por tempo (prancha, cardio), máquina assistida (a carga é ajuda), peso corporal sem carga e elástico sem carga
 * numérica. Unilateral: a carga registrada (por lado), sem dobrar. Exercício próprio sem unidade conta como reps.
 */
export function volumeElegivel(ex: Pick<ExerciseLog, "exerciseId" | "unit">, set: SetLog): number {
  if (!set.done) return 0;
  const reps = set.reps ?? 0;
  const load = set.loadKg;
  if (!(reps > 0) || typeof load !== "number" || !Number.isFinite(load) || load <= 0) return 0;
  if (unitOf(ex.exerciseId, ex.unit) !== "reps" || isAssisted(ex.exerciseId)) return 0;
  return load * reps;
}

/**
 * Volume do treino lido pela convenção única (`volumeElegivel`), arredondado ao kg. Ignora `s.volumeKg`, que é só o
 * cache gravado no fim do treino (sessões antigas guardam a convenção antiga, ex.: assistida contada).
 */
export function volumeDaSessao(session: Pick<Session, "exercises">): number {
  let v = 0;
  for (const ex of session.exercises) for (const s of ex.sets) v += volumeElegivel(ex, s);
  return Math.round(v);
}
