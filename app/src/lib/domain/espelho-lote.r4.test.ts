import { describe, expect, it } from "vitest";
import { cargaParaEspelhar } from "./espelho-carga";
import { cargasAnteriores, programWithFinishedLoads } from "./session-flow";
import { mirrorLoads } from "./transfer";
import { isAssisted } from "./volume";
import type { ExerciseLog, Program, Session } from "./types";

/**
 * Correção da revisão da rodada 4 (R4-07 b): a guarda de 2× do espelho de carga.
 *  - a ficha não fica presa depois de um salto real: o treino anterior no patamar novo confirma o salto;
 *  - o lote de treinos no aparelho do personal é aplicado treino a treino, como o celular do aluno faz no fim de cada
 *    treino, e o reenvio da ficha não faz a carga do aluno voltar.
 * Os três caminhos: fim do treino no aluno (`programWithFinishedLoads` com os treinos de antes), registro do link no
 * personal (`mirrorLoads` com os treinos que chegaram e os que já estavam lá) e reenvio da ficha no aluno (`importFicha`
 * chama `mirrorLoads(ficha, historico)`). Dados fictícios.
 */
const ficha = (loadKg: number | null, exerciseId = "leg_press"): Program => ({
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
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-01T10:00:00Z",
  days: [{ key: "A", title: "Pernas", focus: [], exercises: [{ uid: "u1", exerciseId, name: exerciseId, sets: 3, repsMin: 10, repsMax: 12, restSec: 90, technique: "normal", loadKg }] }],
});
const log = (kg: number | null, exerciseId = "leg_press"): ExerciseLog => ({ uid: "x", exerciseId, name: exerciseId, sets: [1, 2, 3].map(() => ({ loadKg: kg, reps: 12, done: true })) });
const treino = (i: number, kg: number | null, opts: { exerciseId?: string; programId?: string | null } = {}): Session => ({
  id: `t${i}`,
  userId: "a1",
  programId: opts.programId === undefined ? "p1" : opts.programId,
  dayKey: "A",
  startedAt: new Date(Date.UTC(2026, 10, 10 + i, 18)).toISOString(),
  exercises: [log(kg, opts.exerciseId)],
  volumeKg: 0,
  prs: [],
});
const carga = (p: Program | null, antes: Program) => (p ?? antes).days[0]!.exercises[0]!.loadKg ?? null;

/** O celular do aluno: no fim de cada treino, a ficha muda com os treinos de antes como confirmação. */
function noAluno(p: Program, treinos: Session[]): Program {
  let atual = p;
  treinos.forEach((t, i) => {
    atual = programWithFinishedLoads(atual, t.exercises, treinos.slice(0, i)) ?? atual;
  });
  return atual;
}
/** O aparelho do personal recebendo um link por treino (o que já estava lá entra como histórico). */
function noPersonalUmPorLink(p: Program, treinos: Session[]): Program {
  let atual = p;
  treinos.forEach((t, i) => {
    atual = mirrorLoads(atual, [t], treinos.slice(0, i)) ?? atual;
  });
  return atual;
}

describe("cargaParaEspelhar com o treino anterior", () => {
  it("salto acima de 2× a ficha: num treino só não espelha; confirmado pelo treino anterior, espelha", () => {
    expect(cargaParaEspelhar(30, 70)).toBeNull();
    expect(cargaParaEspelhar(30, 70, undefined)).toBeNull();
    expect(cargaParaEspelhar(30, 70, 30)).toBeNull();
    expect(cargaParaEspelhar(30, 72.5, 70)).toBe(72.5);
    expect(cargaParaEspelhar(30, 140, 70)).toBe(140);
    expect(cargaParaEspelhar(30, 141, 70)).toBeNull();
    // Anterior sem carga ou ilegível não confirma nada.
    expect(cargaParaEspelhar(30, 70, 0)).toBeNull();
    expect(cargaParaEspelhar(30, 70, Number.NaN)).toBeNull();
    expect(cargaParaEspelhar(30, 70, null)).toBeNull();
  });

  it("sem salto, o anterior não muda nada (as regras de antes continuam)", () => {
    expect(cargaParaEspelhar(40, 42.5, 300)).toBe(42.5);
    expect(cargaParaEspelhar(40, 40, 70)).toBeNull();
    expect(cargaParaEspelhar(10, 80, undefined)).toBe(80);
    expect(cargaParaEspelhar(40, 0, 40)).toBeNull();
  });

  it("cargasAnteriores: o treino mais recente de cada exercício que teve carga, fora de ordem também", () => {
    const m = cargasAnteriores([treino(2, 50), treino(0, 30), treino(3, null), treino(1, 40)], isAssisted);
    expect(m.get("leg_press")).toBe(50);
    expect(cargasAnteriores([], isAssisted).size).toBe(0);
  });
});

describe("a ficha não fica presa depois de um salto real (leg press de 30 e treinos de 70 a 90)", () => {
  const treinos = [70, 72.5, 75, 80, 90].map((kg, i) => treino(i, kg));

  it("aluno, personal (um link por treino, ou todos juntos) e reenvio da ficha: 90 nos quatro", () => {
    expect(carga(noAluno(ficha(30), treinos), ficha(30))).toBe(90);
    expect(carga(noPersonalUmPorLink(ficha(30), treinos), ficha(30))).toBe(90);
    expect(carga(mirrorLoads(ficha(30), treinos), ficha(30))).toBe(90);
    expect(carga(mirrorLoads(ficha(30), treinos, treinos), ficha(30))).toBe(90);
  });

  it("o 1º treino no patamar novo não muda a ficha; o 2º seguido muda", () => {
    expect(carga(noAluno(ficha(30), treinos.slice(0, 1)), ficha(30))).toBe(30);
    expect(carga(noAluno(ficha(30), treinos.slice(0, 2)), ficha(30))).toBe(72.5);
    expect(mirrorLoads(ficha(30), treinos.slice(0, 1))).toBeNull();
    expect(carga(mirrorLoads(ficha(30), treinos.slice(0, 2)), ficha(30))).toBe(72.5);
  });

  it("um treino só com carga digitada errada continua sem ir para a ficha, e o treino normal seguinte vale", () => {
    const erro = [treino(0, 70), treino(1, 32.5)];
    expect(carga(noAluno(ficha(30), erro.slice(0, 1)), ficha(30))).toBe(30);
    expect(carga(noAluno(ficha(30), erro), ficha(30))).toBe(32.5);
    expect(carga(mirrorLoads(ficha(30), erro), ficha(30))).toBe(32.5);
  });

  it("o treino anterior pode ser de antes da alteração da ficha (ou de outra ficha): confirma do mesmo jeito", () => {
    const editada = { ...ficha(30), updatedAt: "2026-11-10T20:00:00Z" };
    const antes = treino(0, 70); // 10/11, antes da edição
    const depois = treino(1, 75); // 11/11
    expect(carga(mirrorLoads(editada, [depois], [antes]), editada)).toBe(75);
    expect(carga(programWithFinishedLoads(editada, depois.exercises, [antes]), editada)).toBe(75);
    const outraFicha = treino(0, 70, { programId: "outra" });
    expect(carga(mirrorLoads(ficha(30), [depois], [outraFicha]), ficha(30))).toBe(75);
    // Sem o histórico, a mesma carga continua parada (um treino só no patamar novo).
    expect(mirrorLoads(editada, [depois])).toBeNull();
  });
});

describe("lote no aparelho do personal: treino a treino, como no aluno", () => {
  const lote = [25, 40, 55].map((kg, i) => treino(i, kg));

  it("25 → 40 → 55 (cada passo abaixo de 2×): 55 no aluno, no personal e no reenvio", () => {
    expect(carga(noAluno(ficha(25), lote), ficha(25))).toBe(55);
    expect(carga(mirrorLoads(ficha(25), lote), ficha(25))).toBe(55);
    expect(carga(noPersonalUmPorLink(ficha(25), lote), ficha(25))).toBe(55);
    // Reenvio da ficha do personal (ainda em 25, sem edição) para o aluno: `importFicha` → mirrorLoads(ficha, histórico).
    expect(carga(mirrorLoads(ficha(25), lote, lote), ficha(25))).toBe(55);
  });

  it("grade: aluno (fim de cada treino) = personal com o lote = personal um link por treino", () => {
    const cargas = [null, 10, 25, 30, 45, 61, 70, 140, 300];
    const naFicha = [null, 0, 20, 21, 30, 100];
    let n = 0;
    for (const a of cargas)
      for (const b of cargas)
        for (const c of cargas)
          for (const f of naFicha) {
            const ts = [a, b, c].map((kg, i) => treino(i, kg));
            const p = ficha(f);
            const aluno = carga(noAluno(p, ts), p);
            expect(carga(mirrorLoads(p, ts), p), `lote ${a}/${b}/${c} ficha ${f}`).toBe(aluno);
            expect(carga(noPersonalUmPorLink(p, ts), p), `um a um ${a}/${b}/${c} ficha ${f}`).toBe(aluno);
            expect(carga(mirrorLoads(p, ts, ts), p), `reenvio ${a}/${b}/${c} ficha ${f}`).toBe(aluno);
            n++;
          }
    expect(n).toBe(cargas.length ** 3 * naFicha.length);
  });

  it("máquina assistida (a menor ajuda) segue a mesma regra nos três caminhos", () => {
    // 30 → 70 (acima do dobro, sozinho: fica 30) → 60 (o dobro exato: vai) → 50.
    const ts = [70, 60, 50].map((kg, i) => treino(i, kg, { exerciseId: "barra_fixa_assistida" }));
    const p = ficha(30, "barra_fixa_assistida");
    expect(carga(noAluno(p, ts.slice(0, 1)), p)).toBe(30);
    const aluno = carga(noAluno(p, ts), p);
    expect(aluno).toBe(50);
    expect(carga(mirrorLoads(p, ts), p)).toBe(aluno);
  });
});
