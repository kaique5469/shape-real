import { describe, expect, it } from "vitest";
import { programWithFinishedLoads } from "./session-flow";
import { mirrorLoads } from "./transfer";
import type { ExerciseLog, Program, Session, SetLog } from "./types";

/**
 * Rodada 4, R4-07 b (contrato entre as trilhas S e P): o mesmo treino leva a mesma carga para a ficha nos dois caminhos,
 * no fim do treino no celular do aluno (`programWithFinishedLoads`, session-flow.ts) e no espelho do link no aparelho do
 * personal (`mirrorLoads`, transfer.ts). Os dois usam `cargaDeTrabalho` e `cargaParaEspelhar` (sets.ts, F0). Dados
 * fictícios; grade de cargas, ordens de série e cargas na ficha.
 */
const feita = (loadKg: number | null, reps: number): SetLog => ({ loadKg, reps, done: true });
const ficha = (id: string, loadKg: number | null): Program => ({
  id: "p1",
  ownerId: "a1",
  createdBy: "c1",
  name: "Ficha fictícia",
  system: "ab",
  goal: "hipertrofia",
  level: "iniciante",
  daysPerWeek: 2,
  active: true,
  source: "personal",
  createdAt: "2026-11-01T00:00:00Z",
  updatedAt: "2026-11-02T00:00:00Z",
  days: [{ key: "A", title: "Treino A", focus: [], exercises: [{ uid: "p0", exerciseId: id, name: id, sets: 3, repsMin: 8, repsMax: 12, restSec: 90, technique: "normal", loadKg }] }],
});
const treino = (exercises: ExerciseLog[]): Session => ({ id: "s1", userId: "a1", programId: "p1", dayKey: "A", startedAt: "2026-11-10T12:00:00Z", exercises, volumeKg: 0, prs: [] });
const carga = (p: Program | null, fallback: Program) => (p ?? fallback).days[0]!.exercises[0]!.loadKg ?? null;

describe("R4-07 b: paridade fim do treino × espelho do link", () => {
  it("aceite: os casos do escopo dão o mesmo resultado nos dois caminhos", () => {
    const casos: Array<[string, number | null, SetLog[], number | null]> = [
      ["supino_reto_barra", 35, [feita(40, 10), feita(400, 10), feita(40, 10)], 40],
      ["barra_fixa_assistida", 30, [feita(30, 8), feita(25, 8), feita(20, 8)], 20],
      ["supino_reto_barra", 30, [feita(70, 10), feita(70, 10)], 30],
      ["supino_reto_barra", 40, [feita(40, 10), feita(40, 9)], 40],
    ];
    for (const [id, naFicha, sets, esperado] of casos) {
      const p = ficha(id, naFicha);
      const ex: ExerciseLog = { uid: "u1", exerciseId: id, name: id, sets };
      expect(carga(programWithFinishedLoads(p, [ex]), p), `fim ${id} ${JSON.stringify(sets)}`).toBe(esperado);
      expect(carga(mirrorLoads(p, [treino([ex])]), p), `link ${id} ${JSON.stringify(sets)}`).toBe(esperado);
    }
  });

  it("grade: mesma carga (e o mesmo 'nada muda') nos dois caminhos", () => {
    const ids = ["supino_reto_barra", "elevacao_lateral", "barra_fixa_assistida", "barra_fixa", "leg_press", "prancha"];
    const cargas = [null, 0, 8, 14, 20, 25, 40, 60, 140, 400];
    const naFicha = [null, 0, 10, 20, 21, 30, 40, 100];
    let n = 0;
    for (const id of ids)
      for (const a of cargas)
        for (const b of cargas)
          for (const c of cargas)
            for (const f of naFicha) {
              const p = ficha(id, f);
              const ex: ExerciseLog = { uid: "u1", exerciseId: id, name: id, sets: [feita(a, 10), feita(b, 8), feita(c, 8)] };
              const fim = programWithFinishedLoads(p, [ex]);
              const link = mirrorLoads(p, [treino([ex])]);
              expect(fim === null, `${id} ${a}/${b}/${c} ficha ${f}`).toBe(link === null);
              expect(carga(fim, p), `${id} ${a}/${b}/${c} ficha ${f}`).toBe(carga(link, p));
              n++;
            }
    expect(n).toBe(ids.length * cargas.length ** 3 * naFicha.length);
  });

  it("o mesmo exercício duas vezes no treino: a maior carga (graviton: a menor ajuda) nos dois caminhos", () => {
    for (const [id, x, y, esperado] of [
      ["supino_reto_barra", 42.5, 45, 45],
      ["barra_fixa_assistida", 25, 20, 20],
    ] as const) {
      const p = ficha(id, 30);
      const dois: ExerciseLog[] = [
        { uid: "u1", exerciseId: id, name: id, sets: [feita(x, 10)] },
        { uid: "u2", exerciseId: id, name: id, sets: [feita(y, 8)] },
      ];
      expect(carga(programWithFinishedLoads(p, dois), p)).toBe(esperado);
      expect(carga(mirrorLoads(p, [treino(dois)]), p)).toBe(esperado);
    }
  });
});
