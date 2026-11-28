"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui";
import { AlunoPagina } from "@/components/aluno/aluno-pagina";
import { useIdsDaCasca } from "@/components/aluno/casca";

/**
 * Casca estática da página do aluno: /alunos/ver?id=<id> (M-B, RM-13). Não é tela nova: é a mesma página do aluno, num
 * endereço sem o id no caminho. O HTML é um só para todos os alunos, então o service worker guarda uma cópia (CORE) e
 * qualquer aluno abre sem sinal, mesmo nunca aberto; o segmento "ver" é estático e vence o [id].
 */
export default function AlunoVerPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <AlunoDaBusca />
    </Suspense>
  );
}

function AlunoDaBusca() {
  const id = useIdsDaCasca()?.id ?? "";
  // A chave refaz a página ao trocar de aluno, como a rota [id] fazia (estado das abas e diálogos não passa adiante).
  return <AlunoPagina key={id} id={id} modo="casca" />;
}
