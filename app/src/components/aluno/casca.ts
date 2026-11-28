"use client";

import { useRef } from "react";
import { useSearchParams } from "next/navigation";
import { idsDaCasca } from "@/lib/rotas";

export type IdsDaCasca = { id: string; pid: string | null };

/**
 * Ids da casca estática (/alunos/ver?id=, /alunos/ver/ficha?id=&pid=, /treinos/ver?id=; M-B, RM-13), lidos da busca
 * no aparelho. Se a busca perder o `id` sem sair da tela (um "limpar o endereço" que use só o caminho), continua com
 * os últimos ids lidos nesta mesma tela: nunca troca de aluno nem vira "ficha nova" no meio da edição. Sem id nenhum
 * desde a abertura: null (a tela mostra o "não encontrado" de sempre).
 *
 * Chamar dentro de <Suspense> com fallback: na página estática, `useSearchParams` só tem valor no aparelho.
 */
export function useIdsDaCasca(): IdsDaCasca | null {
  const busca = useSearchParams();
  const ultimos = useRef<IdsDaCasca | null>(null);
  const lidos = idsDaCasca(busca);
  if (lidos) ultimos.current = lidos;
  return lidos ?? ultimos.current;
}
