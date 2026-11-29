import type { Profile } from "@/lib/domain/types";

/**
 * Ids e a dica do personal de exemplo, sem nenhum import de valor (correção da revisão da M-B). O demo.ts traz o gerador,
 * as tabelas de exercícios e de alimentos e o progression; o editor de ficha, a dieta e o relatório só precisam da dica
 * de nome e CREF, e por ela levavam o exemplo inteiro às telas do aluno (/evolucao, /dieta) e às cascas do CORE
 * (MEDIDO: demo, generator e foods em /alunos/ver, /alunos/ver/ficha, /treinos/ver, /dieta e /evolucao). O demo.ts
 * reexporta tudo daqui.
 */

export const DEMO_ATHLETE_ID = "demo-atleta";
export const DEMO_COACH_ID = "demo-personal";

/**
 * Ambiente de teste para personais: entra direto como personal, sem cadastro, com
 * três alunos de exemplo (marcados como exemplo e removíveis) para ver o painel vivo.
 */
export const TESTER_COACH_ID = "teste-personal";

/** Convite para o personal de exemplo (/testar e demonstração) assinar o que envia. */
export const COACH_IDENTITY_HINT = "Coloque seu nome e CREF em Conta";

/**
 * Mostra o convite de nome e CREF: personal ainda com o nome provisório "Personal" (o perfil do /testar nasce
 * assim) ou perfil de exemplo sem CREF. Um personal de verdade que só não informou o CREF não é cobrado.
 */
export function needsCoachIdentity(p: Pick<Profile, "id" | "role" | "name" | "cref"> | null | undefined): boolean {
  if (!p || p.role !== "coach") return false;
  const name = p.name.trim();
  if (!name || name === "Personal") return true;
  return (p.id === TESTER_COACH_ID || p.id === DEMO_COACH_ID) && !p.cref?.trim();
}
