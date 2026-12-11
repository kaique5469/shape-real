import { describe, expect, it } from "vitest";
import type { Profile, Program, Session } from "@/lib/domain/types";
import { summarizeStudent } from "./repository";

/**
 * Fase 2 do redesenho (revisão final de 11/12): o resumo do aluno traz as letras da semana para /alunos mostrar as mesmas
 * plaquinhas que o aluno vê no Hoje. Semana de segunda a domingo; do mais antigo ao mais novo; posição na ficha ativa só
 * quando o treino é dela. Dados fictícios.
 */

const NOW = new Date(2026, 11, 4, 10, 0); // sexta, 04/12; a semana começa na segunda, 30/11
const aluno: Profile = { id: "s1", name: "Bruno Fictício", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-10-01T00:00:00Z", managedBy: "c1" };
const ficha = { id: "p1", name: "ABC", active: true, days: [{ key: "A" }, { key: "B" }, { key: "C" }], daysPerWeek: 3 } as unknown as Program;

function treino(id: string, mes: number, dia: number, extra: Partial<Session> = {}): Session {
  return { id, userId: "s1", startedAt: new Date(2026, mes, dia, 18, 0).toISOString(), exercises: [], volumeKg: 0, prs: [], ...extra };
}
const resumo = (sessions: Session[], programs: Program[] = [ficha]) => summarizeStudent(aluno, "2026-10-01T00:00:00Z", sessions, programs, [], NOW);

describe("summarizeStudent: treinos da semana em letras", () => {
  it("só a semana corrente, do mais antigo ao mais novo, com a posição na ficha ativa", () => {
    const r = resumo([
      treino("c", 11, 3, { programId: "p1", dayKey: "A" }),
      treino("velho", 10, 27, { programId: "p1", dayKey: "C" }), // sexta da semana passada: fora
      treino("b", 11, 1, { programId: "p1", dayKey: "B" }),
    ]);
    expect(r.treinosSemana).toEqual([
      { dayKey: "B", posicao: 1 },
      { dayKey: "A", posicao: 0 },
    ]);
    expect(r.treinosSemana).toHaveLength(r.sessionsWeek);
  });

  it("treino de outra ficha: posição null (a tela usa a letra); treino livre: dayKey null", () => {
    const r = resumo([treino("x", 11, 1, { programId: "antiga", dayKey: "C" }), treino("y", 11, 2)]);
    expect(r.treinosSemana).toEqual([
      { dayKey: "C", posicao: null },
      { dayKey: null, posicao: null },
    ]);
  });

  it("letra que não está na ficha ativa: posição null; sem ficha ativa, todas null; sem treino, lista vazia", () => {
    expect(resumo([treino("z", 11, 1, { programId: "p1", dayKey: "D" })]).treinosSemana).toEqual([{ dayKey: "D", posicao: null }]);
    expect(resumo([treino("a", 11, 1, { programId: "p1", dayKey: "A" })], []).treinosSemana).toEqual([{ dayKey: "A", posicao: null }]);
    expect(resumo([]).treinosSemana).toEqual([]);
  });
});
