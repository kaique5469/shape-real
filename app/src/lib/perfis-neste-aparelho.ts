"use client";

import { localRepo } from "@/lib/app-context";
import { CONTATOS_KEY, criadoresEContatos } from "@/lib/domain/perfis-de-entrada";
import { ordenarPorUso, perfisDeEntrada, rotuloDoPerfil, ultimoUso } from "@/lib/domain/link-identity";
import type { Profile, Program, Session } from "@/lib/domain/types";

/**
 * "Perfis neste aparelho" (/entrar) e a conta de quem criou o conteúdo do aparelho. M-B (costura do RM-11a): saiu de
 * link-client.ts, que importa transfer.ts de forma estática (e por ele o zod, o progression e a tabela de exercícios).
 * O /entrar importa daqui e fica sem esse peso; o link-client reexporta (transfer-client e testes continuam iguais).
 */

/**
 * Quem criou fichas e dietas dos alunos deste aparelho sem `managedBy` (`criadoresDeConteudo`): só esses alunos são
 * lidos (no aparelho do personal, quase nenhum; no do aluno, um ou dois). Mais os contatos gravados pelo link ou pela
 * cópia (`sr:v1:contatos`): o personal anterior continua contato depois de a ficha antiga ser excluída.
 */
export async function criadoresNesteAparelho(perfis: readonly Profile[]): Promise<Set<string>> {
  const conteudo: { ownerId: string; createdBy: string }[] = [];
  for (const p of perfis) {
    if (p.role !== "athlete" || p.managedBy) continue;
    for (const f of await localRepo.listPrograms(p.id).catch(() => [] as Program[])) conteudo.push(f);
    const d = await localRepo.getDiet(p.id).catch(() => null);
    if (d) conteudo.push(d);
  }
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(CONTATOS_KEY);
  } catch {}
  return criadoresEContatos(perfis, conteudo, raw);
}

/** Um perfil da lista "Perfis neste aparelho" (/entrar, modo local): nome, papel e último uso, nenhum dado de saúde. */
export interface PerfilDeEntrada {
  profile: Profile;
  rotulo: "Personal" | "Aluno";
  /** Data mais recente de uso conhecida (treino, ficha, criação); null sem data legível. */
  ultimoUso: string | null;
}

/**
 * "Perfis neste aparelho" (/entrar, modo local): só os perfis de entrada (`perfisDeEntrada`: sem perfil de teste ou de
 * exemplo, sem aluno do personal, sem o contato do personal), do uso mais recente para o mais antigo. Só lê; chamar
 * depois de montar (lê o localStorage). Entrar num deles: `continueAsLocal` (app-context), que confere de novo.
 * Aqui e não no app-context para a lista não pesar em todas as telas (/entrar já carrega este arquivo).
 */
export async function perfisNesteAparelho(): Promise<PerfilDeEntrada[]> {
  if (typeof window === "undefined") return [];
  const todos = localRepo.listLocalProfiles();
  const perfis = perfisDeEntrada(todos, await criadoresNesteAparelho(todos));
  const itens = await Promise.all(
    perfis.map(async (p) => {
      const datas: (string | null | undefined)[] = [p.createdAt];
      const [ultimo] = await localRepo.listSessions(p.id, { limit: 1 }).catch(() => [] as Session[]);
      datas.push(ultimo?.startedAt);
      for (const f of await localRepo.listPrograms(p.id).catch(() => [] as Program[])) datas.push(f.updatedAt);
      // Personal: o último treino registrado de um aluno dele e a última ficha mexida contam como uso do painel.
      if (p.role === "coach") for (const a of await localRepo.listStudents(p.id).catch(() => [])) datas.push(a.lastSessionAt, a.activeProgram?.updatedAt);
      return { profile: p, rotulo: rotuloDoPerfil(p), ultimoUso: ultimoUso(datas) };
    }),
  );
  return ordenarPorUso(itens);
}
