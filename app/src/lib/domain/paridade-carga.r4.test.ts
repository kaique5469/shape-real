import { describe, expect, it } from "vitest";
import { programWithFinishedLoads } from "./session-flow";
import { mirrorLoads, topLoads } from "./transfer";
import type { ExerciseLog, Program, Session } from "./types";

/**
 * Rodada 4 (R4-07 b), contrato entre as trilhas S e P: o mesmo treino dá a mesma carga na ficha nos dois caminhos.
 *  - no celular do aluno, ao finalizar (`programWithFinishedLoads`, session-flow.ts);
 *  - no aparelho do personal, ao registrar o link (`mirrorLoads`/`topLoads`, transfer.ts).
 * Os dois usam `cargaDeTrabalho` e `cargaParaEspelhar` (sets.ts). Dados fictícios.
 */

const ficha: Program = {
  id: "p1",
  ownerId: "s1",
  createdBy: "c1",
  name: "ABC",
  system: "abc",
  goal: "hipertrofia",
  level: "intermediario",
  daysPerWeek: 3,
  days: [
    {
      key: "A",
      title: "Peito e costas",
      focus: ["peito"],
      exercises: [
        { uid: "u1", exerciseId: "supino_reto_barra", name: "Supino reto com barra", sets: 3, repsMin: 8, repsMax: 10, restSec: 90, loadKg: 30, technique: "normal" },
        { uid: "u2", exerciseId: "barra_fixa_assistida", name: "Barra fixa assistida", sets: 3, repsMin: 8, repsMax: 10, restSec: 90, loadKg: 35, technique: "normal" },
        { uid: "u3", exerciseId: "rosca_direta_barra", name: "Rosca direta", sets: 3, repsMin: 8, repsMax: 10, restSec: 60, loadKg: 15, technique: "normal" },
        { uid: "u4", exerciseId: "remada_curvada_barra", name: "Remada curvada", sets: 3, repsMin: 8, repsMax: 10, restSec: 90, loadKg: 40, technique: "normal" },
      ],
    },
  ],
  active: true,
  source: "personal",
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-01T10:00:00Z",
};

const s = (loadKg: number | null, reps = 10) => ({ loadKg, reps, done: true });
const log = (exerciseId: string, name: string, sets: ExerciseLog["sets"], extra: Partial<ExerciseLog> = {}): ExerciseLog => ({ uid: `u-${exerciseId}-${sets.length}`, exerciseId, name, sets, ...extra });
const treino = (exercises: ExerciseLog[]): Session => ({ id: "t1", userId: "s1", programId: "p1", dayKey: "A", startedAt: "2026-11-20T18:00:00.000Z", finishedAt: "2026-11-20T19:00:00.000Z", exercises, volumeKg: 0, prs: [] });

/** Carga de cada exercício da ficha depois de cada caminho (a ficha de antes quando nada muda). */
function cargas(p: Program | null): Record<string, number | null | undefined> {
  return Object.fromEntries((p ?? ficha).days.flatMap((d) => d.exercises.map((e) => [e.exerciseId, e.loadKg])));
}

const casos: { nome: string; exercicios: ExerciseLog[] }[] = [
  { nome: "digitação errada no meio (40/400/40)", exercicios: [log("supino_reto_barra", "Supino reto com barra", [s(40), s(400), s(40)])] },
  { nome: "máquina assistida 30/25/20 (a menor ajuda)", exercicios: [log("barra_fixa_assistida", "Barra fixa assistida", [s(30), s(25), s(20)])] },
  { nome: "mais que o dobro numa ficha acima de 20 kg (40 → 90)", exercicios: [log("remada_curvada_barra", "Remada curvada", [s(90), s(90)])] },
  { nome: "mais que o dobro numa ficha de até 20 kg (15 → 32,5)", exercicios: [log("rosca_direta_barra", "Rosca direta", [s(32.5), s(30)])] },
  { nome: "mesma carga da ficha (nada muda)", exercicios: [log("supino_reto_barra", "Supino reto com barra", [s(30), s(30)])] },
  {
    nome: "o mesmo exercício duas vezes no treino (vale a maior)",
    exercicios: [log("supino_reto_barra", "Supino reto com barra", [s(32.5)]), log("supino_reto_barra", "Supino reto com barra", [s(35), s(35)])],
  },
  {
    nome: "série não feita e série sem carga não contam",
    exercicios: [log("supino_reto_barra", "Supino reto com barra", [{ loadKg: 60, reps: 10, done: false }, s(null), s(32.5)])],
  },
  {
    nome: "tudo junto",
    exercicios: [
      log("supino_reto_barra", "Supino reto com barra", [s(40), s(400), s(40)]),
      log("barra_fixa_assistida", "Barra fixa assistida", [s(30), s(25), s(20)]),
      log("rosca_direta_barra", "Rosca direta", [s(17.5)]),
      log("remada_curvada_barra", "Remada curvada", [s(42.5), s(45)]),
    ],
  },
];

describe("R4-07 b: paridade da carga copiada para a ficha (fim do treino × link no personal)", () => {
  for (const c of casos) {
    it(c.nome, () => {
      const noAluno = programWithFinishedLoads(ficha, c.exercicios);
      const noPersonal = mirrorLoads(ficha, [treino(c.exercicios)]);
      expect(cargas(noPersonal)).toEqual(cargas(noAluno));
      expect(noPersonal === null).toBe(noAluno === null);
    });
  }

  it("valores esperados dos casos principais (as duas pontas)", () => {
    const tudo = casos[casos.length - 1]!.exercicios;
    const top = topLoads(treino(tudo));
    expect(top.get("supino_reto_barra")).toBe(40);
    expect(top.get("barra_fixa_assistida")).toBe(20);
    expect(cargas(mirrorLoads(ficha, [treino(tudo)]))).toEqual({ supino_reto_barra: 40, barra_fixa_assistida: 20, rosca_direta_barra: 17.5, remada_curvada_barra: 45 });
    expect(mirrorLoads(ficha, [treino(casos[2]!.exercicios)])).toBeNull();
  });
});
