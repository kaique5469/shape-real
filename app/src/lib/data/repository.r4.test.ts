import { describe, expect, it } from "vitest";
import type { Profile, Session } from "@/lib/domain/types";
import { summarizeStudent } from "./repository";

/**
 * Rodada 4, R4-12 (trilha P): o resumo do aluno (o mesmo das duas implementações do repositório) traz o último treino
 * parcial e a dor recente, já calculados com os treinos carregados (/alunos não busca nada de novo). Dados fictícios.
 */

const NOW = new Date(2026, 11, 4, 10, 0);
const aluno: Profile = { id: "s1", name: "Bruno Fictício", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-10-01T00:00:00Z", managedBy: "c1" };
const feita = { loadKg: 40, reps: 10, done: true };
function treino(id: string, diaDez: number, opts: { feitas?: number; planejadas?: number; dor?: string } = {}): Session {
  const n = opts.feitas ?? 3;
  return {
    id,
    userId: "s1",
    startedAt: new Date(2026, 11, diaDez, 18, 0).toISOString(),
    exercises: [
      { uid: "e1", exerciseId: "supino_reto_barra", name: "Supino reto com barra", sets: Array.from({ length: n }, () => feita), ...(opts.dor === "supino_reto_barra" ? { pain: true } : {}) },
    ],
    volumeKg: 0,
    prs: [],
    ...(opts.planejadas ? { plannedSets: opts.planejadas } : {}),
  };
}
const resumo = (sessions: Session[]) => summarizeStudent(aluno, "2026-10-01T00:00:00Z", sessions, [], [], NOW);

describe("summarizeStudent: último treino parcial (R4-12 a)", () => {
  it("o mais recente com menos da metade das séries planejadas: { feitas, planejadas }", () => {
    expect(resumo([treino("a", 1, { feitas: 3, planejadas: 3 }), treino("b", 3, { feitas: 1, planejadas: 24 })]).ultimoParcial).toEqual({ feitas: 1, planejadas: 24 });
  });

  it("parcial antes, inteiro depois: null (vale o último)", () => {
    expect(resumo([treino("a", 1, { feitas: 1, planejadas: 24 }), treino("b", 3, { feitas: 3, planejadas: 3 })]).ultimoParcial).toBeNull();
  });

  it("23 de 24 não é parcial; sem `plannedSets` (treino antigo) nunca é; sem treino, null", () => {
    expect(resumo([treino("a", 3, { feitas: 23, planejadas: 24 })]).ultimoParcial).toBeNull();
    expect(resumo([treino("a", 3, { feitas: 1 })]).ultimoParcial).toBeNull();
    expect(resumo([]).ultimoParcial).toBeNull();
  });
});

describe("summarizeStudent: dor recente (R4-12 b)", () => {
  it("dor marcada há 3 dias: o exercício e o dia", () => {
    const s = treino("a", 1, { dor: "supino_reto_barra" });
    expect(resumo([s]).dorRecente).toEqual({ exercicio: "Supino reto com barra", at: s.startedAt });
  });

  it("um treino mais novo com o mesmo exercício sem dor apaga; sem dor, null", () => {
    expect(resumo([treino("a", 1, { dor: "supino_reto_barra" }), treino("b", 3)]).dorRecente).toBeNull();
    expect(resumo([treino("a", 1)]).dorRecente).toBeNull();
  });

  it("os campos de antes continuam iguais", () => {
    const r = resumo([treino("a", 1), treino("b", 3, { feitas: 1, planejadas: 24 })]);
    expect(r.sessions7d).toBe(2);
    expect(r.lastSessionAt).toBe(new Date(2026, 11, 3, 18, 0).toISOString());
    expect(r.partialWeek).toBe(1);
  });
});
